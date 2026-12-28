const IK_BASE = (import.meta.env.VITE_IMAGEKIT_URL || 'https://ik.imagekit.io/yar8hfzrk/public').replace(/\/+$/, '');
const IK_ROOT = IK_BASE.replace(/\/public$/, '');

const ikChain = (folder, filename, transform) => {
  if (!IK_BASE) return [];
  const query = transform ? `?tr=${transform}` : '';
  return [
    `${IK_BASE}/${folder}/${filename}${query}`,
    ...(IK_ROOT !== IK_BASE ? [`${IK_ROOT}/${filename}${query}`] : []),
  ];
};

export function getHeroCutoutSources(slug, variantId, multiVariant = true) {
  const names = multiVariant && variantId
    ? [`${slug}-${variantId}.png`, `${slug}.png`]
    : [`${slug}.png`, ...(variantId ? [`${slug}-${variantId}.png`] : [])];

  const remote = names.flatMap((file) => ikChain('heroes', file, 'f-auto,w-900,q-85'));
  const local = names.map((file) => `/heroes/${file}`);
  return [...remote, ...local];
}

export function getHeroVideoSources(slug, fallbackBgVideo) {
  return [
    ...(IK_BASE ? [`${IK_BASE}/videos/${slug}.mp4?tr=orig-true`] : []),
    ...(IK_ROOT && IK_ROOT !== IK_BASE ? [`${IK_ROOT}/${slug}.mp4?tr=orig-true`] : []),
    fallbackBgVideo,
  ].filter(Boolean);
}

export function getRelicSources(id) {
  return [
    ...ikChain('relics', `${id}.png`, 'f-auto,w-700,q-85'),
    `/relics/${id}.png`,
  ];
}

export function getUniverseLogoSources(universe) {
  return [
    ...ikChain('logos', `${universe}.svg`),
    `/logos/${universe}.svg`,
  ];
}