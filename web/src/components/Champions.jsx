import React, { useMemo } from 'react'
import { Trophy, Crown, MapPin } from 'lucide-react'
import Flag from './Flag.jsx'

// one block per trophy; editions come from /api/meta (winner / runner-up are derived from each final's result)
const GROUPS = [
  { key: 'odi', title: "ICC Men's Cricket World Cup", sub: 'ODI', trophy: '/trophies/odi.jpg', pick: (c, e) => c.code === 'wc' && e.format === 'ODI' },
  { key: 't20', title: "ICC Men's T20 World Cup", sub: 'T20', trophy: '/trophies/t20.jpg', pick: (c, e) => c.code === 'wc' && e.format === 'T20' },
  { key: 'ct', title: 'ICC Champions Trophy', sub: 'ODI', trophy: '/trophies/ct.png', pick: (c) => c.code === 'ct' },
  { key: 'wtc', title: 'ICC World Test Championship', sub: 'Test', trophy: '/trophies/wtc.png', pick: (c) => c.code === 'wtc' },
  { key: 'asia', title: 'Asia Cup', sub: 'ODI & T20', trophy: '/trophies/asia.jpg', pick: (c) => c.code === 'asia' },
]

const teamsOf = (name) => (name || '').replace(/\s*\(joint\)\s*/i, '').split(/\s*&\s*/).filter(Boolean)
const decided = (e) => !!e.winner && !e.upcoming && !/in progress/i.test(e.name || '')

function Team({ name, h = 18 }) {
  const list = teamsOf(name)
  if (!list.length) return <span className="ch-tbd">{name || '–'}</span>
  return (
    <span className="ch-team">
      {list.map((t) => (
        <span key={t} className="ch-t"><Flag team={t} h={h} />{t}</span>
      ))}
      {/joint/i.test(name || '') && <small>joint</small>}
    </span>
  )
}

export default function Champions({ meta }) {
  const groups = useMemo(
    () =>
      GROUPS.map((g) => {
        const eds = meta.competitions
          .flatMap((c) => c.editions.map((e) => ({ c, e })))
          .filter(({ c, e }) => g.pick(c, e))
          .map(({ e }) => e)
          .sort((a, b) => b.year - a.year)
        const done = eds.filter(decided)
        const tally = {}
        done.forEach((e) => teamsOf(e.winner).forEach((t) => (tally[t] = (tally[t] || 0) + 1)))
        return { ...g, eds, current: done[0] || null, tally: Object.entries(tally).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])) }
      }),
    [meta],
  )

  return (
    <div className="champs">
      <header className="ch-hero">
        <h1><Trophy size={30} /> Champions</h1>
        <p>The reigning champion of every trophy, and the winner of every edition played.</p>
      </header>

      <section className="ch-current" aria-label="Current champions">
        {groups.map((g) =>
          g.current ? (
            <article className="ch-card" key={g.key} style={{ '--ch-accent': g.current.theme?.primary }}>
              <div className="ch-trophy"><img src={g.trophy} alt={`${g.title} trophy`} loading="lazy" /></div>
              <div className="ch-info">
                <span className="ch-kicker">{g.title}</span>
                <div className="ch-label"><Crown size={14} /> Current champion · {g.current.year}</div>
                <div className="ch-big"><Team name={g.current.winner} h={26} /></div>
                <div className="ch-meta">
                  <span>Runner-up: <b><Team name={g.current.runner_up} h={14} /></b></span>
                  <span><MapPin size={13} /> {g.current.host || '–'}</span>
                </div>
                <div className="ch-edlogo"><img src={g.current.logo} alt="" loading="lazy" /><span>{g.current.name}</span></div>
              </div>
            </article>
          ) : null,
        )}
      </section>

      {groups.map((g) => (
        <section className="ch-list" key={g.key} style={g.current?.banner ? { '--page-bg': `url(${g.current.banner})` } : undefined}>
          <div className="ch-listhead">
            <img src={g.trophy} alt="" loading="lazy" />
            <div>
              <h2>{g.title}</h2>
              <span>{g.sub} · all champions, {g.eds.filter(decided).length} editions decided</span>
            </div>
          </div>
          {g.tally.length > 0 && (
            <div className="ch-tally">
              {g.tally.map(([t, n]) => (
                <span key={t} className="ch-chip"><Flag team={t} h={14} />{t} <b>{n}</b></span>
              ))}
            </div>
          )}
          <div className="ch-tablewrap">
            <table className="ch-table">
              <thead>
                <tr><th>Year</th><th>Edition</th><th>Champion</th><th>Runner-up</th><th>Host</th><th>Player of the tournament</th></tr>
              </thead>
              <tbody>
                {g.eds.map((e) => (
                  <tr key={e.id} className={decided(e) ? '' : 'pending'}>
                    <td className="y">{e.label || e.year}</td>
                    <td><span className="ch-ed"><img src={e.logo} alt="" loading="lazy" />{e.name}</span></td>
                    <td>{decided(e) ? <Team name={e.winner} /> : <span className="ch-tbd">{e.upcoming ? 'Upcoming' : 'In progress'}</span>}</td>
                    <td>{decided(e) ? <Team name={e.runner_up} /> : '–'}</td>
                    <td>{e.host || '–'}</td>
                    <td>{e.player_of_tournament || '–'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  )
}
