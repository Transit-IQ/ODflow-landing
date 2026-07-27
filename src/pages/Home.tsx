import { EarlyAccess } from '../components/sections/EarlyAccess';
import { Hero } from '../components/sections/Hero';
import { Problem } from '../components/sections/Problem';
import { Solution } from '../components/sections/Solution';
import { Trust } from '../components/sections/Trust';

export function Home() {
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
