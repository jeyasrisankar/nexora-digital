import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Mic,
  Send,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  HOTEL_SUITES_DEMO,
  INITIAL_COTTAGES,
  VOICE_SCENARIOS,
  type CottageUnit,
  type HousekeepingState,
  type OccupancyState,
  type ProjectItem,
  type ServiceId,
  type VoiceScenarioId,
} from '../data/studioData';
import { SafeImage } from './SafeImage';

interface ProjectDemoModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquireSimilar: (serviceId: ServiceId) => void;
}

const HOUSEKEEPING_CYCLE: Record<HousekeepingState, HousekeepingState> = {
  Turnover: 'Clean',
  Clean: 'Inspected',
  Inspected: 'Turnover',
};

function HotelBookingDemo({ image }: { image: string }) {
  const [selectedSuiteId, setSelectedSuiteId] = useState(HOTEL_SUITES_DEMO[0].id);
  const [nights, setNights] = useState(3);
  const [guests, setGuests] = useState(2);
  const [includeBreakfast, setIncludeBreakfast] = useState(true);
  const [reserved, setReserved] = useState(false);

  const selectedSuite =
    HOTEL_SUITES_DEMO.find((suite) => suite.id === selectedSuiteId) ?? HOTEL_SUITES_DEMO[0];

  const breakfastCost = includeBreakfast ? 32 * guests * nights : 0;
  const totalEstimate = selectedSuite.nightlyRate * nights + breakfastCost;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 flex flex-col gap-5">
        <div className="overflow-hidden rounded-[14px] aspect-[16/9] border border-outline-variant bg-surface-container-lowest">
          <SafeImage
            src={image}
            alt="Luxury cliffside suite twilight preview"
            fallbackTitle={selectedSuite.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-2.5">
          <span className="font-label text-[12px] text-secondary">Select a Suite</span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {HOTEL_SUITES_DEMO.map((suite) => {
              const active = suite.id === selectedSuite.id;
              return (
                <button
                  key={suite.id}
                  type="button"
                  onClick={() => {
                    setSelectedSuiteId(suite.id);
                    setGuests((g) => Math.min(g, suite.guests));
                    setReserved(false);
                  }}
                  className={`p-3.5 rounded-[12px] border text-left transition-colors cursor-pointer flex flex-col gap-1 ${
                    active
                      ? 'bg-primary-container/20 border-primary text-on-surface'
                      : 'bg-surface-container-lowest border-outline-variant text-on-surface-variant hover:border-primary/50'
                  }`}
                >
                  <span className="font-body text-[14px] font-semibold text-on-surface leading-snug">
                    {suite.name}
                  </span>
                  <span className="font-label text-[12px] text-outline tabular-nums">
                    ${suite.nightlyRate}/night · {suite.size}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-on-surface-variant">
          {selectedSuite.perks.map((perk) => (
            <span key={perk} className="inline-flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
              {perk}
            </span>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 rounded-[16px] bg-surface-container-lowest border border-outline-variant p-5 flex flex-col justify-between gap-5">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 border-b border-outline-variant/60 pb-3">
            <div>
              <h3 className="font-title font-semibold text-[17px] text-on-surface">
                {selectedSuite.name}
              </h3>
              <p className="font-body text-[13px] text-outline">{selectedSuite.view}</p>
            </div>
            <span className="font-label text-[15px] text-primary tabular-nums">
              ${selectedSuite.nightlyRate}/nt
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] text-outline">Nights</span>
              <div className="flex items-center justify-between rounded-[10px] bg-surface-container border border-outline-variant px-2 py-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setNights((n) => Math.max(1, n - 1));
                    setReserved(false);
                  }}
                  aria-label="Decrease nights"
                  className="w-7 h-7 rounded-[6px] hover:bg-surface-container-high text-on-surface cursor-pointer"
                >
                  −
                </button>
                <span className="font-label text-[14px] tabular-nums">{nights}</span>
                <button
                  type="button"
                  onClick={() => {
                    setNights((n) => Math.min(14, n + 1));
                    setReserved(false);
                  }}
                  aria-label="Increase nights"
                  className="w-7 h-7 rounded-[6px] hover:bg-surface-container-high text-on-surface cursor-pointer"
                >
                  +
                </button>
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] text-outline">Guests</span>
              <div className="flex items-center justify-between rounded-[10px] bg-surface-container border border-outline-variant px-2 py-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setGuests((g) => Math.max(1, g - 1));
                    setReserved(false);
                  }}
                  aria-label="Decrease guests"
                  className="w-7 h-7 rounded-[6px] hover:bg-surface-container-high text-on-surface cursor-pointer"
                >
                  −
                </button>
                <span className="font-label text-[14px] tabular-nums">{guests}</span>
                <button
                  type="button"
                  onClick={() => {
                    setGuests((g) => Math.min(selectedSuite.guests, g + 1));
                    setReserved(false);
                  }}
                  aria-label="Increase guests"
                  className="w-7 h-7 rounded-[6px] hover:bg-surface-container-high text-on-surface cursor-pointer"
                >
                  +
                </button>
              </div>
            </label>
          </div>

          <label className="flex items-center justify-between gap-3 p-3 rounded-[10px] bg-surface-container-low border border-outline-variant cursor-pointer">
            <span className="font-body text-[14px] text-on-surface">
              Add coastal breakfast (+$32/guest/night)
            </span>
            <input
              type="checkbox"
              checked={includeBreakfast}
              onChange={(e) => {
                setIncludeBreakfast(e.target.checked);
                setReserved(false);
              }}
              className="w-4 h-4 accent-primary-container"
            />
          </label>

          <div className="pt-2 border-t border-outline-variant/60 flex flex-col gap-1.5 text-[14px]">
            <div className="flex justify-between text-on-surface-variant">
              <span>
                Suite ({nights} {nights === 1 ? 'night' : 'nights'})
              </span>
              <span className="font-label tabular-nums">
                ${(selectedSuite.nightlyRate * nights).toLocaleString()}
              </span>
            </div>
            {includeBreakfast && (
              <div className="flex justify-between text-on-surface-variant">
                <span>Breakfast</span>
                <span className="font-label tabular-nums">
                  ${breakfastCost.toLocaleString()}
                </span>
              </div>
            )}
            <div className="flex justify-between text-on-surface font-semibold pt-2 border-t border-outline-variant/60">
              <span>Direct booking total</span>
              <span className="font-label text-[16px] text-primary tabular-nums">
                ${totalEstimate.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {reserved ? (
          <div className="p-3.5 rounded-[10px] bg-success/12 border border-success/35 flex items-center gap-2.5 text-[13px] text-success">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Demo reservation request recorded (no charge made).</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setReserved(true)}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-[10px] bg-primary-container text-on-primary-container font-body text-[14px] font-semibold hover:bg-electric-purple transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Request Direct Booking</span>
          </button>
        )}
      </div>
    </div>
  );
}

function CottageDashboardDemo() {
  const [cottages, setCottages] = useState<CottageUnit[]>(INITIAL_COTTAGES);
  const [filter, setFilter] = useState<'All' | OccupancyState>('All');

  const cycleHousekeeping = (id: string) => {
    setCottages((prev) =>
      prev.map((unit) =>
        unit.id === id
          ? { ...unit, housekeeping: HOUSEKEEPING_CYCLE[unit.housekeeping] }
          : unit
      )
    );
  };

  const toggleCheckIn = (id: string) => {
    setCottages((prev) =>
      prev.map((unit) => {
        if (unit.id !== id) return unit;
        if (unit.occupancy === 'Arriving') {
          return { ...unit, occupancy: 'Occupied', housekeeping: 'Clean' };
        }
        if (unit.occupancy === 'Occupied') {
          return {
            ...unit,
            occupancy: 'Available',
            guest: null,
            dates: 'Open tonight',
            housekeeping: 'Turnover',
          };
        }
        return {
          ...unit,
          occupancy: 'Arriving',
          guest: 'Walk-in Guest',
          dates: 'Dec 24 – Dec 26',
        };
      })
    );
  };

  const occupiedCount = cottages.filter((c) => c.occupancy === 'Occupied').length;
  const arrivingCount = cottages.filter((c) => c.occupancy === 'Arriving').length;
  const readyCount = cottages.filter((c) => c.housekeeping === 'Inspected').length;
  const filteredUnits =
    filter === 'All' ? cottages : cottages.filter((c) => c.occupancy === filter);

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total units', value: cottages.length, color: 'text-on-surface' },
          { label: 'Occupied', value: occupiedCount, color: 'text-secondary' },
          { label: 'Arriving today', value: arrivingCount, color: 'text-primary' },
          { label: 'Inspected & ready', value: readyCount, color: 'text-success' },
        ].map((metric) => (
          <div
            key={metric.label}
            className="p-4 rounded-[12px] bg-surface-container-lowest border border-outline-variant flex flex-col gap-1"
          >
            <span className="font-label text-[12px] text-outline">{metric.label}</span>
            <span className={`font-headline text-[24px] font-bold tabular-nums ${metric.color}`}>
              {metric.value}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[10px] bg-surface-container-lowest border border-outline-variant">
          {(['All', 'Occupied', 'Arriving', 'Available'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`px-3 py-1.5 rounded-[7px] font-body text-[13px] font-medium cursor-pointer transition-colors ${
                filter === status
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
        <span className="font-body text-[13px] text-outline">
          Click housekeeping or check-in controls to test live state changes
        </span>
      </div>

      <div className="overflow-x-auto rounded-[14px] border border-outline-variant bg-surface-container-lowest">
        <table className="w-full text-left border-collapse min-w-[620px]">
          <thead>
            <tr className="border-b border-outline-variant text-[12px] font-label text-outline">
              <th className="py-3 px-4 font-medium">Unit</th>
              <th className="py-3 px-4 font-medium">Guest / Window</th>
              <th className="py-3 px-4 font-medium">Occupancy</th>
              <th className="py-3 px-4 font-medium">Housekeeping</th>
              <th className="py-3 px-4 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/60 text-[14px]">
            {filteredUnits.map((unit) => (
              <tr key={unit.id} className="hover:bg-surface-container-low/60 transition-colors">
                <td className="py-3 px-4">
                  <div className="font-medium text-on-surface">
                    {unit.id} · {unit.name}
                  </div>
                  <div className="text-[12px] text-outline">
                    {unit.type} · <span className="font-label tabular-nums">${unit.rate}/nt</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="text-on-surface">{unit.guest ?? 'No guest assigned'}</div>
                  <div className="text-[12px] text-outline tabular-nums">{unit.dates}</div>
                </td>
                <td className="py-3 px-4 font-label text-[12px] text-secondary">
                  {unit.occupancy}
                </td>
                <td className="py-3 px-4">
                  <button
                    type="button"
                    onClick={() => cycleHousekeeping(unit.id)}
                    className={`font-label text-[12px] px-2.5 py-1 rounded-[6px] border cursor-pointer transition-colors ${
                      unit.housekeeping === 'Inspected'
                        ? 'border-success/40 bg-success/10 text-success'
                        : unit.housekeeping === 'Turnover'
                          ? 'border-tertiary/40 bg-tertiary/10 text-tertiary'
                          : 'border-primary/40 bg-primary/10 text-primary'
                    }`}
                  >
                    {unit.housekeeping}
                  </button>
                </td>
                <td className="py-3 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => toggleCheckIn(unit.id)}
                    className="px-3 py-1.5 rounded-[8px] bg-surface-container border border-outline-variant text-[12px] font-medium text-on-surface hover:border-secondary hover:text-secondary transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {unit.occupancy === 'Arriving'
                      ? 'Check in'
                      : unit.occupancy === 'Occupied'
                        ? 'Check out'
                        : 'Assign guest'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

interface TranscriptEntry {
  role: 'assistant' | 'caller';
  text: string;
}

function VoiceAssistantDemo() {
  const [scenarioId, setScenarioId] = useState<VoiceScenarioId>('clinic');
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([
    { role: 'assistant', text: VOICE_SCENARIOS.clinic.greeting },
  ]);
  const [capturedBooking, setCapturedBooking] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [customInput, setCustomInput] = useState('');

  const scenario = VOICE_SCENARIOS[scenarioId];

  const speakText = (text: string) => {
    if (!soundEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.02;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore synthesis errors in restricted browsers
    }
  };

  const switchScenario = (nextId: VoiceScenarioId) => {
    setScenarioId(nextId);
    setCapturedBooking(null);
    setTranscript([{ role: 'assistant', text: VOICE_SCENARIOS[nextId].greeting }]);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const triggerPrompt = (question: string, answer: string, detail?: string) => {
    setTranscript((prev) => [...prev, { role: 'caller', text: question }]);
    setIsSpeaking(true);
    window.setTimeout(() => {
      setTranscript((prev) => [...prev, { role: 'assistant', text: answer }]);
      setIsSpeaking(false);
      if (detail) setCapturedBooking(detail);
      speakText(answer);
    }, 360);
  };

  const handleCustomSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = customInput.trim();
    if (!text) return;
    setCustomInput('');
    const fallbackReply = `I've noted your question for ${scenario.businessName}. Our hours are ${scenario.hours}, and I can also log a callback request for our team to reply directly.`;
    triggerPrompt(text, fallbackReply);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="inline-flex flex-wrap gap-1 p-1 rounded-[10px] bg-surface-container-lowest border border-outline-variant self-start">
          {(
            [
              { id: 'clinic', label: 'Clinic' },
              { id: 'resort', label: 'Resort' },
              { id: 'salon', label: 'Salon' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => switchScenario(item.id)}
              className={`px-3.5 py-1.5 rounded-[7px] font-body text-[13px] font-medium cursor-pointer transition-colors ${
                scenarioId === item.id
                  ? 'bg-primary-container text-on-primary-container'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="p-5 rounded-[14px] bg-surface-container-lowest border border-outline-variant flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-title font-semibold text-[18px] text-on-surface">
                {scenario.businessName}
              </h3>
              <p className="font-label text-[12px] text-outline mt-0.5">
                {scenario.role} · {scenario.hours}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSoundEnabled((prev) => !prev);
                if (soundEnabled && 'speechSynthesis' in window) {
                  window.speechSynthesis.cancel();
                }
              }}
              aria-label={soundEnabled ? 'Mute voice playback' : 'Enable browser voice playback'}
              className="w-9 h-9 rounded-[8px] bg-surface-container border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary/50 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>

          <div
            aria-hidden="true"
            className="h-14 rounded-[10px] bg-surface-container-low border border-outline-variant flex items-center justify-center gap-1.5 px-4"
          >
            {Array.from({ length: 16 }).map((_, index) => (
              <span
                key={index}
                className={`w-1 rounded-full bg-gradient-to-t from-primary-container to-electric-blue ${
                  isSpeaking ? 'animate-wave-bar h-9' : 'h-2.5 opacity-45'
                }`}
                style={{
                  animationDelay: `${(index % 6) * 110}ms`,
                }}
              />
            ))}
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label text-[12px] text-secondary">Try asking</span>
            {scenario.prompts.map((prompt) => (
              <button
                key={prompt.id}
                type="button"
                onClick={() =>
                  triggerPrompt(prompt.question, prompt.answer, prompt.capturedDetail)
                }
                className="w-full text-left px-3.5 py-2.5 rounded-[10px] bg-surface-container border border-outline-variant text-[13px] text-on-surface hover:border-primary/60 hover:bg-surface-container-high transition-colors cursor-pointer flex items-center justify-between gap-2"
              >
                <span>{prompt.question}</span>
                <Mic className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        {capturedBooking && (
          <div className="p-4 rounded-[12px] bg-success/10 border border-success/35 flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-success mt-0.5 shrink-0" aria-hidden="true" />
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-[12px] text-success">
                Appointment request captured
              </span>
              <span className="font-body text-[13px] text-on-surface">
                {capturedBooking}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="lg:col-span-7 flex flex-col justify-between gap-4 p-5 rounded-[14px] bg-surface-container-lowest border border-outline-variant min-h-[340px]">
        <div className="flex flex-col gap-3 max-h-[300px] overflow-y-auto pr-1">
          {transcript.map((entry, idx) => (
            <div
              key={idx}
              className={`max-w-[88%] rounded-[12px] px-4 py-3 text-[14px] leading-[1.55] ${
                entry.role === 'assistant'
                  ? 'self-start bg-surface-container border border-outline-variant text-on-surface'
                  : 'self-end bg-primary-container/25 border border-primary/40 text-on-surface'
              }`}
            >
              <span className="block font-label text-[11px] text-outline mb-1">
                {entry.role === 'assistant' ? scenario.role : 'Caller'}
              </span>
              {entry.text}
            </div>
          ))}
          {isSpeaking && (
            <p className="font-label text-[12px] text-primary self-start px-2">
              Assistant responding…
            </p>
          )}
        </div>

        <form onSubmit={handleCustomSubmit} className="flex items-center gap-2 pt-3 border-t border-outline-variant/60">
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="Type a simulated caller question..."
            className="flex-1 min-w-0 px-3.5 py-2.5 rounded-[10px] bg-surface-container border border-outline-variant text-[14px] text-on-surface placeholder-outline focus:outline-none focus:border-primary"
          />
          <button
            type="submit"
            aria-label="Send simulated caller question"
            className="inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-primary-container text-on-primary-container hover:bg-electric-purple transition-colors cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

export function ProjectDemoModal({
  project,
  onClose,
  onInquireSimilar,
}: ProjectDemoModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  const mappedService: ServiceId =
    project.id === 'luxury-hotel'
      ? 'Website Development'
      : project.id === 'cottage-app'
        ? 'Web Application Development'
        : 'AI Voice Assistants';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-surface-container-lowest/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-[20px] bg-surface-container-low border border-outline-variant shadow-[0_32px_80px_-20px_rgba(0,0,0,0.9)] p-5 sm:p-8 flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-[12px] font-medium text-secondary">
              {project.category} · Interactive Studio Demo
            </span>
            <h2
              id="demo-modal-title"
              className="font-headline font-bold text-[24px] sm:text-[28px] leading-[1.2] text-on-surface"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close interactive demo"
            className="w-10 h-10 rounded-[10px] bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-primary/60 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {project.id === 'luxury-hotel' && <HotelBookingDemo image={project.image} />}
        {project.id === 'cottage-app' && <CottageDashboardDemo />}
        {project.id === 'ai-voice' && <VoiceAssistantDemo />}

        <div className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4">
          <span className="font-body text-[13px] text-outline">
            Demonstration concept built by Nexora Digital — not client work.
          </span>
          <button
            type="button"
            onClick={() => onInquireSimilar(mappedService)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[10px] bg-primary-container text-on-primary-container font-body text-[14px] font-semibold hover:bg-electric-purple transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Build Something Similar</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
