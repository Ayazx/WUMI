import { useState, useRef, useEffect } from 'react';
import { Tilt } from '@/components/magic/Tilt';
import {
  Activity,
  ClipboardList,
  FlaskConical,
  LayoutDashboard,
  Pill,
  Search,
  ShieldCheck,
  Stethoscope,
  UserRound,
  Users,
} from 'lucide-react';
import { BlurFade } from '@/components/magic/BlurFade';
import { BlurText } from '@/components/magic/BlurText';

/* Product preview: an honest interface mock of the clinic OS, not a
   screenshot and not a claims surface. Data shown is illustrative. */

const SIDEBAR = [
  { icon: LayoutDashboard, label: 'Overview', active: true },
  { icon: Users, label: 'Patient queue' },
  { icon: Stethoscope, label: 'Encounters' },
  { icon: FlaskConical, label: 'Lab inbox' },
  { icon: Pill, label: 'Pharmacy' },
  { icon: ShieldCheck, label: 'Consent ledger' },
];

const QUEUE = [
  { name: 'A. Raza', cnic: '42201-•••••••-1', reason: 'Follow-up · hypertension', tag: 'Checked in', tone: 'live' },
  { name: 'S. Malik', cnic: '35202-•••••••-4', reason: 'Lab results review', tag: 'Results ready', tone: 'ready' },
  { name: 'M. Iqbal', cnic: '61101-•••••••-9', reason: 'New patient · registration', tag: 'Waiting', tone: 'wait' },
  { name: 'F. Khan', cnic: '17301-•••••••-2', reason: 'Prescription refill', tag: 'Checked in', tone: 'live' },
];

const TIMELINE = [
  { when: 'Today · 09:41', what: 'Encounter documented — ICD-aligned diagnosis, e-prescription issued', who: 'Dr. S. Ahmed', kind: 'encounter' },
  { when: 'Today · 09:12', what: 'Consent granted — Clinician access, full record', who: 'Patient via health card', kind: 'consent' },
  { when: '12 Aug', what: 'CBC + HbA1c published to record — patient notified', who: 'Al-Shifa Lab', kind: 'lab' },
  { when: '12 Aug', what: 'Lab order placed — fasting panel', who: 'Dr. S. Ahmed', kind: 'order' },
  { when: '02 Aug', what: 'Metformin 500mg dispensed — interaction check passed', who: 'Rail Pharmacy', kind: 'rx' },
];

const LABS = [
  { patient: 'S. Malik', test: 'HbA1c', value: '7.2 %', flag: 'High', status: 'Published' },
  { patient: 'S. Malik', test: 'Hemoglobin', value: '13.1 g/dL', flag: 'Normal', status: 'Published' },
  { patient: 'N. Aslam', test: 'TSH', value: '3.1 mIU/L', flag: 'Normal', status: 'In inbox' },
  { patient: 'K. Shah', test: 'Lipid panel', value: 'Ordered', flag: '—', status: 'Awaiting sample' },
];

const TONE: Record<string, string> = {
  live: 'var(--color-brand-300)',
  ready: 'var(--signal-tide)',
  wait: 'var(--text-muted)',
};

const KIND_ICON: Record<string, typeof Activity> = {
  encounter: Stethoscope,
  consent: ShieldCheck,
  lab: FlaskConical,
  order: ClipboardList,
  rx: Pill,
};

type Tab = 'queue' | 'timeline' | 'labs';

