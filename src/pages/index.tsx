import { AsciiReveal } from "ascii-reveal";

import HeadComponent from "@/src/components/Head";
import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import AboutMeMain from "@/src/components/AboutMeMain";
import SnakeGame from "@/src/components/SnakeGame";


export default function Home() {
  return (
    <div className='hero'>
      <HeadComponent
        pageTitle='Main'
        pageDescription='Kostiantyn Demchenko, Front-End Developer (React, Vue 3, Next.js, TypeScript). Portfolio, experience and contacts.'
        path='/'
      />
      <section className='main-container'>
        <Header />
        <main className='hero-main'>
          <div className='blur-circle-one'></div>
          <div className='blur-circle-two'></div>
          {/* The intro types itself (TuringType) and is skipped by the reveal;
              the game panel decodes in like the other pages. */}
          <AsciiReveal className='container' preset='decode' origin='top-left'>
            <AboutMeMain />
            <SnakeGame />
          </AsciiReveal>
        </main>
        <Footer />
      </section>
    </div>
  );
}
