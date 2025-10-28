// pages/index.js
import Head from 'next/head';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ProjectCards from '../components/ProjectCards';
import AboutSection from '../components/AboutSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="antialiased text-neutral-100">
      <Head>
        <title>OwnaTrust Layer — Fund Real Estate Projects</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Fonts are handled in _document.js */}
      </Head>

      <Header />
      <main>
        <Hero /> {/* Hero now contains the media panel blurb and stats */}
        <ProjectCards />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}