// ============================================================================
// USAIC North American Drytooling Cup Series: all page content lives here.
// Edit this file to change dates, venues, prices or links; page.tsx only
// handles layout.
// ============================================================================

export const SERIES = {
  title: 'USAIC North American Drytooling Cup Series',
  subtitle: '2027 National Competition Series',
  tagline: 'One national series. Three stops. Compete across North America for the Cup.',

  // Pricing is pending board approval. Change the two numbers below and the
  // "Members save $X" message updates on its own.
  memberPrice: 64,
  nonMemberPrice: 89,
  registrationNote: 'Registration is open through the day of each event.',

  about:
    'The USAIC North American Drytooling Cup Series brings three competitions together as one 2027 national series. It starts in Longmont, Colorado on January 9, stops in Halfmoon, New York on February 6, and finishes with the Series Final in Millcreek, Utah on March 13.',

  membershipUrl: 'https://www.zeffy.com/en-US/ticketing/2026-2027-usa-ice-climbing-membership',
  codeOfConductPath: '/about/rules-policies/code-of-conduct',
  contactPath: '/contact',

  // Each stop's Register button opens its Zeffy page in a new tab.
  // Leave zeffyUrl empty ('') to show a disabled "Registration opens soon" button.
  stops: [
    {
      number: '01',
      weekday: 'Saturday',
      date: 'January 9, 2027',
      shortDate: 'Jan 9',
      venue: 'Longmont Climbing Collective',
      city: 'Longmont, CO',
      final: false,
      zeffyUrl: 'https://www.zeffy.com/en-US/ticketing/usaic-north-american-drytooling-cup-longmont',
    },
    {
      number: '02',
      weekday: 'Saturday',
      date: 'February 6, 2027',
      shortDate: 'Feb 6',
      venue: 'The Edge',
      city: 'Halfmoon, NY',
      final: false,
      zeffyUrl: 'https://www.zeffy.com/en-US/ticketing/2-usaic-north-american-drytooling-cup-halfmoon-ny',
    },
    {
      number: '03',
      weekday: 'Saturday',
      date: 'March 13, 2027',
      shortDate: 'Mar 13',
      venue: 'Millcreek Common',
      city: 'Millcreek, UT',
      final: true, // shows the "Series Final" tag
      zeffyUrl: 'https://www.zeffy.com/en-US/ticketing/3-usaic-north-american-drytooling-cup-millcreek-ut',
    },
  ],

  // Still TBD. While `placeholder` is true, each shows as a visible yellow
  // [PLACEHOLDER] box. Once it's decided, put the real text in `value` and set
  // `placeholder: false` to show it as normal copy.
  details: [
    { label: 'Categories', value: 'Categories', placeholder: true },
    { label: 'Schedule', value: 'Day-of schedule', placeholder: true },
    // Likely UIAA scoring, pending board confirmation
    { label: 'Scoring', value: 'Series scoring', placeholder: true },
  ],
}

export const MEMBER_SAVINGS = SERIES.nonMemberPrice - SERIES.memberPrice
