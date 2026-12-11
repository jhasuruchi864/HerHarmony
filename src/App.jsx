import Navbar from './components/Navbar';
import HeroGarden from './components/HeroGarden';
import MoodExperience from './components/MoodExperience';
import CycleFlower from './components/CycleFlower';
import SelfCareWorld from './components/SelfCareWorld';
import PartnerConnect from './components/PartnerConnect';
import ProductsDiscovery from './components/ProductsDiscovery';
import HappyBreakZone from './components/HappyBreakZone';
import WellnessAssistant from './components/WellnessAssistant';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#493748]">
      <Navbar />
      <main>
        <HeroGarden />
        <MoodExperience />
        <CycleFlower />
        <PartnerConnect />
        <ProductsDiscovery />
        <HappyBreakZone />
        <WellnessAssistant />
        <SelfCareWorld />
      </main>
      <Footer />
    </div>
  );
}
