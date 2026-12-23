/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LandmarksSection } from './components/LandmarksSection';
import { HistorySection } from './components/HistorySection';
import { CuisineSection } from './components/CuisineSection';
import { GamesSection } from './components/GamesSection';
import { GuideAndFooter } from './components/GuideAndFooter';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-mist text-ink">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <LandmarksSection />
        <HistorySection />
        <CuisineSection />
        <GamesSection />
        <GuideAndFooter />
      </main>
    </div>
  );
}
