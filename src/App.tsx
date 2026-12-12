/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import AboutAndExperience from './components/AboutAndExperience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ProjectShowcase from './components/ProjectShowcase';
import ServicesAndContact from './components/ServicesAndContact';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8F9FB] text-[#09090B]">
      <Navbar />
      <main>
        <Hero />
        <ProjectShowcase />
        <AboutAndExperience />
        <ServicesAndContact />
      </main>
      <Footer />
    </div>
  );
}
