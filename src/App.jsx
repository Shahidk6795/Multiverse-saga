import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import CharacterStage from './components/CharacterStage';
import HomeHub from './components/HomeHub';
import { fetchLiveActionImages, getHero } from './data/multiverseRoster';
import { sfx } from './lib/sound';

const readRoute = () => {
  const match = window.location.hash.match(/^#\/character\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/);
  const hero = match && getHero(match[1]);
  if (!hero) return { view: 'home', slug: null, variantId: null };
  const variant = hero.variants.find((item) => item.id === match[2]) || hero.variants[0];
  return { view: 'character', slug: hero.slug, variantId: variant.id };
};

export default function App() {
  const [{ view, slug, variantId }, setRoute] = useState(readRoute);
  const [images, setImages] = useState({});

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const onHashChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchLiveActionImages(controller.signal).then((found) => {
      if (!controller.signal.aborted) setImages(found);
    });
    return () => controller.abort();
  }, []);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [view, slug]);

  useEffect(() => {
    const hero = slug && getHero(slug);
    const actor = hero?.variants.find((item) => item.id === variantId)?.actor;
    document.title = hero ? `${hero.name} (${actor}) — MV // 26` : 'MV // 26 — Multiverse Archive';
  }, [slug, variantId]);

  const select = useCallback((next) => {
    sfx.shutter();
    window.location.hash = `/character/${next}`;
  }, []);

  const goHome = useCallback(() => {
    window.location.hash = '/';
  }, []);

  // Replaces the history entry so Back leaves the character instead of replaying suit changes.
  const chooseVariant = useCallback((next) => {
    sfx.click();
    window.location.replace(`#/character/${slug}/${next}`);
  }, [slug]);

  return (
    <main>
      {view === 'character' ? (
        <CharacterStage hero={getHero(slug)} variantId={variantId} liveImage={images[slug]} onHome={goHome} onSelect={select} onVariant={chooseVariant} />
      ) : (
        <HomeHub images={images} onSelect={select} />
      )}
    </main>
  );
}
