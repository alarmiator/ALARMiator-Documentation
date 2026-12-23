import {createHash} from 'node:crypto';
import {promises as fs} from 'node:fs';
import path from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';
import satori from 'satori';
import sharp from 'sharp';

/**
 * Renders a link preview image (og:image) with the page title for every built
 * page and points the page's meta tags at it. Runs on `docusaurus build` only.
 */

const WIDTH = 1200;
const HEIGHT = 630;
const PANEL_WIDTH = 660;
const PADDING = 56;
const PARALLEL_CARDS = 4;
const OUTPUT_DIR = 'img/social';
// Section of the default social card shown next to the title
const ARTWORK_CROP = {left: 738, top: 214, width: 898, height: 1048};

type Assets = {
  artwork: Buffer;
  icon: string;
  fonts: {name: string; data: Buffer; weight: 500 | 800; style: 'normal'}[];
};

const h = (style: object, children?: unknown, type = 'div', props = {}): any => ({
  type,
  props: {style: {display: 'flex', ...style}, children, ...props},
});

const decodeEntities = (text: string) =>
  text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

function pageTitle(html: string, siteTitle: string): string {
  const raw = html.match(/<title[^>]*>([^<]*)<\/title>/)?.[1] ?? '';
  const title = decodeEntities(raw)
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
  const suffix = `| ${siteTitle}`;
  return (title.endsWith(suffix) ? title.slice(0, -suffix.length).trim() : title) || siteTitle;
}

function titleSize(title: string): number {
  const byLength = title.length <= 28 ? 72 : title.length <= 50 ? 60 : title.length <= 80 ? 50 : 42;
  // Keep the longest word on one line
  const longestWord = Math.max(...title.split(/[\s-]/).map((word) => word.length));
  return Math.max(30, Math.min(byLength, Math.floor((PANEL_WIDTH - 2 * PADDING) / (longestWord * 0.68))));
}

async function loadAssets(siteDir: string): Promise<Assets> {
  const font = (weight: 500 | 800) =>
    fs.readFile(require.resolve(`@fontsource/montserrat/files/montserrat-latin-${weight}-normal.woff`));
  const [artwork, icon, medium, bold] = await Promise.all([
    sharp(path.join(siteDir, 'static/img/alarmiator-social-card.png'))
      .extract(ARTWORK_CROP)
      .resize(WIDTH - PANEL_WIDTH, HEIGHT)
      .removeAlpha()
      .png()
      .toBuffer(),
    fs.readFile(path.join(siteDir, 'static/img/favicon.png'), 'base64'),
    font(500),
    font(800),
  ]);
  return {
    artwork,
    icon: `data:image/png;base64,${icon}`,
    fonts: [
      {name: 'Montserrat', data: medium, weight: 500, style: 'normal'},
      {name: 'Montserrat', data: bold, weight: 800, style: 'normal'},
    ],
  };
}

async function renderCard(title: string, {artwork, icon, fonts}: Assets): Promise<Buffer> {
  const panel = h(
    {
      width: PANEL_WIDTH,
      height: HEIGHT,
      padding: PADDING,
      boxSizing: 'border-box',
      flexDirection: 'column',
      justifyContent: 'space-between',
      backgroundImage: 'linear-gradient(135deg, #ce1b28 0%, #82121a 100%)',
      color: '#ffffff',
      fontFamily: 'Montserrat',
    },
    [
      h({alignItems: 'center', fontSize: 34, fontWeight: 800}, [
        h({width: 68, height: 68, marginRight: 20, borderRadius: 14}, undefined, 'img', {src: icon, width: 68, height: 68}),
        'ALARMiator',
      ]),
      h(
        {
          display: 'block',
          fontSize: titleSize(title),
          fontWeight: 800,
          lineHeight: 1.15,
          lineClamp: 6,
          wordBreak: 'break-word',
        },
        title,
      ),
      h({fontSize: 26, fontWeight: 500, opacity: 0.85}, 'Dokumentation'),
    ],
  );
  const svg = await satori(panel, {width: PANEL_WIDTH, height: HEIGHT, fonts});
  return sharp({create: {width: WIDTH, height: HEIGHT, channels: 3, background: '#82121a'}})
    .composite([
      {input: artwork, left: PANEL_WIDTH, top: 0},
      {input: Buffer.from(svg), left: 0, top: 0},
    ])
    .jpeg({quality: 88, chromaSubsampling: '4:4:4'})
    .toBuffer();
}

export default function socialCardsPlugin({siteDir}: LoadContext): Plugin {
  return {
    name: 'social-cards',
    async postBuild({outDir, siteConfig}) {
      const siteUrl = siteConfig.url + siteConfig.baseUrl;
      const defaultImage = siteUrl + (siteConfig.themeConfig as {image: string}).image;
      const assets = await loadAssets(siteDir);
      await fs.mkdir(path.join(outDir, OUTPUT_DIR), {recursive: true});

      const files = (await fs.readdir(outDir, {recursive: true})).filter((file) => file.endsWith('.html'));
      let cards = 0;
      const addCard = async (file: string) => {
        const htmlPath = path.join(outDir, file);
        const html = await fs.readFile(htmlPath, 'utf8');
        if (!html.includes(defaultImage)) {
          return; // The page sets its own image or is only a redirect
        }
        const card = await renderCard(pageTitle(html, siteConfig.title), assets);
        // Named by content, so chat apps fetch a changed card instead of a cached one
        const image = `${OUTPUT_DIR}/${createHash('sha256').update(card).digest('hex').slice(0, 16)}.jpg`;
        await fs.writeFile(path.join(outDir, image), card);
        // Other plugins read these files at the same time, so replace them in one step
        await fs.writeFile(`${htmlPath}.tmp`, html.replaceAll(defaultImage, siteUrl + image));
        await fs.rename(`${htmlPath}.tmp`, htmlPath);
        cards += 1;
      };
      for (let i = 0; i < files.length; i += PARALLEL_CARDS) {
        await Promise.all(files.slice(i, i + PARALLEL_CARDS).map(addCard));
      }
      if (cards === 0) {
        throw new Error(`No page uses ${defaultImage}, so no link preview images were created.`);
      }
    },
  };
}
