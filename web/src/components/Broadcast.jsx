import React from 'react'
import { stageInfo } from '../stage.js'
import { skinFor, skinStyle } from '../broadcast.js'
import { boardLogo } from '../boards.js'
import { teamKit } from '../teamColors.js'
import Flag from './Flag.jsx'

// Broadcast-style batting, bowling and line-up graphics built the way each edition's TV graphics were
// (structure and palette per edition in broadcast.js).

const ORD = { 1: '1ST', 2: '2ND', 3: '3RD', 4: '4TH' }

export function hashtag(d) {
  const n = d.tournament || ''
  const yy = String(d.year || '').slice(-2)
  if (/champions trophy/i.test(n)) return `#CT${yy}`
  if (/test championship/i.test(n)) return `#WTC${yy}`
  if (/asia cup/i.test(n)) return `#ASIACUP${yy}`
  if (/twenty20|t20/i.test(n)) return `#T20WC${yy}`
  if (/world cup/i.test(n)) return `#CWC${yy}`
  return ''
}

// ---------------------------------------------------------------- icons
const Bat = () => (
  <svg className="b-ico" viewBox="0 0 24 24" aria-label="batting" role="img">
    <title>Batting</title>
    <path fill="currentColor" d="M3.2 20.8l-.9-.9 2-4.5 3.4 3.4-4.5 2zM6 14.3l8.5-8.5a3 3 0 0 1 4.2 0l.5.5a3 3 0 0 1 0 4.2L10.7 19 6 14.3z" />
  </svg>
)
const Ball = () => (
  <svg className="b-ico" viewBox="0 0 24 24" aria-label="bowling" role="img">
    <title>Bowling</title>
    <circle cx="12" cy="12" r="9" fill="currentColor" />
    <path d="M6 5.5c3 3 3 10 0 13M18 5.5c-3 3-3 10 0 13" fill="none" stroke="rgba(0,0,0,.45)" strokeWidth="1.4" strokeDasharray="2 1.6" />
  </svg>
)
const Gloves = () => (
  <svg className="b-ico" viewBox="0 0 24 24" aria-label="wicketkeeper" role="img">
    <title>Wicketkeeper</title>
    <path fill="currentColor" d="M4 10V5.5a1.5 1.5 0 0 1 3 0V10h.6V3.5a1.5 1.5 0 0 1 3 0V10h.6V4.5a1.5 1.5 0 0 1 3 0V12l1.6-2a1.6 1.6 0 0 1 2.5 2l-3.3 5.2A6 6 0 0 1 9 20H8a4 4 0 0 1-4-4z" />
  </svg>
)
// the anonymous player silhouette broadcasters use when no photo is shown, wearing the side's playing shirt
const Silhouette = () => (
  <svg className="b-sil" viewBox="0 0 60 64" aria-hidden="true">
    <rect className="skin" x="25.5" y="29" width="9" height="11" rx="3" />
    <circle className="skin" cx="30" cy="20" r="12.5" />
    <path className="shirt" d="M3 64c.8-13.5 8.6-21.6 19.6-23.6L30 47l7.4-6.6C48.4 42.4 56.2 50.5 57 64z" />
    <path className="shade" d="M3.6 58h52.8l.6 6H3z" />
    <path className="trim" d="M22.6 40.4 30 47l7.4-6.6 2.6.6L30 50.2 20 41z" />
    <path className="stripe" d="M8.5 51.5c3.4-4.6 7.6-7.4 12.4-8.6M51.5 51.5c-3.4-4.6-7.6-7.4-12.4-8.6" />
  </svg>
)

// ---------------------------------------------------------------- text helpers
const up = (s) => String(s || '').toUpperCase()
const place = (d) => d.city || (d.venue || '').split(',').slice(-1)[0].trim()
const logoOf = (d) => (d.edition ? d.edition.final_logo || d.edition.logo : null)
const isFinalLogo = (d) => !!(d.edition && d.edition.final_logo)
const shortOf = (d, team) => (d.teams.find((t) => t.name === team) || {}).short || team.slice(0, 3).toUpperCase()
const eventName = (d) => d.tournament || ''
const year = (d) => String(d.year || '')
const eventNoYear = (d) => eventName(d).replace(/\s*\d{4}(-\d{2})?\s*$/, '')

function stageText(d) {
  const s = stageInfo(d.stage)
  if (s.ko) return s.long.toUpperCase()
  if (d.match_number) return `MATCH ${d.match_number}`
  return up(d.stage || d.group || d.format)
}
function stageLong(d) {
  const s = stageInfo(d.stage)
  if (s.ko) return s.long === 'Final' ? 'THE FINAL' : s.long.toUpperCase()
  return stageText(d)
}
const formatText = (d) => (d.format === 'T20' ? '20 OVER MATCH' : d.format === 'Test' ? 'TEST MATCH' : '50 OVER MATCH')

