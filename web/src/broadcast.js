// Broadcast-graphic skins, one per edition, copied from the TV graphics each tournament used
// (reference images in /scoreboard). A skin is a structure (how the header, rows, footer and line-up
// are built) plus a palette that the board components turn into CSS variables.
//
// head.type  'title'  - team name (or "A v B") with a subtitle line; logo / board on either side
//            'big'    - a large centred title (stage or event) above a team bar
//            'versus' - stage pills above a "TEAM A | logo | TEAM B" bar
//            'side'   - a vertical "IND v PAK" strip on the left (Asia Cup 2025)
// foot       'plain'  EXTRAS 14   OVERS 50   TOTAL 227-6
//            'stack'  an EXTRAS row in the board, then OVERS / TOTAL underneath (T20 2007-10)
//            'pills'  three rounded pills: tag | EXTRAS · OVERS | total
//            'icc11'  50-OVER MATCH | EXTRAS · OVERS | TOTAL (2011-14 ICC)
//            'hash'   #TAG  EXTRAS  OVERS  [total]
//            'cwc'    #TAG  n EXTRAS  n OVERS  [angled total] (2023 onwards)
//            'boxes'  label [value] pairs
//            'rr'     RUN RATE | OVERS | EXTRAS | [total] (Asia Cup 2022-23)
//            'rr18'   RUN RATE | total | OVERS | EXTRAS (Asia Cup 2018)
//            'side'   big "PAK 146" with overs and extras, fall of wickets on the left
// runs       'split' runs and balls in two cells | 'paren' "43 (35)"
// how        'split' fielder and bowler columns | 'one' a single dismissal column | 'none'
// names      'upper' | 'mixed' (as written) | 'split' (first names light, surname bold)
// cols       bowling columns: 'full' OVERS MAIDENS RUNS WICKETS ECONOMY (dots replace maidens in T20)
//            'abbr' OVERS MDNS RUNS WKTS ECON | 'nbwd' O M R WK NB WD | 'mini' O M R W | 'figs' W-R overs
// fow        'grid' numbered row and score row | 'list' "1-37 Ramesh"
// xi.rows    tiles per row, or 'order' (top / middle / lower order groups)
// xi.cap     under the name: 'role' | 'name' (name bar only) | 'icon' (role icon)
// xi.foot    'toss' | 'bench' (squad members not playing today) | 'event' | null

// ---------------------------------------------------------------- palettes
const P_LIGHT = {
  frame: '#d5dbe4', panel: '#ffffff', head: '#ffffff', headText: '#1b2a52', sub: 'transparent', subText: '#2a7fc0',
  bar: '#ffffff', barText: '#1b2a52', row: '#ffffff', row2: '#f1f4f8', text: '#16213c', dim: '#46536f', line: 'rgba(20,40,80,.1)',
  num: 'transparent', numText: '#16213c', num2: 'transparent', num2Text: '#16213c', hot: '#2a7fc0', hotText: '#ffffff',
  th: 'transparent', fow: 'transparent', fowHead: 'transparent',
  foot: '#eef2f6', footText: '#1b2a52', box: '#1b2a52', boxText: '#ffffff', total: '#1b2a52', totalText: '#ffffff',
  pill: '#1b2a52', pillText: '#ffffff', accent: '#2a7fc0',
  tiles: 'transparent', tile: '#eef2f7', tileBorder: '#ffffff', photo: '#c9d1dc', name: '#ffffff', nameText: '#1b2a52',
  role: '#2a7fc0', roleText: '#ffffff', kind: '#d6332b', kindText: '#ffffff', group: '#ffffff', groupText: '#1b2a52',
  xifoot: '#ffffff', xifootText: '#1b2a52',
}

// ICC 2011-14 (ODI WC 2011, WT20 2012/14, CT 2013): white rows, blue number column, red not-out and total
const ICC11 = (o = {}) => ({
  hdr: { type: 'title', left: 'logo', name: 'vs', sub: 'stage-place', right: 'board' },
  ft: 'icc11', runs: 'split', how: 'split', names: 'upper', cols: 'full', fowStyle: 'grid', font: 'cond',
  xi: { rows: [6, 5], cap: 'role', foot: 'bench' },
  ...P_LIGHT,
  frame: 'linear-gradient(#dfe8ef,#c3d2dc)', head: 'linear-gradient(#ffffff,#eef3f6)', headText: '#1a2230', subText: '#2b8fd1',
  row: 'linear-gradient(90deg,#ffffff 60%,rgba(255,255,255,.75))', row2: 'linear-gradient(90deg,#f4f6f8 60%,rgba(244,246,248,.75))', text: '#111827',
  num: 'linear-gradient(#3aa7d8,#1c78b4)', numText: '#ffffff', num2: 'linear-gradient(#2a8cc4,#16649a)', num2Text: 'rgba(255,255,255,.8)', bnum: 'linear-gradient(#3aa7d8,#1c78b4)', bnumText: '#ffffff',
  hot: 'linear-gradient(90deg,#e2412b,#c4241a 70%,rgba(196,36,26,.7))', hotText: '#ffffff',
  th: 'transparent', thText: '#111827', fow: 'linear-gradient(90deg,#2a8cc4,#16649a)', fowText: '#ffffff', fowHead: 'linear-gradient(90deg,#3aa7d8,rgba(58,167,216,.5))', fowHeadText: '#ffffff',
  foot: '#ffffff', footText: '#111827', total: 'linear-gradient(#e2412b,#b81e14)', totalText: '#ffffff', box: '#ffffff', boxText: '#3a8fd1',
  tiles: 'linear-gradient(160deg,#6fc3ea,#2f8fca 45%,#9ad0ea)', tile: 'linear-gradient(#ffffff,#e3eaf0)', photo: '#4a4f57', name: '#ffffff', nameText: '#111827',
  role: '#2b8fd1', kind: '#d6332b', xifoot: '#ffffff', xifootText: '#111827',
  ...o,
})

