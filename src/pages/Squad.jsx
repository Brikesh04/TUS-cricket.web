import React, { useState, useEffect } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import Helmet from '../components/Helmet'
import SeasonHero from '../components/SeasonHero'
import { supabase } from '../supabaseClient'
import { resolveSeason } from '../../shared/season.js'

export const Squad = () => {
  const [players, setPlayers] = useState([])
  const [showAll, setShowAll] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  // Same rule the scraper files figures under (shared/season.js), so the page asks
  // for a season that has rows. A local copy of this rule had drifted and would
  // have shown every player as 0 from 1 January 2027.
  const [season, setSeason] = useState(resolveSeason)
  const [availableSeasons, setAvailableSeasons] = useState([])
  const [lastUpdated, setLastUpdated] = useState(null)
  const [roleFilter, setRoleFilter] = useState('All')
  const [sortBy, setSortBy] = useState('points')
  const [sortOrder, setSortOrder] = useState('desc')
  const [error, setError] = useState(null)
  const [reloadCounter, setReloadCounter] = useState(0)
  const getPlayerStatsForFormat = (playerStatsList, format) => {
    const formatStats = playerStatsList.filter(stat => stat.format === format)
    if (formatStats.length === 0) return {}
    return formatStats.reduce((max, current) => {
      const currentRuns = current.runs || 0
      const maxRuns = max.runs || 0
      if (currentRuns > maxRuns) return current
      if (currentRuns < maxRuns) return max
      const currentMatches = current.matches || 0
      const maxMatches = max.matches || 0
      return currentMatches > maxMatches ? current : max
    }, formatStats[0])
  }

  // Offer exactly the seasons that have figures. Before the new season's first
  // rows land, fall back to the latest season that has some rather than zeros.
  useEffect(() => {
    if (!supabase) return
    let cancelled = false
    supabase.from('player_stats').select('season').then(({ data, error }) => {
      if (cancelled || error || !data?.length) return
      const seasons = [...new Set(data.map(row => String(row.season)))].sort((a, b) => b - a)
      setAvailableSeasons(seasons)
      setSeason(current => (seasons.includes(current) ? current : seasons[0]))
    })
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    const fetchSquadData = async () => {
      setIsLoading(true)
      setError(null)
      if (!supabase) {
        setIsLoading(false)
        return
      }

      try {
        const [squadRes, statsRes, mappingsRes] = await Promise.all([
          supabase.from('squad').select('*').eq('is_active', true),
          supabase.from('player_stats').select('*').eq('season', parseInt(season)),
          supabase.from('mappings').select('*')
        ])

        if (squadRes.error) throw squadRes.error
        if (statsRes.error) throw statsRes.error
        if (mappingsRes.error) throw mappingsRes.error

        if (squadRes.data) {
          const processedPlayers = squadRes.data.map(player => {
            const cleanPlayerName = player.name.trim().toLowerCase()
            const mappedNames = (mappingsRes.data || [])
              .filter(m => m.target_name.trim().toLowerCase() === cleanPlayerName)
              .map(m => m.source_name.trim().toLowerCase())

            const playerStatsList = statsRes.data?.filter(stat => {
              const cleanStatName = stat.player_name.trim().toLowerCase()
              return cleanStatName === cleanPlayerName || mappedNames.includes(cleanStatName)
            }) || []

            const t20Stats = getPlayerStatsForFormat(playerStatsList, 'T20')
            const fiftyStats = getPlayerStatsForFormat(playerStatsList, 'Fifty')

            const t20Runs = t20Stats.runs || 0
            const fiftyRuns = fiftyStats.runs || 0
            const totalRuns = t20Runs + fiftyRuns

            const t20Overs = t20Stats.overs || 0
            const fiftyOvers = fiftyStats.overs || 0
            const totalOvers = t20Overs + fiftyOvers

            const t20Matches = t20Stats.matches || 0
            const fiftyMatches = fiftyStats.matches || 0
            const totalMatches = t20Matches + fiftyMatches

            const weightedSR = totalRuns > 0
              ? ((t20Stats.strike_rate || 0) * t20Runs + (fiftyStats.strike_rate || 0) * fiftyRuns) / totalRuns
              : 0

            const weightedEcon = totalOvers > 0
              ? ((t20Stats.economy || 0) * t20Overs + (fiftyStats.economy || 0) * fiftyOvers) / totalOvers
              : 0

            const weightedAvg = totalMatches > 0
              ? ((t20Stats.batting_avg || 0) * t20Matches + (fiftyStats.batting_avg || 0) * fiftyMatches) / totalMatches
              : 0

            return {
              ...player,
              total_runs: totalRuns,
              total_wickets: (t20Stats.wickets || 0) + (fiftyStats.wickets || 0),
              total_catches: (t20Stats.catches || 0) + (fiftyStats.catches || 0),
              total_matches: totalMatches,
              // Detailed stats support
              strike_rate: weightedSR,
              economy: weightedEcon,
              overs: totalOvers,
              batting_avg: weightedAvg,
              runs_conceded: (t20Stats.runs_conceded || 0) + (fiftyStats.runs_conceded || 0)
            }
          })

          // Sort by points descending
          processedPlayers.sort((a, b) => calculatePoints(b) - calculatePoints(a))
          setPlayers(processedPlayers)
        }

        // Determine latest update timestamp across player stats
        if (statsRes.data && statsRes.data.length > 0) {
          const dates = statsRes.data
            .map(stat => stat.updated_at ? new Date(stat.updated_at).getTime() : 0)
            .filter(time => time > 0)
          if (dates.length > 0) {
            setLastUpdated(new Date(Math.max(...dates)))
          } else {
            setLastUpdated(null)
          }
        } else {
          setLastUpdated(null)
        }
      } catch (err) {
        console.error('Error fetching squad data:', err)
        setError(err.message || 'Failed to load squad data. Please try again.')
      }
      setIsLoading(false)
    }

    fetchSquadData()
  }, [season, reloadCounter])

  const calculatePoints = (player) =>
    (player.total_runs || 0) + (player.total_wickets || 0) * 20 + (player.total_catches || 0) * 5

  const getRole = (player) =>
    (player.total_wickets || 0) > (player.total_runs || 0) / 20 ? 'Bowler' : 'Batter'

  const battingAvg = (p) => p.batting_avg || (p.total_matches > 0 ? (p.total_runs || 0) / p.total_matches : 0)
  const fixed = (digits) => (n) => (n > 0 ? n.toFixed(digits) : '–')
  // Runs conceded per wicket. No wickets means no average (not 0), so null.
  const bowlingAvg = (p) => (p.total_wickets > 0 ? (p.runs_conceded || 0) / p.total_wickets : null)

  // Columns per view: [label, sort key, value getter, optional formatter]
  const COLUMNS = {
    All: [
      ['R', 'runs', p => p.total_runs || 0],
      ['W', 'wickets', p => p.total_wickets || 0],
      ['C', 'catches', p => p.total_catches || 0],
      ['Pts', 'points', calculatePoints],
    ],
    Batsman: [
      ['Mat', 'matches', p => p.total_matches || 0],
      ['Runs', 'runs', p => p.total_runs || 0],
      ['Avg', 'batting_avg', battingAvg, fixed(1)],
      ['SR', 'sr', p => p.strike_rate || 0, fixed(1)],
    ],
    Bowler: [
      ['Mat', 'matches', p => p.total_matches || 0],
      ['Overs', 'overs', p => p.overs || 0, fixed(1)],
      ['Wkts', 'wickets', p => p.total_wickets || 0],
      ['Econ', 'econ', p => p.economy || 0, fixed(2)],
      ['Avg', 'bowling_avg', bowlingAvg, (n) => (n === null ? '–' : n.toFixed(1))],
    ],
  }
  const FILTERS = [['All', 'All', 'points'], ['Batsman', 'Batters', 'runs'], ['Bowler', 'Bowlers', 'wickets']]

  const columns = COLUMNS[roleFilter]
  const getSortValue = (player) => columns.find(([, key]) => key === sortBy)?.[2](player)

  const handleSort = (field) => {
    setSortBy(field)
    // Name, economy and bowling average read best lowest-first; everything else highest-first.
    setSortOrder(['name', 'econ', 'bowling_avg'].includes(field) ? 'asc' : 'desc')
  }

  const filteredPlayers = players.filter(player => {
    if (roleFilter === 'Batsman') return player.total_runs > 0 || player.total_matches > 0
    if (roleFilter === 'Bowler') return player.total_wickets > 0 || player.overs > 0
    return true
  })

  const sortedPlayers = [...filteredPlayers].sort((a, b) => {
    if (sortBy === 'name') {
      return sortOrder === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    }
    const valA = getSortValue(a) ?? null, valB = getSortValue(b) ?? null
    // Players without a value (e.g. no bowling average) go last either way.
    if (valA === null || valB === null) return (valA === null) - (valB === null) || a.name.localeCompare(b.name)
    const diff = sortOrder === 'desc' ? valB - valA : valA - valB
    return diff || a.name.localeCompare(b.name)
  })

  const sum = (key) => players.reduce((total, p) => total + (p[key] || 0), 0)
  const seasonTotals = isLoading || error ? null : {
    // Players who played this season, not the whole active squad.
    players: players.filter((p) => (p.total_matches || 0) > 0).length,
    runs: sum('total_runs'),
    wickets: sum('total_wickets'),
    catches: sum('total_catches'),
  }

  const leaderBy = (key) => players.reduce((best, p) => ((p[key] || 0) > (best?.[key] || 0) ? p : best), null)
  const LEADERS = [
    ['Most runs', 'total_runs', 'navy'],
    ['Most wickets', 'total_wickets', 'soft'],
    ['Most catches', 'total_catches', 'soft'],
  ].map(([label, key, tone]) => ({ label, tone, player: leaderBy(key), value: leaderBy(key)?.[key] || 0 }))

  const visiblePlayers = showAll ? sortedPlayers : sortedPlayers.slice(0, 8)
  const hasMorePlayers = sortedPlayers.length > 8

  return (
    <div className="page-squad">
      <Helmet>
        <title>The Squad | TuS Cricket Pfarrkirchen</title>
        <meta name="description" content="Meet the TuS Cricket Pfarrkirchen squad — players, leaders, and the community that makes us stronger." />
        <link rel="canonical" href="https://tus-cricket-pfarrkirchen.de/squad" />
      </Helmet>

      <SeasonHero season={season} totals={seasonTotals} />

      <main className="sq">
        {error ? (
          <div className="sq-note">
            <strong>We couldn&rsquo;t load the squad.</strong>
            <p>{error}</p>
            <button onClick={() => setReloadCounter(prev => prev + 1)} className="hm-btn hm-btn--dark">Try again</button>
          </div>
        ) : isLoading ? (
          <p className="sq-note">Loading squad…</p>
        ) : players.length === 0 ? (
          <p className="sq-note">The squad will appear here once players are added.</p>
        ) : (
          <>
            <section className="sq-leaders" aria-label="Season leaders">
              {LEADERS.filter(l => l.player).map(({ label, tone, player, value }) => (
                <div key={label} className={`sq-leader sq-leader--${tone}`}>
                  <span className="sq-leader__tag">{label}</span>
                  <span className="sq-leader__num">{value}</span>
                  <span className="sq-leader__name">{player.name}</span>
                </div>
              ))}
            </section>

            <section className="sq-board">
              <div className="sq-board__head">
                <h2 className="hm-h2">Leaderboard</h2>
                <div className="sq-board__controls">
                  <div className="sq-tabs" role="tablist">
                    {FILTERS.map(([role, label, sortKey]) => (
                      <button
                        key={role}
                        role="tab"
                        aria-selected={roleFilter === role}
                        className={roleFilter === role ? 'is-active' : ''}
                        onClick={() => { setRoleFilter(role); setShowAll(false); setSortBy(sortKey); setSortOrder('desc') }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <select aria-label="Season" value={season} onChange={(e) => setSeason(e.target.value)} className="sq-season">
                    {(availableSeasons.length ? availableSeasons : [season]).map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="sq-table" role="table" data-cols={columns.length} style={{ '--cols': columns.length }}>
                <div className="sq-row sq-row--head" role="row">
                  <span role="columnheader">#</span>
                  <button role="columnheader" className={sortBy === 'name' ? 'is-active' : ''} onClick={() => handleSort('name')}>Player</button>
                  {columns.map(([label, key]) => (
                    <button key={key} role="columnheader" className={sortBy === key ? 'is-active' : ''} onClick={() => handleSort(key)}>{label}</button>
                  ))}
                </div>

                {visiblePlayers.map((player, index) => (
                  <div key={player.id} role="row" className={`sq-row${index === 0 ? ' sq-row--top' : ''}`}>
                    <span className="sq-pos">{String(index + 1).padStart(2, '0')}</span>
                    <span className="sq-player">
                      <strong>{player.name}</strong>
                      <small>{getRole(player)}</small>
                    </span>
                    {columns.map(([label, key, get, format]) => (
                      <span key={key} className={key === 'points' ? 'sq-pts' : ''}>
                        {format ? format(get(player)) : get(player)}
                      </span>
                    ))}
                  </div>
                ))}
              </div>

              <div className="sq-board__foot">
                {hasMorePlayers && (
                  <button className="sq-more" onClick={() => setShowAll(!showAll)}>
                    {showAll ? 'Show less' : `Show all ${sortedPlayers.length} players`}
                    {showAll ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                )}
                <p>
                  {roleFilter === 'All' && 'Points = runs + 20 per wicket + 5 per catch. '}
                  {lastUpdated && `Updated ${lastUpdated.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })} from CricClubs.`}
                </p>
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  )
}

export default Squad
