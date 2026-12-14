import { useState, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import HeroGarden from './components/HeroGarden';
import MoodExperience from './components/MoodExperience';
import CycleFlower from './components/CycleFlower';
import Footer from './components/Footer';

// Lazy-loaded views for faster initial load
const SelfCareWorld = lazy(() => import('./components/SelfCareWorld'));
const CycleSyncPlanner = lazy(() => import('./components/CycleSyncPlanner'));
const EmergencyKit = lazy(() => import('./components/EmergencyKit'));
const SecretDiary = lazy(() => import('./components/SecretDiary'));
const NutritionGarden = lazy(() => import('./components/NutritionGarden'));
const BodyInsights = lazy(() => import('./components/BodyInsights'));
const LearningLibrary = lazy(() => import('./components/LearningLibrary'));
const ReminderStudio = lazy(() => import('./components/ReminderStudio'));
const DoctorReport = lazy(() => import('./components/DoctorReport'));
const WellnessSanctuary = lazy(() => import('./components/WellnessSanctuary'));
const ProductsDiscovery = lazy(() => import('./components/ProductsDiscovery'));
const PartnerConnect = lazy(() => import('./components/PartnerConnect'));
const HappyBreakZone = lazy(() => import('./components/HappyBreakZone'));
const WellnessAssistant = lazy(() => import('./components/WellnessAssistant'));
const AuthPage = lazy(() => import('./components/AuthPage'));
const SettingsDrawer = lazy(() => import('./components/SettingsDrawer'));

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
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('hh_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [activeView, setActiveView] = useState('home');
  const [selectedMood, setSelectedMood] = useState('happy');
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [flowLevel, setFlowLevel] = useState(null);
  const [activeTool, setActiveTool] = useState('planner');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [remindersOn, setRemindersOn] = useState(true);
  const [enabledFeatures, setEnabledFeatures] = useState({
    wellness: true,
    products: true,
    partner: true,
    'break-zone': true,
  });

  const handleRenameUser = (newName) => {
    const updated = { ...user, name: newName };
    setUser(updated);
    try {
      localStorage.setItem('hh_user', JSON.stringify(updated));
    } catch {}
  };

  const handleToggleFeature = (id) => {
    setEnabledFeatures((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (!next[id] && activeView === id) setActiveView('home');
      return next;
    });
  };

  const handleResetSettings = () => {
    setEnabledFeatures({ wellness: true, products: true, partner: true, 'break-zone': true });
    setRemindersOn(true);
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    try {
      localStorage.setItem('hh_user', JSON.stringify(userData));
    } catch {}
    setActiveView('home');
  };

  const handleLogout = () => {
    setUser(null);
    try {
      localStorage.removeItem('hh_user');
    } catch {}
  };

  if (!user) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#FFF9F5] flex items-center justify-center text-sm text-[#6B4E69]">
            Loading HerHarmony... 🌸
          </div>
        }
      >
        <AuthPage initialMode="login" onAuthSuccess={handleAuthSuccess} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF9F5] text-[#493748] flex flex-col">
      <Navbar
        activeView={activeView}
        onNavigate={setActiveView}
        onLogout={handleLogout}
        onOpenSettings={() => setSettingsOpen(true)}
        enabledFeatures={enabledFeatures}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <>
            <HeroGarden />
            <MoodExperience
              selectedId={selectedMood}
              onSelectMood={setSelectedMood}
              selectedSymptoms={selectedSymptoms}
              onChangeSymptoms={setSelectedSymptoms}
              flowLevel={flowLevel}
              onChangeFlow={setFlowLevel}
            />
            <CycleFlower />
          </>
        )}

        <Suspense
          fallback={
            <div className="py-32 text-center text-sm font-medium text-[#6B4E69]">
              Loading your wellness space... 🌸
            </div>
          }
        >
          {activeView === 'wellness' && (
            <div className="pt-16">
              <SelfCareWorld
                selectedMood={selectedMood}
                selectedSymptoms={selectedSymptoms}
                flowLevel={flowLevel}
              />
              <section
                id="studio"
                className="py-20 px-4 sm:px-6 bg-gradient-to-b from-[#FFF9F5] via-[#F8DCE8]/25 to-[#FFF9F5]"
              >
                <div className="mx-auto max-w-6xl text-center mb-8">
                  <span className="inline-block rounded-full bg-[#DCD5F3]/80 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#493748]">
                    Wellness Studio
                  </span>
                  <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#493748]">
                    Your Everyday Care Toolkit
                  </h2>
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
            </div>
          )}

          {activeView === 'products' && (
            <div className="pt-16">
              <ProductsDiscovery />
            </div>
          )}

          {activeView === 'partner' && (
            <div className="pt-16">
              <PartnerConnect />
            </div>
          )}

          {activeView === 'break-zone' && (
            <div className="pt-16">
              <HappyBreakZone />
              <WellnessAssistant />
            </div>
          )}

          {(activeView === 'login' || activeView === 'signup') && (
            <AuthPage
              initialMode={activeView}
              onBack={() => setActiveView('home')}
            />
          )}
        </Suspense>
      </main>

      <Footer />
      <Suspense fallback={null}>
        <SettingsDrawer
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
          userName={user?.name || ''}
          onRenameUser={handleRenameUser}
          enabledFeatures={enabledFeatures}
          onToggleFeature={handleToggleFeature}
          remindersOn={remindersOn}
          onToggleReminders={() => setRemindersOn((r) => !r)}
          onResetSettings={handleResetSettings}
        />
      </Suspense>
    </div>
  );
}