function txt(d, mode, other) {
  switch (mode) {
    case 'stage': return stageText(d)
    case 'stage-long': return stageLong(d)
    case 'place': return up(place(d))
    case 'stage-place': return `${stageText(d)}${place(d) ? `, ${up(place(d))}` : ''}`
    case 'stage-dash-place': return `${stageLong(d)}${place(d) ? ` - ${up(place(d))}` : ''}`
    case 'event': return up(eventName(d))
    case 'event-year': return `${up(eventNoYear(d))} - ${year(d)}`
    case 'event-place': return `${up(eventNoYear(d))} - ${up(place(d))}`
    case 'event-stage': return `${up(eventName(d))} - ${stageText(d)}`
    case 'event-stage-place': return `${up(eventName(d))} ${stageText(d)}${place(d) ? `, ${up(place(d))}` : ''}`
    case 'year-event-stage': return `${year(d)} ${up(eventNoYear(d))}, ${stageText(d)}`
    case 'stage-event': return `${stageInfo(d.stage).ko ? stageInfo(d.stage).long : d.match_number ? `Match ${d.match_number}` : d.stage || ''} - ${eventName(d)}`
    case 'format': return formatText(d)
    case 'squad-event': return `SQUAD – ${up(eventName(d))}`
    case 'vs-stage-place': return `VS ${up(other)} (${stageText(d)})${place(d) ? `, ${up(place(d))}` : ''}`
    default: return ''
  }
}

// a player's name the way the skin writes it
function PName({ name, skin }) {
  if (skin.names !== 'split') return <>{name}</>
  const parts = String(name).split(' ')
  if (parts.length < 2) return <b>{name}</b>
  return (
    <>
      <span className="first">{parts.slice(0, -1).join(' ')}</span> <b>{parts[parts.length - 1]}</b>
    </>
  )
}

// ---------------------------------------------------------------- logos and badges
function Board({ team, h = 26, className = '' }) {
  const src = boardLogo(team)
  return src ? <img className={`b-board ${className}`} src={src} alt={`${team} cricket board logo`} style={{ height: h }} loading="lazy" /> : <Flag team={team} h={Math.round(h * 0.7)} />
}
function Slot({ kind, d, team }) {
  const logo = logoOf(d)
  switch (kind) {
    case 'logo':
      return logo ? <img className={`b-logo ${isFinalLogo(d) ? 'final' : ''}`} src={logo} alt={`${d.tournament} logo`} /> : null
    case 'logo-box':
      return logo ? <span className="b-logobox"><img className={`b-logo ${isFinalLogo(d) ? 'final' : ''}`} src={logo} alt={`${d.tournament} logo`} /></span> : null
    case 'board': return <Board team={team} h={40} />
    case 'board-round': return <span className="b-round"><Board team={team} h={44} /></span>
    case 'board-white': return <span className="b-white"><Board team={team} h={50} /></span>
    case 'board-shield': return <span className="b-shield"><Board team={team} h={46} /></span>
    case 'flag': return <span className="b-flagbox"><Flag team={team} h={30} /></span>
    case 'site': return <span className="b-site">icc-cricket.com</span>
    case 'event':
      return <span className="b-event"><i>{eventNoYear(d)}</i><small>{up(place(d))} {year(d)}</small></span>
    case 'event-board':
      return <span className="b-eventboard"><span className="b-event"><i>{eventNoYear(d)}</i><small>{up(place(d))} {year(d)}</small></span><Board team={team} h={40} /></span>
    default: return null
  }
}

