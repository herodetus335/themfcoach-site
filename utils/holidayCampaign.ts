/** Edit these before going live — holiday pages read from here. */
export const HOLIDAY_CONFIG = {
  SPOTS_TOTAL: 8,
  SPOTS_LEFT: 6,
  END_DATE_TEXT: 'January 18',
  TEXT_NUMBER: '703-865-1675',
  CAMPAIGN_ID: 'jan-founding-spots',
  /** Cal.com embed (namespace + event link) */
  CAL_NAMESPACE: 'holiday-free-fitness-evaluation-1-hour',
  CAL_LINK: 'themfcoach/holiday-free-fitness-evaluation-1-hour',
} as const;

export function holidaySmsHref(phoneDisplay: string): string {
  const digits = phoneDisplay.replace(/\D/g, '');
  return digits ? `sms:${digits}` : 'sms:';
}
