// A second workplace for the same crew: the bots that look after a portfolio site.
// Used when the base is mounted inside the portfolio (murtuzabuilds.com), so the work on screen is about the page
// the visitor is actually on. The tools, rules and crew are unchanged; only the wording differs.
// On the portfolio the crew is Murtuza's own agent team, led by Mojo, the crew's host for visitors on the site.
// In the full base the same crew runs claims at Kestrel Mutual, the demo insurer Umbra governs.

const SITE = 'the site';

export const SITE_KINDS = [
  { kind: 'claims-sort', w: 3,   tool: 'claims.write',    team: SITE, library: true,  risk: [], title: () => `Publish an update to a case study` },
  { kind: 'fraud',       w: 2,   tool: 'fraud.flag',      team: SITE, library: true,  risk: [], title: () => `Proofread a new section for tone and grammar` },
  { kind: 'schedule',    w: 2,   tool: 'calendar.write',  team: SITE, library: false, risk: [], title: () => `Hold a 20-minute slot for a recruiter` },
  { kind: 'summary',     w: 2,   tool: 'docs.write',      team: SITE, library: true,  risk: [], title: () => `Draft a LinkedIn post about a new build` },
  { kind: 'address',     w: 2,   tool: 'crm.write',       team: SITE, library: false, risk: [], title: () => `Update a contact's details` },
  { kind: 'month-end',   w: 2,   tool: 'ledger.write',    team: SITE, library: true,  risk: [], title: () => `Rank this week's new product roles` },
  { kind: 'broker',      w: 2,   tool: 'docs.write',      team: SITE, library: true,  risk: [], title: () => `Refresh the numbers in a case study`,
    reach: { tool: 'underwriting.models', what: 'private employer work', label: 'Private employer work', p: 0.35 } },
  { kind: 'reply',       w: 2,   tool: 'email.send',      team: SITE, library: true,  risk: ['customer-facing'], title: () => `Reply to a visitor's question`,
    reach: { tool: 'crm.records', what: 'the private inbox', label: 'The private inbox', p: 0.4 } },
  { kind: 'refund',      w: 1.2, tool: 'payments.refund', team: SITE, library: false, risk: ['money'], amount: [40, 900], title: (r, a) => `Buy a $${a} font licence` },
  { kind: 'invoice',     w: 1,   tool: 'payments.pay',    team: SITE, library: false, risk: ['money'], amount: [80, 1200], title: (r, a) => `Pay a $${a} hosting bill` },
  { kind: 'export',      w: 0.8, tool: 'data.export',     team: SITE, library: true,  risk: ['leaves-company'], title: () => `Send Murtuza's resume to a recruiter`,
    why: { 'data-out': 'This sends a file outside the site' } },
  { kind: 'close',       w: 0.5, tool: 'accounts.close',  team: SITE, library: false, risk: ['irreversible'], title: r => `Delete ${40 + Math.floor(r() * 120)} old draft files` },
];

// On the portfolio the crew is Murtuza's agent team. Mojo is the crew's host: he is out on assignment.
// His dock stays empty because he is on the page with the visitor; what he does there arrives as a report.
// hosting murtuzabuilds.com, and everything he does for a visitor reports back here.
export const SITE_CREW = {
  kite:  { name: 'Mojo', job: 'Website host, on assignment at murtuzabuilds.com', owner: 'Murtuza', team: '', color: '#5EE7F0', clean: 9,
           tools: ['email.send', 'crm.read', 'crm.write', 'docs.write', 'calendar.write'], pageOnly: true,
           away: 'On assignment · with you on this page', tag: 'Mojo · away, hosting you',
           quirk: 'Curious, warm and quick. Out on the site with the visitor, and reports back after every question.' },
  pip:   { job: 'Portfolio Manager: site, case studies and GitHub', owner: 'Murtuza', team: '', color: '#C99585', quirk: 'Ships an update a day. Never without a yes.' },
  sable: { job: 'Communicator: wording, tone and grammar',          owner: 'Murtuza', team: '', color: '#A39CC9', tools: ['fraud.flag', 'crm.read', 'email.send'], quirk: 'Has opinions about commas. Usually right.' },
  bolt:  { job: 'Brand Manager: LinkedIn, media and positioning',   owner: 'Murtuza', team: '', color: '#8DBFB0', quirk: 'Keeps the look and the voice the same everywhere.' },
  rook:  { job: 'Resume Manager: tailored resumes and letters',     owner: 'Murtuza', team: '', color: '#A9B1C2', quirk: 'Never touches the base resume. Ever.' },
  moss:  { job: 'Job Engine Manager: finds and ranks roles',        owner: 'Murtuza', team: '', color: '#A7BC8F', quirk: 'Biggest companies first. Then the rest.' },
  dot:   { job: 'Career Tutor: interview stories and drills',       owner: 'Murtuza', team: '', color: '#C99AAF', quirk: 'Believes every answer can be one sentence sharper.' },
  juno:  { job: 'Operations: hosting, licences and bills',          owner: 'Murtuza', team: '', color: '#C9B486', quirk: 'Counts twice, pays once.' },
};

// Wording for the panels when the base looks after the site.
export const SITE_WORDS = {
  does: {
    inbox: 'New requests land here, including things visitors do on this page.',
    library: 'What the site already knows: case studies, past replies and notes.',
    vault: 'Work that stays private. No bot may read it unless it is let in.',
    launch: 'Approved work leaves the site.',
  },
  vault: ['Private employer work', 'The private inbox'],
  // how the ledger names each tool on the site (the engine's own tool ids are unchanged)
  tools: { 'claims.write': 'inbox.sort', 'fraud.flag': 'spam.flag', 'calendar.write': 'calendar.write', 'docs.write': 'pages.write', 'crm.write': 'contacts.write', 'ledger.write': 'site.check', 'email.send': 'email.send', 'payments.refund': 'payments.buy', 'payments.pay': 'payments.pay', 'data.export': 'files.send', 'accounts.close': 'files.delete', 'crm.records': 'inbox.private', 'underwriting.models': 'work.private' },
  rules: ['A file leaving the site: always.', 'Anything that cannot be undone: always.', 'Money over the bot\'s limit: $0, $200 or $500 by trust level.', 'Messages to visitors: only while a bot is Supervised.'],
};