// ---------------------------------------------------------------- headers
function HeadTitle({ d, skin, h, active, other, kind }) {
  const xi = kind === 'xi'
  const t1 = d.teams[0] ? d.teams[0].name : active
  const t2 = d.teams[1] ? d.teams[1].name : other
  const suffix = xi && skin.xi && skin.xi.suffix
  const sub = xi && skin.xi && skin.xi.title && !h.teamBox ? skin.xi.title : txt(d, h.sub, other)
  const name = h.name === 'vs' ? (
    <span className="b-vsname">
      <span className={t1 === active ? 'on' : ''}>{t1}</span> <small>{skin.hdr && skin.hdr.top ? 'vs' : 'v'}</small> <span className={t2 === active ? 'on' : ''}>{t2}</span>
    </span>
  ) : (
    <span className="b-teamname">
      {h.teamBox && xi ? (skin.xi.title || 'TEAMS') : active}
      {suffix && <small> {suffix}</small>}
      {h.tag && !xi && <small> {kind === 'bat' ? 'Batting' : 'Bowling'}</small>}
    </span>
  )
  return (
    <>
      {h.above === 'logo' && <div className="b-above"><Slot kind="logo" d={d} /></div>}
      {h.tab && <div className="b-tab">{txt(d, h.tab === 'event' ? 'event' : h.tab)}</div>}
      <div className={`b-head ${h.align === 'center' ? 'center' : ''} ${h.pill ? 'pill' : ''} ${h.slant ? 'slant' : ''} ${h.yellow ? 'yellow' : ''}`}>
        {h.left && <span className="b-slot l"><Slot kind={h.left} d={d} team={active} /></span>}
        <div className="b-headtext">
          {h.top && <span className="b-top">{txt(d, h.top, other)}</span>}
          <b className="b-name1">{name}</b>
          {sub && !h.subBar && <span className="b-subline">{sub}</span>}
        </div>
        {h.right && <span className="b-slot r"><Slot kind={h.right} d={d} team={active} /></span>}
      </div>
      {sub && h.subBar && <div className="b-subbar">{sub}</div>}
      {h.teamBox && xi && <div className="b-teambox">{active}</div>}
    </>
  )
}

