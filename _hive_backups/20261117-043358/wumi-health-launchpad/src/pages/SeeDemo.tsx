import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
  Fingerprint,
  Stethoscope,
  FlaskConical,
  Pill,
  ArrowLeft,
  ArrowRight,
  LockKeyhole,
} from 'lucide-react';

const steps = [
  {
    icon: Fingerprint,
    title: 'Check-in by CNIC or QR health card',
    description:
      "The patient's record opens from the ID they already carry. No registration queues, no repeated intake forms — the clinician sees the longitudinal timeline instantly.",
  },
  {
    icon: Stethoscope,
    title: 'Document the encounter',
    description:
      'Vitals, diagnosis and notes are written to the shared clinical core. Every entry lands on the patient-owned record with a full audit trail behind it.',
  },
  {
    icon: Pill,
    title: 'Prescribe electronically',
    description:
      'E-prescriptions flow to the pharmacy rail with a fail-closed drug-interaction check on the way. Dispense events write back to the record.',
  },
  {
    icon: FlaskConical,
    title: 'Order tests, get structured results',
    description:
      'Test orders land in the lab\'s realtime inbox. Structured results publish straight into the patient\'s record and notify them — no paper slips.',
  },
];

const SeeDemo = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const step = steps[currentStep];
  const Icon = step.icon;

  return (
    <div className="min-h-screen" style={{ background: 'var(--hero-grad)' }}>
      {/* Back Button */}
      <Link
        to="/"
        className="fixed top-6 left-6 p-2 rounded-pill transition-colors hover:bg-surface2 z-20"
        style={{ color: 'var(--text-muted)', boxShadow: 'inset 0 0 0 1px var(--hairline)', background: 'color-mix(in srgb, var(--canvas) 60%, transparent)' }}
      >
        <ArrowLeft className="h-5 w-5" />
      </Link>

      <div className="relative z-10 pt-32 pb-section">
        {/* Header */}
        <div className="text-center mb-14 px-4">
          <div className="eyebrow-chip mb-5">Product walkthrough</div>
          <h1 className="text-h1 mb-4" style={{ color: 'var(--text)' }}>
            The clinical <span className="accent-word">loop</span>
          </h1>
          <p className="text-lead max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            One pass through Wumi Health as a clinic uses it today. Live screenshots land here
            once the first cohort goes public.
          </p>
        </div>

        {/* Step walkthrough */}
        <div className="max-w-3xl mx-auto px-4">
          <div className="ember-card ember-card-hover p-10 text-center">
            <div className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6" style={{ background: 'var(--chip)' }}>
              <Icon className="h-10 w-10 text-mint-core" />
            </div>
            <p className="eyebrow-chip mb-4 inline-flex">Step {currentStep + 1} of {steps.length}</p>
            <h2 className="text-h3 font-semibold mb-4" style={{ color: 'var(--text)' }}>{step.title}</h2>
            <p className="leading-relaxed max-w-xl mx-auto mb-8" style={{ color: 'var(--text-muted)' }}>
              {step.description}
            </p>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4">
              <Button
                variant="sec"
                size="icon"
                onClick={() => setCurrentStep((prev) => (prev - 1 + steps.length) % steps.length)}
                aria-label="Previous step"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>

              <div className="flex gap-2">
                {steps.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentStep(index)}
                    aria-label={`Go to step ${index + 1}`}
                    className="w-2 h-2 rounded-pill transition-all duration-medium ease-wumi"
                    style={{
                      background: index === currentStep ? 'var(--color-brand-core)' : 'var(--hairline)',
                      width: index === currentStep ? 24 : 8,
                    }}
                  />
                ))}
              </div>

              <Button
                variant="sec"
                size="icon"
                onClick={() => setCurrentStep((prev) => (prev + 1) % steps.length)}
                aria-label="Next step"
              >
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Security strip */}
          <div className="mt-6 flex items-start gap-3 justify-center px-2">
            <LockKeyhole className="h-4 w-4 text-mint-core mt-1 flex-shrink-0" />
            <p className="text-sm leading-relaxed text-center" style={{ color: 'var(--text-muted)' }}>
              Every step above runs against row-level security with consent enforced in the
              database — the patient grants access, denial always wins.
            </p>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button variant="hero" size="lg" className="group" asChild>
              <Link to="/request-demo">
                Get a Personalized Demo
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeeDemo;