// T20 World Cup 2007-10 and CT 2009: frosted white panels, teal number boxes, "THE FINAL - LORD'S" over "A vs B"
const FROST = (o = {}) => ({
  hdr: { type: 'title', top: 'stage-dash-place', name: 'vs', right: 'logo' },
  ft: 'stack', runs: 'split', how: 'split', names: 'upper', cols: 'full', fowStyle: 'grid', font: 'cond', econ: 'RPO',
  xi: { rows: [6, 5], cap: 'role', foot: null },
  ...P_LIGHT,
  frame: 'linear-gradient(#e9f0f2,#b9cdd2)', head: 'linear-gradient(#ffffff,#e9f0f2)', headText: '#131c24', subText: '#131c24',
  row: 'rgba(250,252,252,.93)', row2: 'rgba(238,243,244,.93)', text: '#131c24', num: '#2b93a8', numText: '#ffffff', num2: '#2b93a8', num2Text: '#ffffff', bnum: '#2b93a8', bnumText: '#ffffff',
  hot: 'linear-gradient(90deg,#2b93a8,#1f7d92)', hotText: '#ffffff', th: 'rgba(255,255,255,.95)', thText: '#131c24',
  fow: '#2b93a8', fowText: '#ffffff', fowHead: 'rgba(255,255,255,.9)', fowHeadText: '#131c24',
  foot: 'linear-gradient(#ffffff,#e1e9eb)', footText: '#131c24', total: 'transparent', totalText: '#131c24',
  tiles: 'linear-gradient(#e6f1f4,#bcd7de)', tile: 'linear-gradient(#e9f3f7,#b8dbe8)', tileBorder: '#ffffff', photo: '#3d4249', name: '#ffffff', nameText: '#131c24', role: '#2b93a8', kind: '#1f5d6b',
  xifoot: 'linear-gradient(#ffffff,#e1e9eb)', xifootText: '#131c24',
  ...o,
})

// modern "versus" boards: pills, a white team bar with bat / ball icons, white rows with column rules
const VS = (o = {}) => ({
  hdr: { type: 'versus', mid: 'logo', pills: 'top', venue: false },
  ft: 'pills', runs: 'split', how: 'split', names: 'upper', cols: 'full', fowStyle: 'grid', font: 'sans', rules: true,
  xi: { rows: [6, 5], cap: 'role', foot: 'bench' },
  ...P_LIGHT, frame: 'transparent', panel: 'transparent', bar: '#ffffff', head: 'transparent', sub: 'transparent',
  row: '#ffffff', row2: '#f2f4f8', fow: '#ffffff', fowText: '#16213c', tiles: 'transparent', tile: 'linear-gradient(#f4f5f7,#d9dde3)', photo: '#4c5058', name: '#ffffff', nameText: '#111111',
  ...o,
})

// World Test Championship finals: silver bar, white rows, coloured pills and highlights
const WTC = (hot, hotText = '#ffffff', pill = hot, pillText = hotText) =>
  VS({
    test: true, tag: 'ICC-CRICKET.COM',
    bar: 'linear-gradient(#f7f3ec,#d6cfc3)', barText: '#2a2a2a', row: '#fdfcfa', row2: '#eeece7', text: '#1d1d1d', dim: '#3a3a3a',
    hot, hotText, pill, pillText, th: '#1d1d1d', thText: '#ffffff', fowHead: '#1d1d1d', fowHeadText: '#ffffff',
    foot: 'linear-gradient(#f7f3ec,#d6cfc3)', footText: '#1d1d1d', total: hot, totalText: hotText,
    tile: 'linear-gradient(#ffffff,#dedad2)', photo: '#3a3a3a', name: '#ffffff', nameText: '#111111', role: '#f2d21b', roleText: '#111111',
    group: 'linear-gradient(#7a6a5e,#5a4b40)', groupText: '#ffffff', xifoot: 'linear-gradient(#f7f3ec,#d6cfc3)', xifootText: '#1d1d1d',
    xi: { rows: 'order', cap: 'role', foot: 'toss' },
  })

