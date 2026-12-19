import React, { useEffect } from 'react';
import { Head } from 'vite-react-ssg';
import { Link } from 'react-router-dom';
import { getCalApi } from '@calcom/embed-react';
import { ChevronLeft } from 'lucide-react';
import { PAGE_META } from '../seo/pageMeta';
import { HOLIDAY_CONFIG } from '../utils/holidayCampaign';

const HolidayBookingPage: React.FC = () => {
  const { CAL_NAMESPACE, CAL_LINK } = HOLIDAY_CONFIG;

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      if (cancelled) return;

      cal('ui', {
        cssVarsPerTheme: {
          light: { 'cal-brand': '#fafafa' },
          dark: { 'cal-brand': '#00FF41' },
        },
        hideEventTypeDetails: false,
        layout: 'month_view',
      });

      // Open Cal as a dialog (not an inline embed)
      cal('modal', {
        calLink: CAL_LINK,
        config: {
          layout: 'month_view',
          useSlotsViewOnSmallScreen: 'true',
        },
      });
    })();

    return () => {
      cancelled = true;
    };
  }, [CAL_NAMESPACE, CAL_LINK]);

  return (
    <>
      <Head>
        <title>{PAGE_META.holidayBooking.title}</title>
        <meta name="description" content={PAGE_META.holidayBooking.description} />
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="min-h-screen bg-brand-black pt-24 pb-12">
        <div className="mx-auto max-w-lg px-4 sm:px-6">
          <Link
            to="/holiday"
            className="mb-8 inline-flex items-center text-sm font-bold uppercase tracking-wider text-gray-400 transition-colors hover:text-brand-neon focus:outline-none focus:ring-2 focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-brand-black"
          >
            <ChevronLeft className="mr-1 h-4 w-4" /> Back
          </Link>

          <div className="rounded-2xl border border-[#D4AF37]/30 bg-brand-gray p-8 text-center shadow-2xl">
            <h1 className="mb-3 text-3xl font-black uppercase italic text-white">
              Book Your Free Assessment
            </h1>
            <p className="mb-8 text-gray-400">
              The booking calendar should open in a popup. If it doesn&apos;t, use the
              button below.
            </p>

            <button
              type="button"
              data-cal-namespace={CAL_NAMESPACE}
              data-cal-link={CAL_LINK}
              data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
              className="inline-flex w-full cursor-pointer items-center justify-center bg-brand-neon px-6 py-4 text-lg font-bold uppercase tracking-wide text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(0,255,65,0.4)] focus:outline-none focus:ring-2 focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-brand-black"
            >
              Open Booking Calendar
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default HolidayBookingPage;