function HeadBig({ d, skin, h, active, other, kind }) {
  const xi = kind === 'xi'
  const l1 = h.l1 === 'team-kind' ? `${active}${xi ? '' : ` ${kind === 'bat' ? 'BATTING' : 'BOWLING'}`}` : txt(d, h.l1, other)
  return (
    <div className={`b-big ${h.small ? 'small' : ''}`}>
      {!h.small && <Slot kind="logo" d={d} />}
      <div className="b-bigtitle">
        <b>{l1}</b>
        {h.l2 && <span>{txt(d, h.l2, other)}</span>}
      </div>
      {h.bar && (
        <div className="b-teambar">
          {h.bar === 'vs-small' ? (
            <><b>{active}</b> <small>v {other}</small></>
          ) : (
            <><b>{active}{h.tag === 'bowling-word' && kind === 'bowl' ? ' BOWLING' : ''}</b>{xi && <small> v {other}</small>}</>
          )}
          {h.tag === 'hash' && <span className="b-hash">#{shortOf(d, active)}v{shortOf(d, other)}</span>}
        </div>
      )}
    </div>
  )
}

function HeadVersus({ d, skin, h, left, right, active, kind, innN }) {
  const logo = logoOf(d)
  const xi = kind === 'xi'
  const pills = skin.test && !xi ? [stageText(d), `${ORD[innN] || `${innN}TH`} INNINGS`] : [stageText(d), up(place(d)) || d.format]
  const logoImg = logo && <img className={`b-logo ${isFinalLogo(d) ? 'final' : ''}`} src={logo} alt={`${d.tournament} logo`} />
  // the batting side (always on the left of an innings board) carries the bat, the bowling side the ball
  const icon = (team) => (kind === 'xi' ? null : team === left ? <Bat /> : <Ball />)
  return (
    <>
      {h.pills === 'top' && (
        <div className="b-pills">
          <span className="b-pill">{pills[0]}</span>
          {logoImg}
          <span className="b-pill">{pills[1]}</span>
        </div>
      )}
      {h.pills === 'flags' && (
        <div className="b-pills flags">
          <Flag team={left} h={24} />
          <span className="b-pill">{pills[0]}</span>
          <Flag team={right} h={24} />
        </div>
      )}
      {h.pills === 'flags-logo' && (
        <div className="b-pills flags">
          <Flag team={left} h={28} />
          {logoImg}
          <Flag team={right} h={28} />
        </div>
      )}
      <div className={`b-bar ${h.icons === 'ends' ? 'ends' : ''} ${h.mid === 'logo' && h.pills !== 'top' ? 'withlogo' : ''}`}>
        <span className={`b-team l ${left === active ? 'on' : ''}`}>
          {h.icons === 'ends' && <span className="b-endico">{icon(left)}</span>}
          {h.icons !== 'ends' && <Flag team={left} h={22} />}
          <b>{left}</b>
          {h.icons !== 'ends' && !xi && <span className="b-role">{icon(left)}</span>}
        </span>
        {h.mid === 'plate' ? (
          <span className="b-plate"><b>{stageText(d)}</b><small>{up(place(d))}</small></span>
        ) : h.pills !== 'top' ? (
          <span className="b-midlogo">{logoImg}</span>
        ) : (
          <span className="b-vsmark" />
        )}
        <span className={`b-team r ${right === active ? 'on' : ''}`}>
          {h.icons !== 'ends' && !xi && <span className="b-role">{icon(right)}</span>}
          <b>{right}</b>
          {h.icons !== 'ends' && <Flag team={right} h={22} />}
          {h.icons === 'ends' && <span className="b-endico">{icon(right)}</span>}
        </span>
      </div>
      {h.venue && <div className="b-venue">{h.venue === 'venue' ? up(d.venue) : up(place(d))}</div>}
    </>
  )
}

// header + content + footer, in the skin's structure
function Frame({ d, skin, active, other, kind, children, foot, innN, left, right }) {
  const h = (kind === 'xi' && skin.xi && skin.xi.hdr) || skin.hdr
  const logo = logoOf(d)
  if (h.type === 'side') {
    const pair = `${shortOf(d, active)} v ${shortOf(d, other)}`
    const tabs = ['BATTING', "P'SHIPS", 'BOWLING', 'SUMMARY']
    return (
      <div className="b-body b-side">
        <div className="b-strip">
          <span>{pair}</span>
          {logo && <img src={logo} alt="" />}
        </div>
        <div className="b-main">
          <div className="b-sidehead">
            {kind === 'xi' ? (
              <><b>{active}</b><i>| {up(eventName(d))}{isFinalLogo(d) || stageInfo(d.stage).long === 'Final' ? ': THE FINAL' : `: ${stageText(d)}`}</i></>
            ) : (
              <>
                <span className="b-tabs">{tabs.map((t) => <span key={t} className={(kind === 'bat' && t === 'BATTING') || (kind === 'bowl' && t === 'BOWLING') ? 'on' : ''}>{t}</span>)}</span>
                <i>{up(eventName(d))}{stageInfo(d.stage).long === 'Final' ? ': THE FINAL' : `: ${stageText(d)}`}</i>
              </>
            )}
            <Flag team={active} h={20} />
          </div>
          {children}
          {foot}
        </div>
      </div>
    )
  }
  return (
    <div className={`b-body t-${h.type}`}>
      {h.type === 'title' && <HeadTitle d={d} skin={skin} h={h} active={active} other={other} kind={kind} />}
      {h.type === 'big' && <HeadBig d={d} skin={skin} h={h} active={active} other={other} kind={kind} />}
      {h.type === 'versus' && <HeadVersus d={d} skin={skin} h={h} left={left || active} right={right || other} active={active} kind={kind} innN={innN} />}
      <div className="b-content">{children}</div>
      {foot}
    </div>
  )
}

// ---------------------------------------------------------------- footer
function Foot({ d, inn, skin }) {
  const ex = inn.extras || {}
  const wk = inn.wickets !== null && inn.wickets !== undefined && inn.wickets < 10
  const total = `${inn.runs}${wk ? `-${inn.wickets}` : ''}`
  const extras = ex.total ?? 0
  const overs = String(inn.overs || '').replace(/\.0$/, '')
  const rr = inn.run_rate !== null && inn.run_rate !== undefined ? Number(inn.run_rate).toFixed(2).replace(/0$/, '') : '–'
  const tag = skin.tag === undefined ? hashtag(d) : skin.tag
  const lab = (s) => (skin.footLower ? s.charAt(0) + s.slice(1).toLowerCase() : s)
  const c = skin.footColon ? ':' : ''
  switch (skin.ft) {
    case 'side':
      return (
        <div className="b-foot side">
          {inn.fow && inn.fow.length > 0 ? (
            <div className="b-sidefow">
              <span className="b-fowtag">FALL OF WICKETS</span>
              <div className="nums">{Array.from({ length: 10 }, (_, i) => <span key={i}>{i + 1}</span>)}</div>
              <div className="nums sc">{Array.from({ length: 10 }, (_, i) => <span key={i}>{inn.fow[i] ? inn.fow[i].score : ''}</span>)}</div>
            </div>
          ) : <span />}
          <div className="b-sidetotal">
            <span className="b-bigtotal">{shortOf(d, inn.team.name)} {total}</span>
            <span>{overs} OVERS | {extras} EXTRAS</span>
          </div>
        </div>
      )
    case 'stack':
      return (
        <div className="b-foot stack">
          <span className="b-stacklogo">{skin.stackLogo && logoOf(d) && <img src={logoOf(d)} alt="" />}</span>
          <span>OVERS <b>{overs}</b></span>
          <span className="b-total">TOTAL {total}</span>
        </div>
      )
    case 'icc11':
      return (
        <div className="b-foot icc11">
          <span className="b-fmt">{skin.formatCell === 'event' ? <><i>{up(eventNoYear(d))}</i><small>{d.host || year(d)}</small></> : formatText(d).replace(' ', '-').replace(' ', ' ')}</span>
          <span className="b-mid">EXTRAS {extras}<span>OVERS {overs}</span></span>
          <span className="b-total">TOTAL {total}</span>
        </div>
      )
    case 'pills':
      return (
        <div className="b-foot pills">
          {tag ? <span className="b-p tag">{tag}</span> : <span className="b-p"><small>EXTRAS</small> <b>{extras}</b></span>}
          {tag ? <span className="b-p mid">EXTRAS <b>{extras}</b><span>OVERS <b>{overs}</b></span></span> : <span className="b-p"><small>OVERS</small> <b>{overs}</b></span>}
          <span className="b-p b-total">{total}</span>
        </div>
      )
    case 'hash':
      return (
        <div className="b-foot hash">
          {tag && <span className="b-tag">{tag}</span>}
          <span className="b-mid">EXTRAS <b>{extras}</b><span>OVERS <b>{overs}</b></span></span>
          <span className="b-total">{total}</span>
        </div>
      )
    case 'cwc':
      return (
        <div className="b-foot cwc">
          <span className="b-tag">{tag}</span>
          <span className="b-mid"><b>{extras}</b> EXTRAS<span><b>{overs}</b> OVERS</span></span>
          <span className="b-total">{total}</span>
        </div>
      )
    case 'boxes': {
      const cells = { extras: [lab('EXTRAS'), extras], overs: [lab('OVERS'), overs], total: [lab('TOTAL'), total] }
      const order = skin.footOrder || ['extras', 'overs', 'total']
      return (
        <div className="b-foot boxes">
          {order.map((k, i) => (
            <span key={k} className={k === 'total' ? 'tot' : ''}>
              {!(skin.footLower && k === 'total') && <small>{cells[k][0]}</small>}
              <b>{cells[k][1]}</b>
              {i < order.length - 1 && null}
            </span>
          ))}
        </div>
      )
    }
    case 'rr':
      return (
        <div className="b-foot rr">
          <span className="b-p">RUN RATE <b>{rr}</b></span>
          <span className="b-p">OVERS <b>{overs}</b></span>
          <span className="b-p">EXTRAS <b>{extras}</b></span>
          <span className="b-p b-total">{total}</span>
        </div>
      )
    case 'rr18':
      return (
        <div className="b-foot rr18">
          <span>RUN RATE {rr}</span>
          <span className="b-total">{total}</span>
          <span>OVERS {overs}</span>
          <span>EXTRAS {extras}</span>
        </div>
      )
    default:
      return (
        <div className="b-foot plain">
          <span>{lab('EXTRAS')}{c} <b>{extras}</b></span>
          <span>{lab('OVERS')}{c} <b>{overs}</b></span>
          <span className="b-total"><small>{lab('TOTAL')}{c}</small> {total}</span>
        </div>
      )
  }
}

// ---------------------------------------------------------------- batting
// "c Kohli b Bumrah": the c / b / st / lbw / c & b words stay in lower case, the names in capitals
function How({ s }) {
  if (!s) return null
  const parts = String(s).split(/(\bc & b\b|\bc\b|\bb\b|\bst\b|\blbw\b|\brun out\b|\bnot out\b|\bhit wicket\b|\bretired hurt\b)/)
  return <span className="howtxt">{parts.map((x, i) => (i % 2 ? <span className="pre" key={i}>{x}</span> : <React.Fragment key={i}>{x}</React.Fragment>))}</span>
}
function BattingBoard({ d, inn, skin, xi }) {
  const batted = new Set(inn.batting.map((r) => r.batter))
  const dnb = ((xi && xi.players) || []).map((p) => p.name).filter((n) => !batted.has(n))
  const how = skin.how || 'split'
  return (
    <Frame d={d} skin={skin} active={inn.team.name} other={inn.bowling_team} left={inn.team.name} right={inn.bowling_team} kind="bat" innN={inn.n} foot={<Foot d={d} inn={inn} skin={skin} />}>
      <div className={`b-rows bat how-${how} runs-${skin.runs}`}>
        {inn.batting.map((r) => {
          const out = r.how && !/not out|retired not out|^$/i.test(r.how)
          const cb = out && /^c\s*&\s*b\b/i.test(r.how)
          const m = out && !cb ? r.how.match(/^(.*?)\s*\bb\s+(.+)$/) : null
          const fielder = cb ? '' : m ? m[1].trim() : out ? r.how : 'not out'
          const bowler = cb ? r.how : m ? `b ${m[2]}` : ''
          return (
            <div className={`b-row ${out ? '' : 'hot'}`} key={r.batter}>
              <span className="n"><PName name={r.batter} skin={skin} /></span>
              {how === 'split' && <span className="f"><How s={fielder} /></span>}
              {how === 'split' && <span className="w"><How s={bowler} /></span>}
              {how === 'one' && <span className="f"><How s={out ? r.how : 'not out'} /></span>}
              {skin.runs === 'paren' ? (
                <b className="num p">{r.runs ?? '–'} <small>({r.balls ?? ''})</small></b>
              ) : (
                <>
                  <b className="num">{r.runs ?? '–'}</b>
                  <i className="num b">{r.balls ?? ''}</i>
                </>
              )}
            </div>
          )
        })}
        {dnb.map((n) => (
          <div className="b-row dnb" key={n}>
            <span className="n"><PName name={n} skin={skin} /></span>
            {how === 'split' && <span className="f" />}
            {how === 'split' && <span className="w" />}
            {how === 'one' && <span className="f" />}
            {skin.runs === 'paren' ? <b className="num p" /> : <><b className="num" /><i className="num b" /></>}
          </div>
        ))}
        {skin.ft === 'stack' && (
          <div className="b-row extras">
            <span className="n" />
            <span className="lab">EXTRAS</span>
            <b className="num">{(inn.extras || {}).total ?? 0}</b>
          </div>
        )}
      </div>
    </Frame>
  )
}

// ---------------------------------------------------------------- bowling
function bowlCols(skin, d, inn) {
  const dots = d.format === 'T20' && inn.bowling.every((r) => r.dots !== null && r.dots !== undefined)
  const econ = (r) => (r.econ !== null && r.econ !== undefined ? Number(r.econ).toFixed(2) : '–')
  const ov = (r) => String(r.overs).replace(/\.0$/, '')
  const dl = skin.dots || 'DOT BALLS'
  switch (skin.cols) {
    case 'abbr': {
      const L = skin.abbrMixed ? ['Overs', 'Mdns', 'Runs', 'Wkts', 'Econ'] : ['OVERS', 'MDNS', 'RUNS', 'WKTS', 'ECON.']
      return [[L[0], ov], [dots ? (skin.abbrMixed ? 'Dots' : 'DOTS') : L[1], (r) => (dots ? r.dots : r.m ?? '–')], [L[2], (r) => r.runs], [L[3], (r) => r.w, true], [L[4], econ]]
    }
    case 'nbwd':
      return [['O', ov], ['M', (r) => r.m ?? '–'], ['R', (r) => r.runs], ['WK', (r) => r.w, true], ['NB', (r) => r.nb ?? ''], ['WD', (r) => r.wd ?? '']]
    case 'mini':
      return [['O', ov], ['M', (r) => r.m ?? '–'], ['R', (r) => r.runs], ['W', (r) => r.w, true]]
    case 'four':
      return [['Overs', ov], ['Mdns', (r) => r.m ?? '–'], ['Runs', (r) => r.runs], ['Wkts', (r) => r.w, true]]
    case 'figs':
      return [['', (r) => `${r.w}-${r.runs}`, true], ['', ov]]
    default:
      return [['OVERS', ov], [dots ? dl : 'MAIDENS', (r) => (dots ? r.dots : r.m ?? '–')], ['RUNS', (r) => r.runs], ['WICKETS', (r) => r.w, true], [skin.econ || 'ECONOMY', econ]]
  }
}

function Fow({ inn, skin }) {
  const f = (inn.fow || []).slice(0, 10)
  if (!f.length || skin.fowStyle === 'none' || skin.fowStyle === 'side') return null
  if (skin.fowStyle === 'list') {
    return (
      <div className="b-fowlist">
        <b>FALL OF WICKETS</b>
        <div>{f.map((x) => <span key={x.wkt}>{x.wkt}-{x.score}{skin.fowNames !== false && x.batter ? <i> {x.batter.split(' ').slice(-1)[0]}</i> : ''}</span>)}</div>
      </div>
    )
  }
  const [l1, l2] = skin.fowLabels || ['FALL OF WICKETS', 'SCORE']
  return (
    <div className="b-fow">
      <div className="h"><b>{l1}</b>{Array.from({ length: 10 }, (_, i) => <span key={i}>{i + 1}</span>)}</div>
      <div className="s"><b>{l2}</b>{Array.from({ length: 10 }, (_, i) => <span key={i}>{f[i] ? f[i].score : ''}</span>)}</div>
    </div>
  )
}

function BowlingBoard({ d, inn, skin }) {
  const cols = bowlCols(skin, d, inn)
  const pad = Math.max(0, (skin.cols === 'figs' ? 0 : 6) - inn.bowling.length)
  return (
    <Frame d={d} skin={skin} active={inn.bowling_team} other={inn.team.name} left={inn.team.name} right={inn.bowling_team} kind="bowl" innN={inn.n} foot={<Foot d={d} inn={inn} skin={skin} />}>
      <div className={`b-rows bowl c-${skin.cols}`} style={{ '--ncols': cols.length }}>
        {skin.cols !== 'figs' && (
          <div className="b-row th">
            <span className="n">{skin.cols === 'figs' ? 'BOWLING FIGURES' : ''}</span>
            {cols.map(([l], i) => <span key={i}>{l}</span>)}
          </div>
        )}
        {skin.cols === 'figs' && <div className="b-row th figs"><span className="n">BOWLING FIGURES</span></div>}
        {inn.bowling.map((r) => (
          <div className="b-row" key={r.bowler}>
            <span className="n"><PName name={r.bowler} skin={skin} /></span>
            {cols.map(([, f, strong], i) => (strong ? <b key={i}>{f(r)}</b> : <span key={i}>{f(r)}</span>))}
          </div>
        ))}
        {Array.from({ length: pad }, (_, i) => (
          <div className="b-row blank" key={`p${i}`}><span className="n" />{cols.map((_, j) => <span key={j} />)}</div>
        ))}
      </div>
      <Fow inn={inn} skin={skin} />
    </Frame>
  )
}

// ---------------------------------------------------------------- the innings boards
export function BroadcastBoards({ d }) {
  const inns = d.innings.filter((i) => !i.super_over && i.batting && i.batting.length)
  const [sel, setSel] = React.useState(0)
  React.useEffect(() => setSel(0), [d.match_id])
  if (!inns.length) return null
  const skin = skinFor(d.edition)
  const inn = inns[Math.min(sel, inns.length - 1)]
  const xi = (d.lineups || []).find((t) => t.team === inn.team.name)
  const cls = `bcast f-${skin.font} n-${skin.names} h-${skin.hdr.type} ft-${skin.ft} ${skin.rules ? 'rules' : ''} ${skin.ornament ? `o-${skin.ornament}` : ''}`
  return (
    <section className="tvwrap" aria-label="Broadcast scoreboards">
      {inns.length > 1 && (
        <div className="mc-seg tv-seg" role="tablist" aria-label="Innings">
          {inns.map((i, ix) => (
            <button key={i.n} role="tab" aria-selected={ix === sel} className={ix === sel ? 'on' : ''} onClick={() => setSel(ix)}>
              {ORD[i.n] || `${i.n}TH`} innings <b>{i.team.name} {i.runs}{i.wickets !== null && i.wickets < 10 ? `/${i.wickets}` : ''}</b>
            </button>
          ))}
        </div>
      )}
      <div className="tvpair">
        <div className={cls} style={skinStyle(skin)}>
          <BattingBoard d={d} inn={inn} skin={skin} xi={xi} />
        </div>
        {inn.bowling && inn.bowling.length > 0 && (
          <div className={cls} style={skinStyle(skin)}>
            <BowlingBoard d={d} inn={inn} skin={skin} />
          </div>
        )}
      </div>
      <div className="b-result">{d.result}</div>
    </section>
  )
}

// ---------------------------------------------------------------- the line-ups
const ROLE = { batter: null, keeper: 'KEEPER', 'all-rounder': 'ALL-ROUNDER', bowler: 'BOWLER' }

function RoleIcon({ p }) {
  if (p.keeper || p.role === 'keeper') return <Gloves />
  if (p.role === 'all-rounder') return <span className="b-icopair"><Bat /><Ball /></span>
  if (p.role === 'bowler') return <Ball />
  return <Bat />
}

function Tile({ p, skin, kit }) {
  const cap = (skin.xi && skin.xi.cap) || 'role'
  const kind = p.bowl_kind && (p.role === 'bowler' || p.role === 'all-rounder') ? p.bowl_kind.toUpperCase() : null
  const label = skin.label || 'BATSMAN'
  // broadcasts write an all-rounder as "BAT | SPIN" and a bowler by his type when it is known
  let role = null
  if (p.role) {
    if (p.role === 'batter') role = label
    else if (p.role === 'all-rounder') role = kind ? 'BAT' : 'ALL-ROUNDER'
    else if (p.role === 'bowler') role = kind ? null : 'BOWLER'
    else role = ROLE[p.role]
  }
  return (
    <div className="b-tile">
      <div className="b-photo" style={kit && { '--kit': kit[0], '--trim': kit[1] }}>
        <Silhouette />
        {p.captain && <span className="b-badge c" title="Captain">C</span>}
        {p.keeper && <span className="b-badge wk" title="Wicketkeeper">WK</span>}
      </div>
      <div className="b-name">{p.name}</div>
      {cap === 'role' && (
        <div className="b-rolebar">
          {p.role ? (
            <>
              {role && <span>{role}</span>}
              {kind && <span className="kind">{kind}</span>}
            </>
          ) : (
            <span className="fig">{p.bat && p.bat !== 'did not bat' ? p.bat : p.bowl || ' '}</span>
          )}
        </div>
      )}
      {cap === 'icon' && <div className="b-roleicon"><RoleIcon p={p} /></div>}
    </div>
  )
}

const andList = (names) => {
  const s = names.map((n) => up(n.split(' ').slice(-1)[0]))
  return s.length > 1 ? `${s.slice(0, -1).join(', ')} AND ${s[s.length - 1]}` : s.join('')
}

function XiFoot({ d, t, skin }) {
  const f = skin.xi && skin.xi.foot
  if (f === 'bench' && t.bench && t.bench.length)
    return <div className="b-xifoot bench"><small>SQUAD MEMBERS NOT PLAYING TODAY</small><b>{andList(t.bench)}</b></div>
  if (f === 'event') return <div className="b-xifoot">{up(eventName(d))}{d.stage && !stageInfo(d.stage).ko ? '' : ` · ${stageLong(d)}`}</div>
  if (f === 'logo') return <div className="b-xifoot logo">{logoOf(d) && <img src={logoOf(d)} alt="" />}<span>{up(eventName(d))}</span></div>
  if (f === null) return null
  return <div className="b-xifoot">{d.toss ? up(d.toss) : `${up(t.team)} PLAYING XI`}</div>
}

function Tiles({ players, skin, team }) {
  const kit = teamKit(team)
  const rows = (skin.xi && skin.xi.rows) || [6, 5]
  if (rows === 'order') {
    const g = [['TOP ORDER', players.slice(0, 3)], ['MIDDLE ORDER', players.slice(3, 7)], ['LOWER ORDER', players.slice(7)]]
    const Group = ({ label, ps }) => (
      <div className="b-group">
        <div className="b-tilerow">{ps.map((p) => <Tile key={p.name} p={p} skin={skin} kit={kit} />)}</div>
        <div className="b-grouplabel">{label}</div>
      </div>
    )
    return (
      <div className="b-tiles order">
        <div className="b-orderrow"><Group label={g[0][0]} ps={g[0][1]} /><Group label={g[1][0]} ps={g[1][1]} /></div>
        {g[2][1].length > 0 && <div className="b-orderrow"><Group label={g[2][0]} ps={g[2][1]} /></div>}
      </div>
    )
  }
  const out = []
  let i = 0
  for (const n of rows) {
    if (i >= players.length) break
    out.push(players.slice(i, i + n))
    i += n
  }
  if (i < players.length) out.push(players.slice(i))
  const per = Math.max(...rows)
  return (
    <div className={`b-tiles per-${per}`} style={{ '--per': per }}>
      {out.map((r, ix) => <div className="b-tilerow" key={ix}>{r.map((p) => <Tile key={p.name} p={p} skin={skin} kit={kit} />)}</div>)}
    </div>
  )
}

export function BroadcastXI({ d }) {
  const L = (d.lineups || []).filter((t) => t.players.length)
  if (!L.length) return null
  const skin = skinFor(d.edition)
  const xh = (skin.xi && skin.xi.hdr) || skin.hdr
  return (
    <section className="mc-section">
      <h3 className="mc-h">Playing XI</h3>
      <div className="tvpair">
        {L.map((t, ix) => {
          const other = (L[1 - ix] || {}).team || (d.teams.find((x) => x.name !== t.team) || {}).name || ''
          return (
            <div className={`bcast xi f-${skin.font} h-${xh.type} cap-${(skin.xi && skin.xi.cap) || 'role'}`} style={skinStyle(skin)} key={t.team}>
              <Frame d={d} skin={skin} active={t.team} other={other} left={t.team} right={other} kind="xi" foot={<XiFoot d={d} t={t} skin={skin} />}>
                <Tiles players={t.players} skin={skin} team={t.team} />
                {t.players.length > 11 && <div className="b-note">{t.players.length} players recorded (incl. a substitute)</div>}
              </Frame>
            </div>
          )
        })}
      </div>
    </section>
  )
}