export const SKINS = {
  // ================================================================ ODI World Cup
  'odi-1999': {
    hdr: { type: 'title', align: 'center', left: 'logo', sub: 'format', right: 'board', light: true },
    ft: 'plain', runs: 'split', how: 'one', names: 'upper', cols: 'four', fowStyle: 'list', font: 'sans',
    xi: { rows: [4, 4, 3], cap: 'role', foot: 'event', title: 'TEAM LINEUP' },
    ...P_LIGHT, frame: 'rgba(205,210,218,.9)', panel: 'rgba(225,228,233,.92)', head: 'rgba(235,237,241,.95)', headText: '#222a3a', subText: '#222a3a',
    row: 'rgba(225,228,233,.9)', row2: 'rgba(225,228,233,.9)', text: '#141a2e', line: 'rgba(20,26,46,.35)', num: '#111111', numText: '#ffffff', num2: '#111111', num2Text: '#ffffff',
    hot: 'rgba(225,228,233,.9)', hotText: '#b0122a', th: 'transparent', foot: 'rgba(205,210,218,.95)', footText: '#141a2e', total: '#111111', totalText: '#ffffff',
    tiles: 'linear-gradient(90deg,#f3f4f6,#e4e7ec)', tile: 'linear-gradient(#ffffff,#e9ecf0)', tileBorder: '#c9ced6', photo: '#4c525c', name: '#ffffff', nameText: '#111111', role: '#ffffff', roleText: '#c8102e', kind: '#c8102e',
    xifoot: 'linear-gradient(90deg,#1b3a8f,#5a2a8f,#b0122a)', xifootText: '#ffffff',
  },
  'odi-2003': {
    hdr: { type: 'title', left: 'board-round', tag: true, right: 'event', light: true },
    ft: 'plain', runs: 'split', how: 'split', names: 'upper', cols: 'abbr', fowStyle: 'list', font: 'caps',
    xi: { rows: [4, 4, 3], cap: 'role', foot: 'event', title: 'TEAM LINEUP', suffix: 'TEAM' },
    ...P_LIGHT, frame: 'rgba(255,255,255,.85)', panel: 'rgba(10,14,12,.86)', head: 'linear-gradient(#ffffff,#d9dcd9)', headText: '#1a1a1a', subText: '#1a1a1a',
    row: 'rgba(14,18,16,.82)', row2: 'rgba(22,26,24,.82)', text: '#ffffff', dim: '#ffffff', numText: '#ffffff', num2Text: '#ffffff', line: 'rgba(255,255,255,.06)', hot: 'rgba(14,18,16,.82)', hotText: '#f5d311',
    th: 'transparent', thText: '#ffffff', fowHead: 'transparent', fowHeadText: '#ffffff', fowText: '#ffffff',
    foot: 'linear-gradient(#ffffff,#d9dcd9)', footText: '#1a1a1a', total: 'transparent', totalText: '#1a1a1a',
    tiles: 'radial-gradient(ellipse at 50% 0,#3b4442,#121816)', tile: 'linear-gradient(#e9ecef,#b9c0c6)', tileBorder: '#f1f1f1', photo: '#3c4148', name: '#ffffff', nameText: '#1a1a1a', role: '#8a6a2a', roleText: '#ffffff',
    xifoot: 'linear-gradient(#ffffff,#d9dcd9)', xifootText: '#1a1a1a',
  },
  'odi-2007': {
    hdr: { type: 'title', sub: 'stage', right: 'event-board' },
    ft: 'pills', tag: null, runs: 'paren', how: 'split', names: 'upper', cols: 'full', econ: 'ECON', fowStyle: 'grid', fowLabels: ['WICKET:', 'SCORE:'], font: 'cond',
    xi: { rows: [4, 4, 3], cap: 'name', foot: null, title: 'TEAM LINEUP' },
    ...P_LIGHT, frame: 'rgba(120,160,168,.6)', panel: 'rgba(24,70,78,.6)', head: 'linear-gradient(rgba(40,80,90,.75),rgba(40,80,90,.55))', headText: '#ffffff', subText: '#ffffff',
    row: 'linear-gradient(#3f8791,#2a6670)', row2: 'linear-gradient(#3f8791,#2a6670)', text: '#ffffff', dim: '#ffffff', numText: '#ffffff', num2Text: '#ffffff', line: 'rgba(0,0,0,.25)', numText: '#f5c518', num2Text: '#ffffff',
    hot: 'linear-gradient(90deg,#d29a3c,#a66f1e)', hotText: '#ffffff', th: 'linear-gradient(#e6a548,#b7781f)', thText: '#ffffff',
    fow: 'linear-gradient(#3f8791,#2a6670)', fowText: '#ffffff', fowHead: 'linear-gradient(#3f8791,#2a6670)', fowHeadText: '#ffffff',
    foot: 'transparent', footText: '#203038', box: 'linear-gradient(#f4f7f8,#c9d3d6)', boxText: '#203038', total: 'linear-gradient(#f4f7f8,#c9d3d6)', totalText: '#203038',
    tiles: 'linear-gradient(#dfe5ea,#b3bec6)', tile: 'linear-gradient(#f4f6f8,#cfd6dc)', tileBorder: '#ffffff', photo: '#444a52', name: 'linear-gradient(#d29a3c,#a66f1e)', nameText: '#ffffff',
  },
  'odi-2011': ICC11({ formatCell: true }),
  'odi-2015': {
    hdr: { type: 'big', l1: 'stage-long', l2: 'place', bar: 'vs-small', tag: 'hash' },
    ft: 'hash', tag: null, runs: 'split', how: 'split', names: 'upper', cols: 'figs', fowStyle: 'grid', font: 'sans',
    xi: { rows: [6, 5], cap: 'role', foot: 'toss' },
    ...P_LIGHT, frame: 'linear-gradient(135deg,#7f2fd0,#1fb6ff 30%,#1a45b0 55%,#f5c518 80%,#1fb6ff)', panel: 'linear-gradient(#1f4fc8,#163a9a)', head: 'transparent', headText: '#ffffff', subText: '#ffffff',
    bar: 'linear-gradient(90deg,#ffffff 70%,rgba(255,255,255,.4))', barText: '#1a2f8a', row: 'transparent', row2: 'transparent', text: '#ffffff', dim: '#ffffff', numText: '#ffffff', num2Text: '#ffffff', line: 'transparent',
    hot: '#ffffff', hotText: '#1a2f8a', th: 'transparent', thText: '#ffffff', fow: 'transparent', fowText: '#ffffff', fowHead: '#1fb6ff', fowHeadText: '#ffffff',
    foot: 'transparent', footText: '#ffffff', total: 'linear-gradient(#e3262f,#b5121b)', totalText: '#ffffff',
    tiles: 'transparent', tile: 'linear-gradient(#f2f4f8,#cfd6e2)', tileBorder: '#ffffff', photo: '#4a4f57', name: '#ffffff', nameText: '#111111', role: '#1a45b0', roleText: '#ffffff', kind: '#1fb6ff',
    xifoot: 'transparent', xifootText: '#1fb6ff',
  },
  'odi-2019': VS({
    tag: 'CRICKETWORLDCUP.COM', label: 'BATSMAN',
    frame: 'transparent', pill: '#1b2a6b', pillText: '#ffffff', bar: '#ffffff', barText: '#1b2a6b', text: '#1b2a6b', dim: '#1b2a6b',
    hot: 'linear-gradient(90deg,#e8418f,#1b2a6b 70%)', hotText: '#ffffff', th: '#1b2a6b', thText: '#ffffff', fowHead: '#1b2a6b', fowHeadText: '#ffffff',
    foot: '#ffffff', footText: '#1b2a6b', box: '#ffffff', total: '#ffffff', totalText: '#1b2a6b', tagBg: '#1b2a6b', tagText: '#ffffff',
    name: '#ffffff', nameText: '#111111', role: '#1b2a6b', kind: '#e8418f', xifoot: '#ffffff', xifootText: '#1b2a6b', backdrop: 'linear-gradient(135deg,#ff5aa5,#e8418f 40%,#7a2fb0)',
  }),
  'odi-2023': VS({
    hdr: { type: 'versus', mid: 'logo', pills: 'flags', venue: 'place', icons: 'ends' },
    ft: 'cwc', tag: '#CWC23', ornament: 'cwc23',
    pill: '#1aa6d9', pillText: '#ffffff', bar: '#ffffff', barText: '#1f1147', text: '#1f1147', dim: '#1f1147', sub: '#3b1a8f', subText: '#ffffff',
    hot: '#e8178c', hotText: '#ffffff', th: 'transparent', thText: '#e8178c', fowHead: '#e8178c', fowHeadText: '#ffffff',
    foot: '#1aa6d9', footText: '#ffffff', total: '#f5c518', totalText: '#1f1147', tagText: '#f5c518',
    name: '#ffffff', nameText: '#111111', role: '#1f1147', roleText: '#ffffff', kind: '#e8178c', group: '#ffffff', groupText: '#1f1147', xifoot: '#1aa6d9', xifootText: '#ffffff',
    backdrop: 'linear-gradient(135deg,#3b1a8f,#5a2bd6)', rules: false,
    xi: { rows: 'order', cap: 'role', foot: 'toss' },
  }),
  'wc27-2027': VS({
    hdr: { type: 'versus', mid: 'logo', pills: 'flags', venue: 'place', icons: 'ends' },
    ft: 'cwc', tag: '#CWC27', pill: '#fdb913', pillText: '#1a1a1a', sub: '#0f3d78', subText: '#ffffff', hot: '#ec2049', th: 'transparent', thText: '#0f3d78',
    fowHead: '#0f3d78', fowHeadText: '#ffffff', foot: '#0f3d78', footText: '#ffffff', total: '#fdb913', totalText: '#1a1a1a', tagText: '#fdb913',
    role: '#0f3d78', kind: '#ec2049', xifoot: '#0f3d78', xifootText: '#ffffff', backdrop: 'linear-gradient(135deg,#2072d0,#0f3d78)', rules: false,
    xi: { rows: 'order', cap: 'role', foot: 'toss' },
  }),

  // ================================================================ T20 World Cup
  't20-2007': FROST({ hdr: { type: 'title', top: 'event-stage', name: 'vs', right: 'logo' }, econ: 'ECONOMY', xi: { rows: [6, 5], cap: 'role', foot: null, hdr: { type: 'title', left: 'flag', sub: 'squad-event', right: 'logo' } } }),
  't20-2009': FROST({ dotsFirst: false }),
  't20-2010': FROST({}),
  't20-2012': ICC11({ formatCell: 'event' }),
  't20-2014': ICC11({ formatCell: 'event' }),
  't20-2016': {
    hdr: { type: 'title', left: 'flag', name: 'vs', sub: 'event-stage-place', right: 'site', above: 'logo' },
    ft: 'hash', tag: '#WT20', runs: 'split', how: 'split', names: 'upper', cols: 'full', dots: 'DOTS', fowStyle: 'grid', font: 'sans',
    xi: { rows: [6, 5], cap: 'role', foot: 'toss', hdr: { type: 'title', left: 'flag', name: 'vs', sub: 'stage', right: 'site', above: 'logo' } },
    ...P_LIGHT, frame: 'transparent', panel: 'rgba(240,246,250,.96)', head: 'linear-gradient(90deg,#1d6db8,#3f9be0 70%,#ffffff 85%)', headText: '#ffffff', subText: '#ffffff',
    row: 'rgba(255,255,255,.95)', row2: 'rgba(240,246,250,.95)', text: '#0f2d55', dim: '#0f2d55', hot: 'linear-gradient(90deg,#1d6db8,#2f8be0)', hotText: '#ffffff',
    th: 'transparent', thText: '#0f2d55', fowHead: '#1d6db8', fowHeadText: '#ffffff', foot: 'linear-gradient(90deg,#1d6db8,#2f8be0)', footText: '#ffffff', total: '#ffffff', totalText: '#0f2d55',
    tiles: 'rgba(240,246,250,.96)', tile: 'linear-gradient(#f2f6fa,#c9d7e3)', photo: '#3b4250', name: '#ffffff', nameText: '#111111', role: '#2aa5c8', kind: '#1d6db8',
    xifoot: 'linear-gradient(90deg,#1d6db8,#2f8be0)', xifootText: '#ffffff', backdrop: 'linear-gradient(#1b2433,#2a3a50)',
  },
  't20-2021': VS({
    tag: 'ICC-CRICKET.COM', label: 'BATTER', pill: '#ffd400', pillText: '#1d1147', barText: '#1d1147', text: '#1d1147', dim: '#1d1147',
    hot: '#e8334a', hotText: '#ffffff', th: '#e8334a', thText: '#ffffff', fowHead: '#e8334a', fowHeadText: '#ffffff',
    foot: '#6a3be6', footText: '#ffffff', tagBg: '#e8334a', tagText: '#ffffff', total: '#e8334a', totalText: '#ffffff',
    role: '#5a2bd6', kind: '#e8334a', xifoot: '#ffffff', xifootText: '#1d1147', backdrop: 'linear-gradient(135deg,#6a3be6,#2c137f)',
  }),
  't20-2022': VS({
    tag: 'ICC-CRICKET.COM', pill: '#e8336c', pillText: '#ffffff', barText: '#1d1147', text: '#1d1147', dim: '#1d1147', line: 'rgba(232,51,108,.25)',
    hot: '#1ab0e0', hotText: '#ffffff', th: '#1ab0e0', thText: '#ffffff', fowHead: '#1ab0e0', fowHeadText: '#ffffff',
    foot: '#e8336c', footText: '#ffffff', tagBg: '#1ab0e0', tagText: '#ffffff', total: '#1ab0e0', totalText: '#ffffff',
    role: '#1ab0e0', kind: '#e8336c', group: '#ffffff', groupText: '#1d1147', xifoot: '#1ab0e0', xifootText: '#ffffff', backdrop: 'linear-gradient(135deg,#5a2bd6,#2c137f)',
    xi: { rows: 'order', cap: 'role', foot: 'toss' },
  }),
  't20-2024': VS({
    hdr: { type: 'versus', mid: 'logo', pills: 'flags', venue: 'place', icons: 'ends' },
    ft: 'cwc', tag: '#T20WORLDCUP', pill: '#211a6b', pillText: '#ffffff', sub: '#211a6b', subText: '#ffffff', barText: '#211a6b', text: '#140f4a', dim: '#140f4a',
    hot: '#e8178c', hotText: '#ffffff', th: 'transparent', thText: '#211a6b', fowHead: '#3b2fd6', fowHeadText: '#ffffff',
    foot: '#211a6b', footText: '#ffffff', total: 'linear-gradient(90deg,#e8178c,#ff4fa3)', totalText: '#ffffff', tagText: '#ffffff',
    role: '#211a6b', kind: '#e8178c', group: '#ffffff', groupText: '#211a6b', xifoot: '#211a6b', xifootText: '#ffffff', backdrop: 'linear-gradient(135deg,#3b2fd6,#140f4a)', rules: false,
    xi: { rows: 'order', cap: 'role', foot: 'toss' },
  }),
  't20-2026': VS({
    hdr: { type: 'versus', mid: 'logo', pills: 'flags', venue: 'venue', icons: 'ends' },
    ft: 'cwc', tag: '#T20WORLDCUP', pill: '#f5a623', pillText: '#1b1660', sub: '#1b1660', subText: '#ffffff', barText: '#1b1660', text: '#120f3d', dim: '#120f3d',
    hot: '#e0148c', hotText: '#ffffff', th: 'transparent', thText: '#e0148c', fowHead: '#e0148c', fowHeadText: '#ffffff',
    foot: '#1b1660', footText: '#f5a623', total: 'linear-gradient(90deg,#e0148c,#ff4fa3)', totalText: '#ffffff', tagText: '#ffffff',
    role: '#1b1660', kind: '#e0148c', group: '#ffffff', groupText: '#1b1660', xifoot: '#1b1660', xifootText: '#f5a623', backdrop: 'linear-gradient(135deg,#0b0a2c,#1b1660 60%,#1fb6c9)', rules: false,
    xi: { rows: 'order', cap: 'role', foot: 'toss' },
  }),

  // ================================================================ Champions Trophy
  'ct-2002': {
    hdr: { type: 'title', left: 'logo', sub: 'event', light: false },
    ft: 'plain', runs: 'paren', how: 'split', names: 'upper', cols: 'nbwd', fowStyle: 'grid1', font: 'cond',
    xi: { rows: [6, 5], cap: 'role', foot: null, hdr: { type: 'title', left: 'logo', right: 'flag', tab: 'event' } },
    ...P_LIGHT, frame: 'rgba(80,110,124,.7)', panel: 'rgba(28,40,48,.82)', head: 'linear-gradient(rgba(70,110,130,.9),rgba(30,52,64,.9))', headText: '#ffffff', subText: '#e5eef3',
    row: 'rgba(40,54,62,.85)', row2: 'rgba(34,46,54,.85)', text: '#ffffff', dim: '#ffffff', numText: '#ffffff', num2Text: '#ffffff', line: 'rgba(0,0,0,.3)', num: 'linear-gradient(#f4f7f9,#cfd8de)', numText: '#14232c', bnum: 'linear-gradient(#f4f7f9,#cfd8de)', bnumText: '#14232c',
    hot: 'linear-gradient(90deg,#24557a,#163a57)', hotText: '#ffffff', th: 'linear-gradient(#2f6f94,#1c4a66)', thText: '#ffffff',
    fow: 'linear-gradient(#f4f7f9,#cfd8de)', fowText: '#14232c', fowHead: 'linear-gradient(#2f6f94,#1c4a66)', fowHeadText: '#ffffff',
    foot: 'linear-gradient(#2f6f94,#1c4a66)', footText: '#ffffff', total: 'transparent', totalText: '#ffffff',
    tiles: 'linear-gradient(#2c6fb7,#123d79)', tile: 'linear-gradient(#cfe0f5,#7da4d6)', tileBorder: '#ffffff', photo: '#1b1d22', name: '#ffffff', nameText: '#111111', role: '#1a56a8', roleText: '#ffffff', kind: '#d6332b',
  },
  'ct-2004': {
    hdr: { type: 'title', align: 'center', left: 'logo', sub: 'format', right: 'board-round' },
    ft: 'boxes', runs: 'paren', how: 'split', names: 'upper', cols: 'abbr', fowStyle: 'grid', fowLabels: ['WICKET:', 'SCORE:'], font: 'cond',
    xi: { rows: [6, 5], cap: 'role', foot: 'event', suffix: 'SQUAD', hdr: { type: 'title', align: 'center', left: 'logo' } },
    ...P_LIGHT, frame: 'linear-gradient(#dfe3e8,#aab3bd)', panel: 'linear-gradient(#e9ecef,#c8ced5)', head: 'linear-gradient(#3ea0e4,#1a6fc0)', headText: '#ffffff', sub: 'linear-gradient(#e6e9ec,#bfc6cd)', subText: '#1a2230',
    row: 'linear-gradient(90deg,#d9dde2,#f3f5f7 50%,#d9dde2)', row2: 'linear-gradient(90deg,#cfd4da,#eceff2 50%,#cfd4da)', text: '#141d2e', dim: '#141d2e',
    hot: 'linear-gradient(90deg,#1a6fc0,#3ea0e4)', hotText: '#ffffff', th: 'transparent', thText: '#141d2e',
    foot: 'linear-gradient(#e6e9ec,#bfc6cd)', footText: '#141d2e', box: 'linear-gradient(#3ea0e4,#1a6fc0)', boxText: '#ffffff',
    tiles: 'linear-gradient(#2f88d6,#1a5fb0)', tile: 'linear-gradient(#d9e6f4,#8eb2db)', tileBorder: '#ffffff', photo: '#1b1d22', name: '#ffffff', nameText: '#111111', role: '#1a6fc0', roleText: '#ffffff',
    xifoot: '#ffffff', xifootText: '#1a2230',
  },
  'ct-2006': {
    hdr: { type: 'title', left: 'board-round', sub: 'event-place', right: 'logo', subBar: true },
    ft: 'plain', runs: 'split', how: 'split', names: 'upper', cols: 'abbr', fowStyle: 'grid', fowLabels: ['WICKET', 'SCORE'], font: 'sans',
    xi: { rows: [6, 5], cap: 'role', foot: null, hdr: { type: 'title', left: 'board-round', sub: 'event-year', right: 'logo', subBar: true } },
    ...P_LIGHT, frame: 'transparent', panel: 'rgba(22,86,200,.85)', head: 'linear-gradient(90deg,#ffffff,#e6ecf5)', headText: '#0f2a5f', sub: 'linear-gradient(90deg,#1c62d8,#1556c8)', subText: '#ffffff',
    row: 'rgba(29,95,210,.92)', row2: 'rgba(23,82,191,.92)', text: '#ffffff', dim: '#ffffff', numText: '#ffffff', num2Text: '#ffffff', line: 'rgba(0,0,0,.18)', hot: '#ffffff', hotText: '#0f2a5f',
    th: 'transparent', thText: '#ffffff', fow: 'transparent', fowText: '#ffffff', fowHead: 'transparent', fowHeadText: '#ffffff',
    foot: 'linear-gradient(90deg,#1556c8,#1c62d8)', footText: '#ffffff', total: 'linear-gradient(90deg,#ffffff,#d6e2f7)', totalText: '#0f3a8f',
    tiles: 'linear-gradient(#eef3fa,#cfdcef)', tile: 'linear-gradient(#e6edf7,#a9c0e0)', tileBorder: '#ffffff', photo: '#1b1d22', name: '#ffffff', nameText: '#111111', role: '#1556c8', roleText: '#ffffff',
    backdrop: 'linear-gradient(135deg,#7fb2e8,#2a64b8)',
  },
  'ct-2009': FROST({ hdr: { type: 'title', top: 'stage-place', name: 'vs' }, stackLogo: true, xi: { rows: [6, 5], cap: 'role', foot: 'logo' } }),
  'ct-2013': ICC11({ formatCell: true, num: 'linear-gradient(#3aa7d8,#1c78b4)' }),
  'ct-2017': VS({
    hdr: { type: 'versus', mid: 'plate', pills: 'flags-logo', venue: false, icons: 'ends' },
    ft: 'hash', tag: '#CT17', label: 'BATSMAN', bar: 'linear-gradient(#ffffff,#e9eef4)', barText: '#173d7a', plate: '#173d7a', plateText: '#ffffff',
    text: '#10264d', dim: '#10264d', hot: 'linear-gradient(90deg,#1f6fc8,#2b8fe0)', hotText: '#ffffff', th: 'transparent', thText: '#10264d', fowHead: '#1f6fc8', fowHeadText: '#ffffff',
    foot: 'linear-gradient(90deg,#173d7a,#0f2a5a)', footText: '#ffffff', total: 'transparent', totalText: '#ffffff',
    role: '#1f6fc8', kind: '#173d7a', tile: 'linear-gradient(#f4f6f9,#d3dbe5)', xifoot: 'linear-gradient(90deg,#173d7a,#0f2a5a)', xifootText: '#ffffff', backdrop: 'linear-gradient(#2a3f5f,#7d97b8)',
  }),
  'ct-2025': VS({
    hdr: { type: 'versus', mid: 'logo', pills: 'flags', venue: 'venue', icons: 'ends' },
    ft: 'cwc', tag: '#CHAMPIONSTROPHY', font: 'cond', pill: '#2b3fbf', pillText: '#ffffff', sub: '#3ddc3d', subText: '#0d1a4a', barText: '#0d1a4a', text: '#0d1a4a', dim: '#0d1a4a',
    hot: '#0d1a4a', hotText: '#ffffff', th: 'transparent', thText: '#2b3fbf', fowHead: '#0d1a4a', fowHeadText: '#ffffff',
    foot: '#0d1a4a', footText: '#3ddc3d', total: '#3ddc3d', totalText: '#0d1a4a', tagText: '#ffffff', label: 'BATTER',
    role: '#0d1a4a', roleText: '#ffffff', kind: '#3ddc3d', kindText: '#0d1a4a', group: '#0d1a4a', groupText: '#ffffff', xifoot: '#0d1a4a', xifootText: '#ffffff',
    backdrop: 'linear-gradient(135deg,#c9d6ee,#8aa0d6)', rules: false,
    xi: { rows: 'order', cap: 'role', foot: 'toss' },
  }),

  // ================================================================ World Test Championship
  'wtc-2021': WTC('#2f7ed8'),
  'wtc-2023': WTC('linear-gradient(90deg,#2e8b3e,#1d6a2c)', '#ffffff', '#2e8b3e'),
  'wtc-2025': WTC('#f2d21b', '#1d1d1d'),
  'wtc-2027': WTC('#f2d21b', '#1d1d1d'),

  // ================================================================ Asia Cup
  'asia-2000': {
    hdr: { type: 'big', l1: 'event', l2: 'stage', bar: 'team', tag: 'bowling-word' },
    ft: 'plain', footColon: true, runs: 'paren', how: 'one', names: 'mixed', cols: 'mini', fowStyle: 'list', fowNames: false, font: 'wide',
    xi: { rows: [5, 6], cap: 'role', foot: null, hdr: { type: 'title', left: 'board-round', sub: 'event' } },
    ...P_LIGHT, frame: 'rgba(40,60,160,.6)', panel: 'linear-gradient(#0a1a5c,#13308f)', head: 'transparent', headText: '#ffffff', subText: '#ffffff',
    bar: 'linear-gradient(90deg,#0a1440,#13308f)', barText: '#ffffff',
    row: 'rgba(10,26,92,.65)', row2: 'rgba(10,26,92,.65)', text: '#ffffff', dim: '#ffd54a', numText: '#ffffff', num2Text: '#ffffff', line: 'transparent', numText: '#ffffff',
    hot: 'rgba(10,26,92,.65)', hotText: '#ffffff', th: 'transparent', thText: '#ffd54a', fowHead: 'transparent', fowHeadText: '#ffffff', fowText: '#ffd54a',
    foot: 'linear-gradient(90deg,#0a1440,#13308f)', footText: '#ffffff', total: 'transparent', totalText: '#ffd54a',
    tiles: 'linear-gradient(#123399,#081a5e)', tile: 'linear-gradient(#101820,#2a3644)', tileBorder: '#ffffff', photo: '#9aa3ad', name: '#ffffff', nameText: '#111111', role: '#ffffff', roleText: '#111111', kind: '#2b4fd0',
    backdrop: 'linear-gradient(135deg,#1a2a8a,#0a1440)',
  },
  'asia-2004': {
    hdr: { type: 'big', l1: 'team-kind', l2: 'event', small: true },
    ft: 'boxes', footOrder: ['overs', 'extras', 'total'], runs: 'paren', how: 'split', names: 'upper', cols: 'nbwd', fowStyle: 'list', font: 'wide',
    xi: { rows: [5, 6], cap: 'role', foot: null, hdr: { type: 'title', align: 'center', sub: 'vs-stage-place' } },
    ...P_LIGHT, frame: 'rgba(180,200,225,.6)', panel: 'rgba(120,150,190,.55)', head: 'linear-gradient(#232c3a,#3c4a5e)', headText: '#ffffff', subText: '#1a2440',
    row: 'rgba(150,175,210,.55)', row2: 'rgba(150,175,210,.55)', text: '#ffffff', dim: '#ffffff', numText: '#ffffff', num2Text: '#ffffff', line: 'transparent', hot: 'rgba(150,175,210,.55)', hotText: '#ffffff', hotMark: '#f5c518',
    th: 'transparent', thText: '#ffffff', fowText: '#ffffff', fowHeadText: '#ffffff', foot: 'linear-gradient(#cfd6de,#9aa6b4)', footText: '#1a2230', box: '#2a3240', boxText: '#ffffff',
    tiles: 'linear-gradient(#1a3f8f,#0f2a66)', tile: 'linear-gradient(#101820,#2a3644)', tileBorder: '#ffffff', photo: '#9aa3ad', name: '#ffffff', nameText: '#111111', role: '#ffffff', roleText: '#111111',
    xifoot: 'transparent', xifootText: '#ffffff', backdrop: 'linear-gradient(135deg,#5d7fa8,#a8bfd8)',
  },
  'asia-2008': {
    hdr: { type: 'title', left: 'board-round', sub: 'event' },
    ft: 'plain', runs: 'paren', how: 'split', names: 'upper', cols: 'full', econ: 'ECON', fowStyle: 'grid', font: 'cond',
    xi: { rows: [5, 6], cap: 'role', foot: null, hdr: { type: 'title', left: 'board-round', sub: 'event-year' } },
    ...P_LIGHT, frame: 'transparent', panel: 'rgba(20,32,36,.72)', head: 'linear-gradient(90deg,#1c8ea4,#0f5f70 60%,rgba(15,95,112,.4))', headText: '#ffffff', subText: '#e7f2f4', sub: 'linear-gradient(90deg,#d9e3e6,#b8c7cb 60%,rgba(184,199,203,.4))',
    row: 'rgba(20,32,36,.6)', row2: 'rgba(28,42,46,.6)', text: '#ffffff', dim: '#ffffff', numText: '#ffffff', num2Text: '#ffffff', line: 'rgba(0,0,0,.3)', num: 'linear-gradient(#ffffff,#d7dcde)', numText: '#16323c', bnum: 'linear-gradient(#ffffff,#d7dcde)', bnumText: '#16323c',
    hot: 'linear-gradient(90deg,#1f7fb0,#2a9fd0)', hotText: '#ffffff', th: 'linear-gradient(90deg,#1f7fb0,#2a9fd0)', thText: '#ffffff',
    fow: 'linear-gradient(#ffffff,#d7dcde)', fowText: '#16323c', fowHead: 'linear-gradient(90deg,#1f7fb0,#2a9fd0)', fowHeadText: '#ffffff',
    foot: 'linear-gradient(90deg,#1f7fb0,#2a9fd0)', footText: '#ffffff', total: 'transparent', totalText: '#ffffff', subName: '#1c8ea4',
    tiles: 'linear-gradient(#0f6f7a,#0b4c55)', tile: 'linear-gradient(#101418,#262c30)', tileBorder: '#ffffff', photo: '#9aa3ad', name: 'linear-gradient(#139aa6,#0b6c76)', nameText: '#ffffff', role: '#ffffff', roleText: '#111111',
    backdrop: 'linear-gradient(135deg,#0f3d47,#1c8ea4)',
  },
  'asia-2010': {
    hdr: { type: 'title', left: 'board-round', sub: 'stage-event', subBar: true },
    ft: 'boxes', footLower: true, runs: 'split', how: 'split', names: 'mixed', cols: 'abbr', abbrMixed: true, fowStyle: 'grid', fowLabels: ['Wicket:', 'Score:'], font: 'cond',
    xi: { rows: [5, 6], cap: 'role', foot: null, title: 'TEAMS', hdr: { type: 'title', sub: 'stage-event', subBar: true, teamBox: true } },
    ...P_LIGHT, frame: 'linear-gradient(#e2def5,#b6aee0)', panel: '#5b44d6', head: 'linear-gradient(90deg,#3d2a9e,#6a55e0)', headText: '#ffffff', sub: 'linear-gradient(#ffffff,#dcd8ee)', subText: '#1a1240',
    row: 'linear-gradient(#6a55e0,#5038c8)', row2: 'linear-gradient(#6a55e0,#5038c8)', text: '#ffffff', dim: '#ffffff', numText: '#ffffff', num2Text: '#ffffff', line: 'rgba(255,255,255,.35)', hot: 'linear-gradient(#ffffff,#e4e0f7)', hotText: '#1a1240',
    th: 'transparent', thText: '#1a1240', fow: 'linear-gradient(#6a55e0,#5038c8)', fowText: '#ffffff', fowHead: 'linear-gradient(#6a55e0,#5038c8)', fowHeadText: '#ffffff',
    foot: 'linear-gradient(#ffffff,#dcd8ee)', footText: '#1a1240', box: 'linear-gradient(#6a55e0,#5038c8)', boxText: '#ffffff',
    tiles: 'linear-gradient(#7c66ea,#5038c8)', tile: 'linear-gradient(#101418,#262c30)', tileBorder: '#ffffff', photo: '#a3a7ad', name: 'linear-gradient(#6a55e0,#4a34bd)', nameText: '#ffffff', role: '#ffffff', roleText: '#111111',
    backdrop: 'linear-gradient(135deg,#c9c1ef,#8b7be0)',
  },
  'asia-2012': null, // filled below (same graphics as 2010)
  'asia-2014': {
    hdr: { type: 'title', left: 'logo-box', sub: 'year-event-stage', right: 'board-shield', subBar: true, yellow: true },
    ft: 'hash', tag: null, runs: 'split', how: 'split', names: 'upper', cols: 'full', fowStyle: 'grid', fowLabels: ['FALL OF WICKETS', 'SCORE'], font: 'sans',
    xi: { rows: [6, 5], cap: 'role', foot: 'toss' },
    ...P_LIGHT, frame: 'transparent', panel: '#ffffff', head: 'linear-gradient(90deg,#4b1fa6,#7a3fd8 70%,rgba(122,63,216,.2))', headText: '#ffd400', sub: 'linear-gradient(90deg,#ffffff 75%,rgba(255,255,255,.3))', subText: '#1a1240',
    row: '#ffffff', row2: '#f6f4fb', text: '#1a1240', dim: '#1a1240', line: 'rgba(80,50,160,.15)', hot: 'linear-gradient(90deg,#5b2bc9,#7a3fd8)', hotText: '#ffffff',
    th: 'linear-gradient(90deg,#5b2bc9,#7a3fd8)', thText: '#ffffff', fowHead: 'linear-gradient(90deg,#5b2bc9,#7a3fd8)', fowHeadText: '#ffffff',
    foot: 'linear-gradient(90deg,#5b2bc9,#7a3fd8)', footText: '#ffd400', total: '#ffd400', totalText: '#1a1240',
    tiles: 'transparent', tile: 'linear-gradient(#2a2a2a,#0e0e0e)', tileBorder: '#d4a52a', photo: '#d8c2a5', name: 'linear-gradient(#6a35d0,#4b1fa6)', nameText: '#ffffff', role: '#ffffff', roleText: '#1a1240',
    xifoot: 'linear-gradient(90deg,#5b2bc9,#7a3fd8)', xifootText: '#ffffff', backdrop: 'linear-gradient(135deg,#4b1fa6,#ff6fb0 60%,#ffb347)',
  },
  'asia-2016': null, // filled below (2014 graphics with dot balls)
  'asia-2018': {
    hdr: { type: 'title', left: 'board-white', name: 'vs', sub: 'event-stage', slant: true },
    ft: 'rr18', runs: 'split', how: 'none', names: 'upper', cols: 'figs', fowStyle: 'none', font: 'sans',
    xi: { rows: [6, 5], cap: 'role', foot: null },
    ...P_LIGHT, frame: 'transparent', panel: 'rgba(14,18,16,.88)', head: 'linear-gradient(90deg,#14924a,#0b5a2a 80%,rgba(11,90,42,0))', headText: '#ffffff', sub: 'linear-gradient(90deg,#0b5a2a,#14924a 80%,rgba(20,146,74,0))', subText: '#ffffff',
    row: 'rgba(14,18,16,.7)', row2: 'rgba(22,28,24,.7)', text: '#ffffff', dim: '#ffffff', numText: '#ffffff', num2Text: '#ffffff', line: 'rgba(255,255,255,.05)', hot: '#eef2f0', hotText: '#0d2a18',
    th: 'transparent', thText: '#ffffff', foot: 'linear-gradient(90deg,#14924a,#0b5a2a)', footText: '#ffffff', total: 'transparent', totalText: '#ffffff',
    tiles: 'transparent', tile: 'linear-gradient(#1a9a4a,#0b3f1f)', tileBorder: '#3ddc6d', photo: '#c9ced3', name: '#ffffff', nameText: '#0b3f1f', role: 'transparent', roleText: '#ffffff',
    backdrop: 'linear-gradient(135deg,#0b1f14,#14924a)',
  },
  'asia-2022': {
    hdr: { type: 'title', align: 'center', left: 'board-round', sub: 'event', pill: true },
    ft: 'rr', runs: 'split', how: 'split', names: 'split', cols: 'full', dots: 'DOTS', fowStyle: 'grid', fowLabels: ['FALL OF WICKETS', 'SCORE'], font: 'sans', label: 'BATTER',
    xi: { rows: [11], cap: 'icon', foot: 'toss' },
    ...P_LIGHT, frame: 'transparent', panel: 'rgba(14,40,110,.82)', head: 'linear-gradient(#1f5fd1,#123e9a)', headText: '#ffffff', sub: 'transparent', subText: '#ffffff',
    row: 'transparent', row2: 'transparent', text: '#ffffff', dim: '#ffffff', numText: '#ffffff', num2Text: '#ffffff', line: 'transparent', hot: '#f2e33b', hotText: '#1a1a1a',
    th: 'transparent', thText: '#f2e33b', thBox: '#f2e33b', fowHead: 'transparent', fowHeadText: '#ffffff', fowBox: '#ffffff',
    foot: 'transparent', footText: '#ffffff', box: 'linear-gradient(#1f5fd1,#123e9a)', boxText: '#ffffff', total: '#0d1e4a', totalText: '#ffffff',
    tiles: 'transparent', tile: 'linear-gradient(#1f5fd1,#0d2a6e)', tileBorder: '#5a8ff0', photo: '#9fb3d6', name: 'linear-gradient(#1f5fd1,#123e9a)', nameText: '#ffffff', role: 'transparent', roleText: '#ffffff',
    xifoot: 'linear-gradient(#1f5fd1,#123e9a)', xifootText: '#ffffff', backdrop: 'linear-gradient(135deg,#0d2a6e,#2a6fe0)',
  },
  'asia-2023': {
    hdr: { type: 'title', align: 'center', right: 'board-round', sub: 'event-stage', pill: true },
    ft: 'rr', runs: 'split', how: 'split', names: 'split', cols: 'full', fowStyle: 'grid', fowLabels: ['FALL OF WICKETS', 'SCORE'], font: 'sans', label: 'BATTER',
    xi: { rows: [6, 5], cap: 'role', foot: 'toss', suffix: 'SQUAD' },
    ...P_LIGHT, frame: 'transparent', panel: 'rgba(6,14,24,.86)', head: 'linear-gradient(#0f3550,#081a2a)', headText: '#ffffff', sub: 'transparent', subText: '#ffffff',
    row: 'transparent', row2: 'transparent', text: '#ffffff', dim: '#ffffff', numText: '#ffffff', num2Text: '#ffffff', line: 'transparent', hot: 'linear-gradient(90deg,#1aa0e8,#4fc3ff)', hotText: '#ffffff',
    th: 'transparent', thText: '#ffffff', thBox: '#1aa0e8', fowHead: 'transparent', fowHeadText: '#ffffff', fowBox: '#1aa0e8',
    foot: 'transparent', footText: '#ffffff', box: 'linear-gradient(#0f3550,#081a2a)', boxText: '#ffffff', total: 'linear-gradient(90deg,#ff7a1a,#e85d00)', totalText: '#ffffff', glow: '#1aa0e8',
    tiles: 'transparent', tile: 'linear-gradient(#1a7a3a,#0b3f1f)', tileBorder: '#3ddc6d', photo: '#c9ced3', name: '#ffffff', nameText: '#111111', role: '#ffffff', roleText: '#111111',
    xifoot: 'linear-gradient(#2a1f5e,#15103a)', xifootText: '#ffffff', backdrop: 'linear-gradient(135deg,#2a0f5e,#6a2fc1)',
  },
  'asia-2025': {
    hdr: { type: 'side' },
    ft: 'side', runs: 'split', how: 'split', names: 'split', cols: 'full', dots: 'DOTS', fowStyle: 'side', font: 'sans', label: 'BATTER',
    xi: { rows: [6, 5], cap: 'role', foot: 'toss' },
    ...P_LIGHT, frame: 'linear-gradient(135deg,#ff4fa3,#6a2fc1 40%,#22d3ee)', panel: 'linear-gradient(120deg,#2a1a7a,#4b2aa8 60%,#2a1a7a)', head: 'transparent', headText: '#ffffff', sub: 'transparent', subText: '#ffffff',
    row: 'rgba(30,20,90,.35)', row2: 'rgba(40,28,110,.35)', text: '#ffffff', dim: '#ffffff', numText: '#ffffff', num2Text: '#ffffff', line: 'rgba(255,255,255,.08)', hot: 'linear-gradient(90deg,#2b6fe0,#3a7ff0)', hotText: '#ffffff',
    th: 'transparent', thText: '#ffffff', foot: 'transparent', footText: '#ffffff', total: 'transparent', totalText: '#ff8a3d',
    tiles: 'transparent', tile: 'transparent', tileBorder: 'transparent', photo: '#5b5490', name: '#22d3ee', nameText: '#14103a', role: '#6a2fc1', roleText: '#ffffff', kind: '#6a2fc1',
    xifoot: 'transparent', xifootText: '#ffffff',
  },
}
SKINS['asia-2012'] = SKINS['asia-2010']
SKINS['asia-2016'] = { ...SKINS['asia-2014'], hdr: { ...SKINS['asia-2014'].hdr, sub: 'year-event-stage' } }
// versus boards sit on the TV picture, so their column-heading row is a white strip
for (const k of Object.keys(SKINS)) if (SKINS[k].hdr.type === 'versus' && SKINS[k].th === 'transparent') SKINS[k] = { ...SKINS[k], th: '#ffffff' }

const FALLBACK = VS({})

export function skinFor(edition) {
  return (edition && SKINS[edition.id]) || FALLBACK
}

const STRUCT = new Set(['hdr', 'ft', 'runs', 'how', 'names', 'cols', 'fowStyle', 'font', 'xi', 'label', 'tag', 'econ', 'dots', 'fowLabels', 'formatCell',
  'test', 'rules', 'stackLogo', 'footColon', 'footOrder', 'footLower', 'abbrMixed', 'fowNames', 'ornament', 'dotsFirst'])

// the palette as CSS variables on the board
export function skinStyle(s) {
  const v = {}
  for (const [k, val] of Object.entries(s)) if (typeof val === 'string' && !STRUCT.has(k)) v[`--b-${k}`] = val
  return v
}
