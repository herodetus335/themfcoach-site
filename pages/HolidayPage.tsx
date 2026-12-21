import React, { useEffect, useMemo, useState } from 'react';
import { Head } from 'vite-react-ssg';
import { useForm, ValidationError } from '@formspree/react';
import { Link, Navigate, useSearchParams } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import Button from '../components/Button';
import { PAGE_META } from '../seo/pageMeta';
import { HOLIDAY_CONFIG, holidaySmsHref } from '../utils/holidayCampaign';

const BENEFITS = [
  'Free in-person Fitness Assessment, no obligation',
  'Three bonus sessions when you commit to 3 months',
  'Your founding rate locked in for one year',
] as const;

const UTM_TO_REFERRAL: Record<string, string> = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  google: 'Google',
  email: 'Email',
};

const inputClassName =
  'w-full bg-brand-black border border-white/10 rounded-lg px-4 py-3 text-white focus:border-brand-neon focus:ring-1 focus:ring-brand-neon outline-none transition-all';

const labelClassName =
  'block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2';

function CheckIcon() {
  return (
    <svg
      className="mt-0.5 h-5 w-5 shrink-0 text-brand-neon"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6 10.2l2.4 2.4L14 7.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SnowflakeIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 2v20M4.9 6.5l14.2 11M4.9 17.5l14.2-11M7 12h10"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** CSS-only snowfall — no click blocking, disabled via prefers-reduced-motion. */
function Snowfall() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 5.7 + 3) % 100}%`,
        delay: `${(i % 9) * 0.7}s`,
        duration: `${10 + (i % 6)}s`,
        size: 2 + (i % 3),
        opacity: 0.25 + (i % 4) * 0.1,
      })),
    []
  );

  return (
    <div
      className="holiday-snowfall pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <style>{`
        @keyframes holiday-snow-fall {
          0% { transform: translate3d(0, -10%, 0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translate3d(12px, 110vh, 0); opacity: 0; }
        }
        .holiday-snowflake {
          position: absolute;
          top: -8px;
          border-radius: 9999px;
          background: #f5f5f0;
          animation-name: holiday-snow-fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .holiday-snowfall { display: none; }
        }
      `}</style>
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="holiday-snowflake"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
          }}
        />
      ))}
    </div>
  );
}

function StringLights() {
  return (
    <div className="absolute left-0 top-0 z-20 w-full overflow-hidden" aria-hidden="true">
      <svg
        className="block h-3 w-full"
        viewBox="0 0 600 12"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 4 Q50 10 100 4 T200 4 T300 4 T400 4 T500 4 T600 4"
          fill="none"
          stroke="rgba(212,175,55,0.55)"
          strokeWidth="1"
        />
        {[40, 100, 160, 220, 280, 340, 400, 460, 520, 580].map((x, i) => (
          <g key={x}>
            <circle
              cx={x}
              cy={i % 2 === 0 ? 7.5 : 3.5}
              r="2.2"
              fill={i % 3 === 0 ? '#00FF41' : i % 3 === 1 ? '#8B1E3F' : '#D4AF37'}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

const HolidayPage: React.FC = () => {
  const {
    SPOTS_TOTAL,
    SPOTS_LEFT,
    END_DATE_TEXT,
    TEXT_NUMBER,
    CAMPAIGN_ID,
  } = HOLIDAY_CONFIG;

  const [state, handleSubmit] = useForm('xqeezqvd');
  const [searchParams] = useSearchParams();
  const [referralSource, setReferralSource] = useState('');
  const [referralOther, setReferralOther] = useState('');
  const [utmSource, setUtmSource] = useState('');
  const [utmCampaign, setUtmCampaign] = useState('');
  const [submitFailed, setSubmitFailed] = useState(false);

  const spotsClaimed = Math.max(0, SPOTS_TOTAL - SPOTS_LEFT);
  const spotsFillPercent =
    SPOTS_TOTAL > 0 ? Math.min(100, (spotsClaimed / SPOTS_TOTAL) * 100) : 0;
  const textSmsHref = holidaySmsHref(TEXT_NUMBER);

  useEffect(() => {
    const source = (searchParams.get('utm_source') || '').trim();
    const campaign = (searchParams.get('utm_campaign') || '').trim();
    setUtmSource(source);
    setUtmCampaign(campaign);

    const mapped = UTM_TO_REFERRAL[source.toLowerCase()];
    if (mapped) {
      setReferralSource(mapped);
    }
  }, [searchParams]);

  useEffect(() => {
    if (state.errors) {
      setSubmitFailed(true);
    }
  }, [state.errors]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    setSubmitFailed(false);
    await handleSubmit(e);
  };

  if (state.succeeded) {
    return <Navigate to="/holiday/book" replace />;
  }

  return (
    <>
      <Head>
        <title>{PAGE_META.holiday.title}</title>
        <meta name="description" content={PAGE_META.holiday.description} />
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="relative min-h-screen overflow-x-hidden bg-brand-black pt-24 pb-12">
        <Snowfall />

        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="mb-8 inline-flex items-center text-sm font-bold uppercase tracking-wider text-gray-400 transition-colors hover:text-brand-neon focus:outline-none focus:ring-2 focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-brand-black"
          >
            <ChevronLeft className="mr-1 h-4 w-4" /> Back to Home
          </Link>

          <div className="relative overflow-hidden rounded-2xl border border-[#8B1E3F]/40 bg-brand-gray p-6 shadow-2xl sm:p-8 md:p-12">
            <StringLights />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent"
              aria-hidden="true"
            />

            <div className="mb-6 pt-2 text-center md:text-left">
              <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                <SnowflakeIcon className="h-3.5 w-3.5 text-[#D4AF37]" />
                LIMITED · JANUARY FOUNDING SPOTS
              </p>
              <h1 className="mb-3 text-3xl font-black uppercase italic text-white md:text-4xl">
                Make This the Year It Sticks
              </h1>
              <p className="text-gray-400">
                I&apos;m opening {SPOTS_TOTAL} Founding Spots at my Ashburn studio for
                people who are done restarting every February. Tell me about your goals
                so we can see if we&apos;re a good fit.
              </p>
            </div>

            <div
              className="mb-6 rounded-xl border border-white/10 bg-brand-black/60 p-4"
              aria-live="polite"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm text-gray-300">
                <span className="font-semibold text-white">
                  {SPOTS_LEFT} of {SPOTS_TOTAL} spots left
                </span>
                <span className="text-gray-400">
                  Closes {END_DATE_TEXT} or when full
                </span>
              </div>
              <div
                className="h-2 overflow-hidden rounded-full bg-white/10"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={SPOTS_TOTAL}
                aria-valuenow={spotsClaimed}
                aria-label={`${SPOTS_LEFT} of ${SPOTS_TOTAL} founding spots remaining`}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#8B1E3F] via-[#D4AF37] to-brand-neon transition-[width] duration-500"
                  style={{ width: `${spotsFillPercent}%` }}
                />
              </div>
            </div>

            <div className="mb-8 rounded-xl border border-[#D4AF37]/25 bg-brand-black/40 p-5">
              <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                What You Get
              </h2>
              <ul className="space-y-3">
                {BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm text-gray-200 sm:text-base">
                    <CheckIcon />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={onSubmit} className="space-y-6" noValidate={false}>
              <input type="hidden" name="campaign" value={CAMPAIGN_ID} />
              <input type="hidden" name="utm_source" value={utmSource} />
              <input type="hidden" name="utm_campaign" value={utmCampaign} />

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="holiday-name" className={labelClassName}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="holiday-name"
                    required
                    autoComplete="name"
                    className={inputClassName}
                    placeholder="John Doe"
                  />
                  <ValidationError
                    prefix="Name"
                    field="name"
                    errors={state.errors}
                    className="mt-1 text-sm text-red-500"
                  />
                </div>
                <div>
                  <label htmlFor="holiday-email" className={labelClassName}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="holiday-email"
                    required
                    autoComplete="email"
                    className={inputClassName}
                    placeholder="john@example.com"
                  />
                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={state.errors}
                    className="mt-1 text-sm text-red-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="holiday-phone" className={labelClassName}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="holiday-phone"
                    required
                    autoComplete="tel"
                    className={inputClassName}
                    placeholder="(555) 123-4567"
                  />
                  <ValidationError
                    prefix="Phone"
                    field="phone"
                    errors={state.errors}
                    className="mt-1 text-sm text-red-500"
                  />
                </div>
                <div>
                  <label htmlFor="holiday-goal" className={labelClassName}>
                    Primary Goal
                  </label>
                  <select
                    name="goal"
                    id="holiday-goal"
                    required
                    defaultValue="Muscle Gain"
                    className={`${inputClassName} appearance-none`}
                  >
                    <option value="Muscle Gain">Muscle Gain</option>
                    <option value="Fat Loss">Fat Loss</option>
                    <option value="Strength">Strength & Powerlifting</option>
                    <option value="Rehabilitation">Rehabilitation</option>
                    <option value="General Fitness">General Fitness</option>
                  </select>
                  <ValidationError
                    prefix="Goal"
                    field="goal"
                    errors={state.errors}
                    className="mt-1 text-sm text-red-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <label htmlFor="holiday-age" className={labelClassName}>
                    Current Age
                  </label>
                  <input
                    type="number"
                    name="age"
                    id="holiday-age"
                    required
                    min={13}
                    max={120}
                    className={inputClassName}
                    placeholder="e.g. 28"
                  />
                  <ValidationError
                    prefix="Age"
                    field="age"
                    errors={state.errors}
                    className="mt-1 text-sm text-red-500"
                  />
                </div>
                <div>
                  <label htmlFor="holiday-gender" className={labelClassName}>
                    Gender
                  </label>
                  <select
                    name="gender"
                    id="holiday-gender"
                    required
                    defaultValue=""
                    className={`${inputClassName} appearance-none`}
                  >
                    <option value="" disabled>
                      Select...
                    </option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                  <ValidationError
                    prefix="Gender"
                    field="gender"
                    errors={state.errors}
                    className="mt-1 text-sm text-red-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="holiday-timeline" className={labelClassName}>
                  Timeline (How fast do you want results?)
                </label>
                <select
                  name="timeline"
                  id="holiday-timeline"
                  required
                  defaultValue=""
                  className={`${inputClassName} appearance-none`}
                >
                  <option value="" disabled>
                    Select...
                  </option>
                  <option value="As fast as possible">As fast as possible</option>
                  <option value="3 months">3 months</option>
                  <option value="6 months">6 months</option>
                  <option value="12 months">12 months</option>
                  <option value="No rush">No rush / Flexible</option>
                </select>
                <ValidationError
                  prefix="Timeline"
                  field="timeline"
                  errors={state.errors}
                  className="mt-1 text-sm text-red-500"
                />
              </div>

              <div>
                <label htmlFor="holiday-location" className={labelClassName}>
                  Location (City/County)
                </label>
                <input
                  type="text"
                  name="location"
                  id="holiday-location"
                  required
                  className={inputClassName}
                  placeholder="e.g. Ashburn, Fairfax"
                />
                <ValidationError
                  prefix="Location"
                  field="location"
                  errors={state.errors}
                  className="mt-1 text-sm text-red-500"
                />
              </div>

              <div>
                <label htmlFor="holiday-message" className={labelClassName}>
                  Current Struggles / Notes
                </label>
                <textarea
                  name="message"
                  id="holiday-message"
                  rows={4}
                  className={`${inputClassName} resize-none`}
                  placeholder="Tell me a bit about your current routine and what's holding you back..."
                />
                <ValidationError
                  prefix="Message"
                  field="message"
                  errors={state.errors}
                  className="mt-1 text-sm text-red-500"
                />
              </div>

              <div>
                <label htmlFor="holiday-referral_source" className={labelClassName}>
                  Where did you find me?
                </label>
                <select
                  name="referral_source"
                  id="holiday-referral_source"
                  required
                  value={referralSource}
                  onChange={(e) => {
                    setReferralSource(e.target.value);
                    if (e.target.value !== 'Other') setReferralOther('');
                  }}
                  className={`${inputClassName} appearance-none`}
                >
                  <option value="" disabled>
                    Select...
                  </option>
                  <option value="Instagram">Instagram</option>
                  <option value="Facebook">Facebook</option>
                  <option value="Reddit">Reddit</option>
                  <option value="Google">Google</option>
                  <option value="Word of mouth">Word of mouth</option>
                  <option value="Other">Other</option>
                  <option value="Email">Email</option>
                </select>
                <ValidationError
                  prefix="Referral Source"
                  field="referral_source"
                  errors={state.errors}
                  className="mt-1 text-sm text-red-500"
                />
              </div>

              {referralSource === 'Other' && (
                <div>
                  <label
                    htmlFor="holiday-referral_source_other"
                    className={labelClassName}
                  >
                    Please specify
                  </label>
                  <input
                    type="text"
                    name="referral_source_other"
                    id="holiday-referral_source_other"
                    required
                    value={referralOther}
                    onChange={(e) => setReferralOther(e.target.value)}
                    className={inputClassName}
                    placeholder="Where did you hear about me?"
                  />
                  <ValidationError
                    prefix="Referral Source Other"
                    field="referral_source_other"
                    errors={state.errors}
                    className="mt-1 text-sm text-red-500"
                  />
                </div>
              )}

              {(submitFailed || state.errors) && !state.succeeded && (
                <p
                  className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                  role="alert"
                  aria-live="assertive"
                >
                  Something went wrong submitting your application. Please check the
                  fields above and try again.
                </p>
              )}

              <Button
                type="submit"
                fullWidth
                variant="primary"
                className="py-4 text-lg disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                disabled={state.submitting}
              >
                {state.submitting ? 'Submitting...' : 'Book My Free Assessment'}
              </Button>

              <p className="text-center text-sm text-gray-400">
                Questions first?{' '}
                <a
                  href={textSmsHref}
                  className="font-semibold text-brand-neon underline-offset-2 hover:underline focus:outline-none focus:ring-2 focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-brand-gray"
                >
                  Text me at {TEXT_NUMBER}
                </a>
              </p>

              <p className="text-center text-xs leading-relaxed text-gray-500">
                New clients only. Founding rate locked in for one year. Bonus sessions
                require a 3-month commitment. Limited spots. Offer ends {END_DATE_TEXT}.
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default HolidayPage;
