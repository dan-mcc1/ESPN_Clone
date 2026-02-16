// sports.js
const sports = [
  {
    sport: 'basketball',
    league: 'nba',
    label: 'NBA',
    features: {
      periods: 4,
      hasFouls: true,
      hasTimeouts: true,
      lineScoreLabel: 'Quarter Scores',
      possession: true,
    }
  },
  {
    sport: 'basketball',
    league: 'wnba',
    label: 'WNBA',
    features: {
      periods: 4,
      hasFouls: true,
      hasTimeouts: true,
      lineScoreLabel: 'Quarter Scores',
      possession: true,
    }
  },
  {
    sport: 'basketball',
    league: 'mens-college-basketball',
    label: "Men's College Basketball",
    features: {
      periods: 2,
      hasFouls: true,
      hasTimeouts: true,
      lineScoreLabel: 'Half Scores',
      possession: true,
    }
  },
  {
    sport: 'basketball',
    league: 'womens-college-basketball',
    label: "Women's College Basketball",
    features: {
      periods: 2,
      hasFouls: true,
      hasTimeouts: true,
      lineScoreLabel: 'Half Scores',
      possession: true,
    }
  },
  {
    sport: 'football',
    league: 'nfl',
    label: 'NFL',
    features: {
      periods: 4,
      hasFouls: false,
      hasTimeouts: true,
      lineScoreLabel: 'Quarter Scores',
      possession: true,
    }
  },
  {
    sport: 'football',
    league: 'college-football',
    label: 'College Football',
    features: {
      periods: 4,
      hasFouls: false,
      hasTimeouts: true,
      lineScoreLabel: 'Quarter Scores',
      possession: true,
    }
  },
  {
    sport: 'baseball',
    league: 'mlb',
    label: 'MLB',
    features: {
      periods: 9, // innings
      hasFouls: false,
      hasTimeouts: false,
      lineScoreLabel: 'Inning Scores',
      possession: false,
    }
  },
  {
    sport: 'baseball',
    league: 'college-baseball',
    label: 'College Baseball',
    features: {
      periods: 9,
      hasFouls: false,
      hasTimeouts: false,
      lineScoreLabel: 'Inning Scores',
      possession: false,
    }
  },
  {
    sport: 'hockey',
    league: 'nhl',
    label: 'NHL',
    features: {
      periods: 3,
      hasFouls: false,
      hasTimeouts: false,
      lineScoreLabel: 'Period Scores',
      possession: false,
    }
  },
  {
    sport: 'soccer',
    league: 'usa.1',
    label: 'MLS',
    features: {
      periods: 2,
      hasFouls: false,
      hasTimeouts: false,
      lineScoreLabel: 'Half Scores',
      possession: false,
    }
  },
  {
    sport: 'soccer',
    league: 'eng.1',
    label: 'EPL',
    features: {
      periods: 2,
      hasFouls: false,
      hasTimeouts: false,
      lineScoreLabel: 'Half Scores',
      possession: false,
    }
  },
]

export default sports
