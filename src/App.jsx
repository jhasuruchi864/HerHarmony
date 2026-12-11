import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroGarden from './components/HeroGarden';
import MoodExperience from './components/MoodExperience';
import CycleFlower from './components/CycleFlower';
import CycleSyncPlanner from './components/CycleSyncPlanner';
import EmergencyKit from './components/EmergencyKit';
import SecretDiary from './components/SecretDiary';
import NutritionGarden from './components/NutritionGarden';
import BodyInsights from './components/BodyInsights';
import LearningLibrary from './components/LearningLibrary';
import ReminderStudio from './components/ReminderStudio';
import DoctorReport from './components/DoctorReport';
import SelfCareWorld from './components/SelfCareWorld';
import PartnerConnect from './components/PartnerConnect';
import ProductsDiscovery from './components/ProductsDiscovery';
import HappyBreakZone from './components/HappyBreakZone';
import WellnessAssistant from './components/WellnessAssistant';
import WellnessSanctuary from './components/WellnessSanctuary';
import Footer from './components/Footer';

const STUDIO_TOOLS = [
  { id: 'planner', label: 'Life Planner' },
  { id: 'kit', label: 'Emergency Kit' },
  { id: 'diary', label: 'Secret Diary' },
  { id: 'nutrition', label: 'Nutrition Garden' },
  { id: 'insights', label: 'Body Insights' },
  { id: 'library', label: 'Learning Library' },
  { id: 'reminders', label: 'Reminders' },
  { id: 'report', label: 'Doctor Report' },
  { id: 'sanctuary', label: 'My Sanctuary' },
];

export default function App() {
  const [selectedMood, setSelectedMood] = useState('happy');
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [flowLevel, setFlowLevel] = useState(null);
  const [activeTool, setActiveTool] = useState('planner');

  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#493748]">
      <Navbar />
      <main>
        {/* 1. Hero */}
        <HeroGarden />

        {/* 2. Mood & Body Check-In */}
        <MoodExperience
          selectedId={selectedMood}
          onSelectMood={setSelectedMood}
          selectedSymptoms={selectedSymptoms}
          onChangeSymptoms={setSelectedSymptoms}
          flowLevel={flowLevel}
          onChangeFlow={setFlowLevel}
        />

        {/* 3. Cycle Rhythm */}
        <CycleFlower />

        {/* 4. Period Self-Care World */}
        <SelfCareWorld
          selectedMood={selectedMood}
          selectedSymptoms={selectedSymptoms}
          flowLevel={flowLevel}
        />

        {/* 5. Structured Wellness Studio Hub */}
        <section id="studio" className="py-20 px-4 sm:px-6 bg-gradient-to-b from-[#FFF9F5] via-[#F8DCE8]/25 to-[#FFF9F5]">
          <div className="mx-auto max-w-6xl text-center mb-8">
            <span className="inline-block rounded-full bg-[#DCD5F3]/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
              Wellness Studio
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
              Your Everyday Care Toolkit
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#493748]/75">
              Choose a tool below—everything organized in one calm space.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-2">
              {STUDIO_TOOLS.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => setActiveTool(tool.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    activeTool === tool.id
                      ? 'bg-[#493748] text-[#FFF9F5] shadow-md'
                      : 'bg-white/85 text-[#493748] hover:bg-[#F8DCE8]/70 border border-white'
                  }`}
                >
                  {tool.label}
                </button>
              ))}
            </div>
          </div>

          {activeTool === 'planner' && <CycleSyncPlanner />}
          {activeTool === 'kit' && <EmergencyKit />}
          {activeTool === 'diary' && <SecretDiary />}
          {activeTool === 'nutrition' && <NutritionGarden />}
          {activeTool === 'insights' && (
            <BodyInsights selectedMood={selectedMood} selectedSymptoms={selectedSymptoms} />
          )}
          {activeTool === 'library' && <LearningLibrary />}
          {activeTool === 'reminders' && <ReminderStudio />}
          {activeTool === 'report' && (
            <DoctorReport
              selectedMood={selectedMood}
              selectedSymptoms={selectedSymptoms}
              flowLevel={flowLevel}
            />
          )}
          {activeTool === 'sanctuary' && <WellnessSanctuary />}
        </section>

        {/* 6. Products Discovery */}
        <ProductsDiscovery />

        {/* 7. Partner Connect */}
        <PartnerConnect />

        {/* 8. Happy Break Zone */}
        <HappyBreakZone />

        {/* 9. AI Wellness Companion */}
        <WellnessAssistant />
      </main>
      <Footer />
    </div>
  );
}
