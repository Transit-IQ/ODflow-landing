import { useEffect } from 'react';
import { EarlyAccess } from '../components/sections/EarlyAccess';
import { Hero } from '../components/sections/Hero';
import { Problem } from '../components/sections/Problem';
import { Solution } from '../components/sections/Solution';
import { Trust } from '../components/sections/Trust';

export function Home() {
  // The page is rendered client-side, so on arrival (e.g. from "Request access" on
  // the privacy page, or a shared /#early-access link) the browser's own jump to
  // the #fragment runs before the target exists. Do it once we have rendered.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <Hero />
      <Problem />
      <Solution />
      <EarlyAccess />
      <Trust />
    </>
  );
}
