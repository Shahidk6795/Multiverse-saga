const DEFAULT_BASE = 'https://ik.imagekit.io/yar8hfzrk/public';
const IK_BASE = (import.meta.env.VITE_IMAGEKIT_URL || DEFAULT_BASE).replace(/\/+$/, '');

const HERO_TRANSFORM = 'f-auto,w-720,q-75';
const RELIC_TRANSFORM = 'f-auto,w-520,q-75';
const LOGO_TRANSFORM = 'f-auto,w-420,q-80';

// Lives until the page is reloaded.
const failedUrls = new Set();

export function markFailedUrl(url) {
  if (url) failedUrls.add(url);
}

export function isFailedUrl(url) {
  return failedUrls.has(url);
}

const saveData = () => typeof navigator !== 'undefined' && Boolean(navigator.connection?.saveData);

const usable = (urls) => urls.filter((url) => url && !isFailedUrl(url));

// One remote candidate per file: no second "bucket root" guess.
const ikSources = (folder, filename, transform) => {
  if (!IK_BASE || saveData()) return [];
  const query = transform ? `?tr=${transform}` : '';
  return [`${IK_BASE}/${folder}/${filename}${query}`];
};

export function getHeroCutoutSources(slug, variantId, multiVariant = true) {
  const names = multiVariant && variantId
    ? [`${slug}-${variantId}.png`, `${slug}.png`]
    : [`${slug}.png`, ...(variantId ? [`${slug}-${variantId}.png`] : [])];

  const remote = names.flatMap((file) => ikSources('heroes', file, HERO_TRANSFORM));
  const local = names.map((file) => `/heroes/${file}`);
  return usable([...remote, ...local]);
}

export function getHeroVideoSources(slug, fallbackBgVideo) {
  const remoteEnabled = import.meta.env.VITE_ENABLE_REMOTE_VIDEOS === 'true';
  if (!remoteEnabled || !IK_BASE || saveData()) return [fallbackBgVideo].filter(Boolean);
  return [`${IK_BASE}/videos/${slug}.mp4`, fallbackBgVideo].filter(Boolean);
}

export function getRelicSources(id) {
  return usable([
    ...ikSources('relics', `${id}.png`, RELIC_TRANSFORM),
    `/relics/${id}.png`,
  ]);
}

export function getUniverseLogoSources(universe) {
  return usable([
    ...ikSources('logos', `${universe}.png`, LOGO_TRANSFORM),
    ...ikSources('logos', `${universe}.svg`),
    `/logos/${universe}.png`,
    `/logos/${universe}.svg`,
  ]);
}