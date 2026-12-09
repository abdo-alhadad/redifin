export const MODES = [
  {
    id: 'siege',
    name: 'Siege',
    tag: '5v5 · objective',
    players: '2.4k in queue',
    blurb: 'Hold the relay for ninety seconds while the other team tries to take it back.',
    accent: '#ff4d4d',
  },
  {
    id: 'rift',
    name: 'Rift',
    tag: '3v3 · ranked',
    players: '1.1k in queue',
    blurb: 'Three lanes, one core. Short matches that end when someone makes a mistake.',
    accent: '#ffb020',
  },
  {
    id: 'blackout',
    name: 'Blackout',
    tag: 'solo · battle royale',
    players: '6.8k in queue',
    blurb: 'Forty players, one map, and the lights go out every four minutes.',
    accent: '#7c6cff',
  },
  {
    id: 'drift',
    name: 'Drift',
    tag: 'duo · time trial',
    players: '890 in queue',
    blurb: 'Two drivers, one track, and a clock that does not forgive a bad corner.',
    accent: '#39d3a0',
  },
];

export const LEADERBOARD = [
  { rank: 1, name: 'kh4led', tag: 'RD', points: 14820, winRate: 68, region: 'ME' },
  { rank: 2, name: 'nyx.exe', tag: 'RF', points: 14410, winRate: 64, region: 'EU' },
  { rank: 3, name: 'sable', tag: 'RD', points: 13990, winRate: 61, region: 'NA' },
  { rank: 4, name: 'marwan7', tag: 'RD', points: 13260, winRate: 59, region: 'ME' },
  { rank: 5, name: 'tessellate', tag: 'RF', points: 12880, winRate: 57, region: 'APAC' },
  { rank: 6, name: 'zero_cool', tag: 'RD', points: 12410, winRate: 55, region: 'EU' },
];

export const FEATURES = [
  {
    title: 'Servers in your city',
    body: 'Twelve regions, matched by ping. If the closest one is full you get the next, not a lag spike.',
  },
  {
    title: 'No pay-to-win',
    body: 'Every weapon, mode and map is unlocked from the first match. Cosmetics are the only thing on sale.',
  },
  {
    title: 'Match replay',
    body: 'Every round is stored for thirty days. Scrub the timeline, read the damage log, share a clip.',
  },
];

export const STATS = [
  { value: '1.4M', label: 'matches this season' },
  { value: '38ms', label: 'median match ping' },
  { value: '12', label: 'server regions' },
];