const DashboardPreview = () => {
  const [tab, setTab] = useState<Tab>('queue');
  const frameRef = useRef<HTMLDivElement>(null);

  // Aceternity-style pointer glow — drives --mx/--my on the frame
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    el.addEventListener('pointermove', onMove);
    return () => el.removeEventListener('pointermove', onMove);
  }, []);

  const tabs: { id: Tab; label: string }[] = [
    { id: 'queue', label: 'Patient queue' },
    { id: 'timeline', label: 'Patient timeline' },
    { id: 'labs', label: 'Lab inbox' },
  ];

  return (
    <section className="relative z-10 -mt-32" aria-label="Product preview">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <BlurFade delay={60}>
          <Tilt max={2.5} className="max-w-5xl mx-auto">
            <div className="dash-frame pointer-glow" ref={frameRef}>
            {/* Browser chrome */}
            <div className="dash-chrome">
              <span className="dash-chrome__dot"></span>
              <span className="dash-chrome__dot"></span>
              <span className="dash-chrome__dot"></span>
              <span className="mono text-xs ml-3" style={{ color: 'var(--text-muted)' }}>
                wumi.health / clinic
              </span>
              <span className="ml-auto mono text-xs hidden sm:flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                <ShieldCheck className="h-3.5 w-3.5" style={{ color: 'var(--color-brand-300)' }} />
                Consent enforced
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[190px_1fr]" style={{ background: 'var(--surface)' }}>
              {/* Sidebar */}
              <aside className="hidden md:flex flex-col gap-1 p-3" style={{ borderRight: '1px solid var(--hairline)' }}>
                {SIDEBAR.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm"
                    style={{
                      background: item.active ? 'var(--chip)' : 'transparent',
                      color: item.active ? 'var(--text)' : 'var(--text-muted)',
                      fontWeight: item.active ? 600 : 400,
                    }}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </div>
                ))}
                <div className="mt-auto pt-3">
                  <div className="dash-pill">
                    <UserRound className="h-3 w-3" />
                    Dr. S. Ahmed · clinician
                  </div>
                </div>
              </aside>

              {/* Main */}
              <div className="p-4 sm:p-6 min-w-0">
                {/* Tabs */}
                <div className="flex flex-wrap gap-2 mb-5" role="tablist" aria-label="Dashboard views">
                  {tabs.map((t) => (
                    <button
                      key={t.id}
                      role="tab"
                      aria-selected={tab === t.id}
                      onClick={() => setTab(t.id)}
                      className="press px-3.5 py-1.5 rounded-pill text-sm font-medium transition-colors duration-fast"
                      style={{
                        background: tab === t.id ? 'var(--grad)' : 'transparent',
                        color: tab === t.id ? 'var(--deep)' : 'var(--text-muted)',
                        boxShadow: tab === t.id ? 'none' : 'inset 0 0 0 1px var(--hairline)',
                      }}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {tab === 'queue' && (
                  <div role="tabpanel" aria-label="Patient queue">
                    <div className="flex items-center justify-between mb-3">
                      <span className="mono text-xs" style={{ color: 'var(--text-muted)' }}>
                        Today · 4 waiting
                      </span>
                      <span className="mono text-xs hidden sm:flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                        <Search className="h-3.5 w-3.5" /> CNIC / QR lookup
                      </span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {QUEUE.map((p) => (
                        <div key={p.cnic} className="dash-row" style={{ boxShadow: 'inset 0 0 0 1px var(--hairline)' }}>
                          <span className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 font-semibold text-sm"
                            style={{ background: 'var(--chip)', color: 'var(--text)' }}>
                            {p.name.charAt(0)}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="text-sm font-semibold truncate" style={{ color: 'var(--text)' }}>{p.name}</div>
                            <div className="mono text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                              {p.cnic} · {p.reason}
                            </div>
                          </div>
                          <span className="dash-pill shrink-0" style={p.tone === 'wait' ? { color: 'var(--text-muted)' } : undefined}>
                            <span className="w-1.5 h-1.5 rounded-full" style={{ background: TONE[p.tone] }} />
                            {p.tag}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {tab === 'timeline' && (
                  <div role="tabpanel" aria-label="Patient timeline">
                    <div className="flex flex-col">
                      {TIMELINE.map((e, i) => {
                        const Icon = KIND_ICON[e.kind];
                        return (
                          <div key={i} className="flex gap-3.5">
                            <div className="flex flex-col items-center">
                              <span className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                                style={{ background: 'var(--chip)' }}>
                                <Icon className="h-4 w-4" style={{ color: 'var(--color-brand-300)' }} />
                              </span>
                              {i < TIMELINE.length - 1 && (
                                <span className="w-px flex-1 my-1" style={{ background: 'var(--hairline)' }} />
                              )}
                            </div>
                            <div className="pb-5 min-w-0">
                              <div className="mono text-xs mb-1" style={{ color: 'var(--text-muted)' }}>{e.when}</div>
                              <div className="text-sm" style={{ color: 'var(--text)' }}>{e.what}</div>
                              <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{e.who}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {tab === 'labs' && (
                  <div role="tabpanel" aria-label="Lab inbox">
                    <div className="overflow-x-auto -mx-1 px-1">
                      <table className="w-full text-sm min-w-[420px]">
                        <thead>
                          <tr className="mono text-xs" style={{ color: 'var(--text-muted)' }}>
                            <th className="text-left font-normal py-2 pr-4">Patient</th>
                            <th className="text-left font-normal py-2 pr-4">Test</th>
                            <th className="text-left font-normal py-2 pr-4">Result</th>
                            <th className="text-left font-normal py-2 pr-4">Flag</th>
                            <th className="text-left font-normal py-2">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {LABS.map((r) => (
                            <tr key={`${r.patient}-${r.test}`} className="dash-tr">
                              <td className="py-2.5 pr-4 font-medium whitespace-nowrap" style={{ color: 'var(--text)' }}>{r.patient}</td>
                              <td className="py-2.5 pr-4 whitespace-nowrap" style={{ color: 'var(--text)' }}>{r.test}</td>
                              <td className="py-2.5 pr-4 mono whitespace-nowrap" style={{ color: 'var(--text)' }}>{r.value}</td>
                              <td className="py-2.5 pr-4 whitespace-nowrap">
                                <span style={{ color: r.flag === 'High' ? 'var(--signal-alert)' : 'var(--text-muted)' }}>{r.flag}</span>
                              </td>
                              <td className="py-2.5">
                                <span className="dash-pill">{r.status}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          </Tilt>
        </BlurFade>

        <BlurFade delay={200}>
          <p className="text-center mt-6 text-sm" style={{ color: 'var(--text-muted)' }}>
            Product preview — interface in active development. Names and values shown are illustrative.
          </p>
        </BlurFade>
      </div>
    </section>
  );
};

export default DashboardPreview;
