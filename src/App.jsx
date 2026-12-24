import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import CharacterStage from './components/CharacterStage';
import HomeHub from './components/HomeHub';
import { UNIVERSES, fetchLiveActionImages, getHero } from './data/multiverseRoster';

const readRoute = () => {
  const match = window.location.hash.match(/^#\/character\/([a-z0-9-]+)$/);
  return match && getHero(match[1]) ? { view: 'character', activeSlug: match[1] } : { view: 'home', activeSlug: null };
};

export default function App() {
  const [{ view, activeSlug }, setRoute] = useState(readRoute);
  const [universeId, setUniverseId] = useState(() => getHero(readRoute().activeSlug)?.universe || UNIVERSES[0].id);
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
    const hero = activeSlug && getHero(activeSlug);
    if (hero) setUniverseId(hero.universe);
    document.title = hero ? `${hero.name} — MV // 26` : 'MV // 26 — Multiverse Saga';
  }, [view, activeSlug]);

  const select = useCallback((slug) => {
    window.location.hash = `/character/${slug}`;
  }, []);

  const goHome = useCallback(() => {
    window.location.hash = '/';
  }, []);

  return (
    <main>
      {view === 'character' ? (
        <CharacterStage hero={getHero(activeSlug)} liveImage={images[activeSlug]} onHome={goHome} onSelect={select} />
      ) : (
        <HomeHub images={images} universeId={universeId} onUniverse={setUniverseId} onSelect={select} />
      )}
    </main>
  );
}
