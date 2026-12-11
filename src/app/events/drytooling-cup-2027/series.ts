// ============================================================================
// USAIC North American Drytooling Cup Series: all page content lives here.
// Edit this file to change dates, venues, prices or links; page.tsx only
// handles layout.
// ============================================================================

// Pricing is pending board approval. Change these two numbers and every
// "save $X" mention on the page (pricing card, membership box, About) updates.
const MEMBER_PRICE = 64
const NON_MEMBER_PRICE = 89
export const MEMBER_SAVINGS = NON_MEMBER_PRICE - MEMBER_PRICE

export const SERIES = {
  title: 'USAIC North American Drytooling Cup Series',
  subtitle: '2027 National Competition Series',
  tagline: 'One national series. Three stops. Compete across North America for the Cup.',

  memberPrice: MEMBER_PRICE,
  nonMemberPrice: NON_MEMBER_PRICE,

  aboutHeading: 'Open to every climber',
  about: [
    `The USAIC North American Drytooling Cup Series is open to everyone. Whether it's your first competition or you're an experienced competitor, you don't need to be on a team to enter. You don't need to be a member either, though USAIC members save $${MEMBER_SAVINGS} at every stop.`,
    'Three competitions make up one series. It starts at Longmont Climbing Collective in Longmont, Colorado on January 9, stops at The Edge in Halfmoon, New York on February 6, and finishes with the Series Final at Millcreek Common in Millcreek, Utah on March 13. Come for one stop or compete in all three.',
  ],

  membershipUrl: 'https://www.zeffy.com/en-US/ticketing/2026-2027-usa-ice-climbing-membership',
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
    { label: 'Scoring', value: 'UIAA scoring', placeholder: false },
  ],
}
