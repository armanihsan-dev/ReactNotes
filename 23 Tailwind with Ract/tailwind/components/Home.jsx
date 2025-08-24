import React from 'react';
import Contact from './Contact';
import About from './About';
import Counter from './Counter';
import ClickCounter from './ClickCounter';
import HoverCounter from './HoverCounter';

const Home = () => {
  return (
    <>
      <h1>This is out homepage</h1>

      <main className="mt-3.5">
        <ClickCounter name="Click Counter" />
        <HoverCounter name="Hover Counter" />
      </main>
    </>
  );
};

export { Home };
