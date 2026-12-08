// carlton-magnetboard: APP (generated from app.src.jsx by `npm run build` — do not edit)
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// ---- Season context: one season renders at a time (App is re-keyed on switch) ----
let S_YEAR = 2026,
  S_PLAYERS,
  S_FIXTURE,
  S_RESULTS,
  S_STATS,
  S_SEEDS,
  S_SEED_KEY,
  S_LIST;
const applySeason = y => {
  const sz = SEASONS[y] || SEASONS[2026];
  S_YEAR = sz.year;
  S_PLAYERS = sz.players;
  S_FIXTURE = sz.fixture;
  S_RESULTS = sz.results;
  S_STATS = sz.stats;
  S_SEEDS = sz.seeds;
  S_SEED_KEY = sz.seedKey;
  S_LIST = sz.listChanges;
};
applySeason(2026);
const numLabel = pl => pl.number === null || pl.number === undefined ? '–' : pl.number;
// 'Lewis Young' -> 'L. Young' (the list has several shared surnames: Young, Camporeale, Hollands)
const shortName = name => {
  const pts = name.split(' ');
  return pts.length > 1 ? `${pts[0][0]}. ${pts.slice(1).join(' ')}` : name;
};
const normName = s => s.toLowerCase().replace(/[^a-z]/g, '');
const isTyping = el => el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT');
const {
  useState,
  useRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo
} = React;

// Motion tokens, after Emil Kowalski's design-engineering rules (the HTML's CSS has the same
// curves): ease-out for anything entering, leaving or answering a press; never ease-in; plain
// `ease` only for colour changes; UI motion under 300ms (sheets up to 450ms); transform and
// opacity only; transitions rather than keyframes wherever a tap can interrupt.
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
const EASE_DRAWER = 'cubic-bezier(0.32, 0.72, 0, 1)';
const REDUCED_MOTION = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
// Buttons that change colour: name the properties (never `all`) and keep the press squeeze
const BTN_T = `background-color 150ms ease, color 150ms ease, border-color 150ms ease, box-shadow 150ms ease, transform 160ms ${EASE_OUT}`;

// Age today (a player with no known birthdate, dob: null, shows "age tbc")
const calculateAge = dob => {
  if (!dob) return null;
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  if (today.getMonth() < birth.getMonth() || today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate()) age--;
  return age;
};
const ageLabel = (dob, unit = 'y') => {
  const a = calculateAge(dob);
  return a === null ? 'age tbc' : `${a}${unit}`;
};

// Carlton color palette
const CARLTON_NAVY = '#0d1c36';
const CARLTON_NAVY_LIGHT = '#162850';
const CARLTON_NAVY_DARK = '#060d1a';
const posColors = {
  DEF: {
    bg: '#0f766e',
    light: '#14b8a6',
    glow: 'rgba(20,184,166,0.4)'
  },
  MID: {
    bg: '#1d4ed8',
    light: '#3b82f6',
    glow: 'rgba(59,130,246,0.4)'
  },
  RUCK: {
    bg: '#7c3aed',
    light: '#a78bfa',
    glow: 'rgba(167,139,250,0.4)'
  },
  FWD: {
    bg: '#dc2626',
    light: '#f87171',
    glow: 'rgba(248,113,113,0.4)'
  }
};
const scoreColors = {
  0: {
    bg: 'rgba(239,68,68,0.2)',
    text: '#f87171',
    border: 'rgba(239,68,68,0.4)'
  },
  1: {
    bg: 'rgba(251,191,36,0.1)',
    text: '#fbbf24',
    border: 'rgba(251,191,36,0.3)'
  },
  2: {
    bg: 'rgba(251,191,36,0.2)',
    text: '#fbbf24',
    border: 'rgba(251,191,36,0.4)'
  },
  3: {
    bg: 'rgba(34,197,94,0.2)',
    text: '#22c55e',
    border: 'rgba(34,197,94,0.4)'
  },
  4: {
    bg: 'rgba(59,130,246,0.25)',
    text: '#60a5fa',
    border: 'rgba(59,130,246,0.5)'
  }
};

// Real club logos (Squiggle-hosted), falling back to two-tone circle offline
const ClubLogo = ({
  team,
  size = 24
}) => {
  const [err, setErr] = useState(false);
  const club = AFL_CLUBS[team];
  if (!club) return null;
  const file = CLUB_LOGO_FILES[team];
  if (err || !file) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: size,
        height: size,
        borderRadius: '50%',
        background: `linear-gradient(135deg, ${club.primary} 0%, ${club.primary} 50%, ${club.secondary} 50%, ${club.secondary} 100%)`,
        border: '2px solid rgba(255,255,255,0.2)',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.32,
        fontWeight: '800',
        color: '#fff',
        textShadow: '0 1px 2px rgba(0,0,0,0.5)',
        boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
      }
    }, club.abbr.charAt(0));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.45))'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: `https://squiggle.com.au/wp-content/themes/squiggle/assets/images/${file}.png`,
    alt: team,
    onError: () => setErr(true),
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'contain'
    }
  }));
};
const PHOTO_EXTS = ['png', 'jpg', 'webp'];
// Local copies (players/, from get_photos.py) are for opening the page from disk. Online, the
// AFL CDN goes first: on the phone the local tries were three 404s per face before every photo.
const LOCAL_PHOTOS_FIRST = location.protocol === 'file:';
const deadPhotoSrc = new Set(); // sources that failed once this visit; never retried

// Photos are filed under 2026 numbers. Look them up by player, not by the number they wear now:
// Carroll (8 in 2027) keeps his own face, and a recruit in a hand-me-down number uses RECRUIT_PHOTOS.
const photoNumber = player => (CARLTON_PLAYERS.find(p => p.id === player.id) || {}).number;

// Blow the picture up so the crop square fills the circle (a share of the circle's own size throughout)
const CLUB_PHOTO_SHAPE = 1064 / 600;
const cropStyle = ({
  cx,
  top,
  size
}) => ({
  position: 'absolute',
  maxWidth: 'none',
  height: `${100 / size}%`,
  width: `${100 * CLUB_PHOTO_SHAPE / size}%`,
  top: `${-100 * top / size}%`,
  left: `${50 - 100 * cx * CLUB_PHOTO_SHAPE / size}%`
});
const PlayerPhoto = ({
  player,
  size = 36
}) => {
  const [, bump] = useState(0);
  const [ready, setReady] = useState(null); // { src, fade }: which source has loaded, and whether to fade
  const photoNo = photoNumber(player);
  const local = photoNo == null ? [] : PHOTO_EXTS.map(ext => `players/${photoNo}.${ext}`);
  const cdn = PLAYER_PHOTOS[photoNo] ? [PLAYER_PHOTOS[photoNo]] : [];
  const crop = photoNo == null ? RECRUIT_PHOTOS[player.id] : null;
  const club = crop ? [crop.src] : [];
  const src = (LOCAL_PHOTOS_FIRST ? [...local, ...cdn, ...club] : [...cdn, ...local, ...club]).find(s => !deadPhotoSrc.has(s));
  if (!src) {
    return /*#__PURE__*/React.createElement("div", {
      "data-photo": "",
      style: {
        width: size,
        height: size,
        borderRadius: '50%',
        boxSizing: 'border-box',
        background: `linear-gradient(145deg, ${CARLTON_NAVY_LIGHT} 0%, ${CARLTON_NAVY} 100%)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontSize: size * (photoNo == null ? 0.36 : 0.44),
        fontWeight: '600',
        fontFamily: "'Oswald', 'Inter', sans-serif",
        boxShadow: `0 2px 8px rgba(13,28,54,0.5), inset 0 1px 0 rgba(255,255,255,0.1)`,
        border: '2px solid rgba(255,255,255,0.2)',
        flexShrink: 0
      }
    }, photoNo == null ? player.name.split(' ').map(w => w[0]).join('').slice(0, 2) : numLabel(player));
  }
  return /*#__PURE__*/React.createElement("div", {
    "data-photo": "",
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      boxSizing: 'border-box',
      background: `linear-gradient(145deg, ${CARLTON_NAVY_LIGHT} 0%, ${CARLTON_NAVY} 100%)`,
      boxShadow: `0 2px 8px rgba(13,28,54,0.5)`,
      border: '2px solid rgba(255,255,255,0.2)',
      flexShrink: 0,
      overflow: 'hidden',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("img", {
    key: src,
    ref: el => {
      if (el && el.complete && el.naturalWidth && !(ready && ready.src === src)) setReady({
        src,
        fade: false
      });
    },
    src: src,
    alt: player.name,
    loading: "lazy",
    decoding: "async",
    draggable: false,
    onLoad: () => setReady(r => r && r.src === src ? r : {
      src,
      fade: true
    }),
    onError: () => {
      deadPhotoSrc.add(src);
      bump(n => n + 1);
    },
    style: {
      ...(crop ? cropStyle(crop) : {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition: 'top center'
      }),
      opacity: ready && ready.src === src ? 1 : 0,
      transition: ready && ready.src === src && ready.fade ? 'opacity 200ms ease' : 'none'
    }
  }));
};

// Player Number Badge Component (simplified, always shows number)
const PlayerBadge = ({
  player,
  size = 36
}) => {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: `linear-gradient(145deg, ${CARLTON_NAVY_LIGHT} 0%, ${CARLTON_NAVY} 100%)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontSize: size * 0.45,
      fontWeight: '800',
      boxShadow: `0 2px 8px rgba(13,28,54,0.5), inset 0 1px 0 rgba(255,255,255,0.1)`,
      border: '2px solid rgba(255,255,255,0.15)',
      flexShrink: 0
    }
  }, numLabel(player));
};

// Glass Card Component
const GlassCard = ({
  children,
  style,
  ...props
}) => /*#__PURE__*/React.createElement("div", _extends({
  style: {
    background: 'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)',
    backdropFilter: 'blur(10px)',
    borderRadius: '16px',
    border: '1px solid rgba(255,255,255,0.08)',
    boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
    ...style
  }
}, props), children);

// Fixture Panel
const FixturePanel = ({
  results,
  onSync,
  syncState
}) => {
  const res = results || {};
  const isPlayed = g => g.played || !!res[g.round];
  const nextRound = (S_FIXTURE.find(g => !isPlayed(g) && g.opponent !== 'BYE') || {}).round;
  const wins = Object.values(res).filter(r => r.result === 'W').length;
  const losses = Object.values(res).filter(r => r.result === 'L').length;
  const draws = Object.values(res).filter(r => r.result === 'D').length;
  return /*#__PURE__*/React.createElement(GlassCard, {
    style: {
      padding: '18px',
      flex: 1,
      minHeight: 0,
      overflow: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: '13px',
      fontWeight: '800',
      letterSpacing: '2px',
      marginBottom: '18px',
      paddingBottom: '14px',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '10px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '3px',
      height: '14px',
      background: 'linear-gradient(180deg, #60a5fa, #1d4ed8)',
      borderRadius: '2px',
      display: 'inline-block'
    }
  }), S_YEAR, " FIXTURE", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'rgba(255,255,255,0.45)',
      fontWeight: '700',
      letterSpacing: '1px'
    }
  }, wins, "\u2013", losses, draws ? `–${draws}` : '')), /*#__PURE__*/React.createElement("button", {
    onClick: onSync,
    disabled: syncState === 'syncing',
    style: {
      background: syncState === 'ok' ? 'rgba(34,197,94,0.15)' : syncState === 'fail' ? 'rgba(239,68,68,0.15)' : 'rgba(255,255,255,0.06)',
      border: '1px solid rgba(255,255,255,0.12)',
      borderRadius: '6px',
      padding: '4px 10px',
      fontSize: '9px',
      fontWeight: '700',
      letterSpacing: '0.5px',
      color: syncState === 'ok' ? '#22c55e' : syncState === 'fail' ? '#f87171' : 'rgba(255,255,255,0.55)',
      cursor: syncState === 'syncing' ? 'wait' : 'pointer'
    }
  }, syncState === 'syncing' ? 'SYNCING…' : syncState === 'ok' ? '✓ UPDATED' : syncState === 'fail' ? '✗ OFFLINE' : '⟳ SYNC')), S_FIXTURE.map((game, i) => {
    const isNext = game.round === nextRound;
    const played = isPlayed(game);
    const r = res[game.round];
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        padding: isNext ? '12px' : '12px 4px',
        margin: isNext ? '6px 0' : 0,
        borderRadius: isNext ? '12px' : 0,
        background: isNext ? 'linear-gradient(135deg, rgba(59,130,246,0.14) 0%, rgba(59,130,246,0.04) 100%)' : 'transparent',
        border: isNext ? '1px solid rgba(96,165,250,0.35)' : 'none',
        borderBottom: isNext ? '1px solid rgba(96,165,250,0.35)' : i < S_FIXTURE.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
        transition: 'background 0.15s ease',
        opacity: played && !isNext ? 0.55 : 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '8px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        background: played ? 'rgba(255,255,255,0.12)' : game.opponent === 'BYE' ? 'rgba(255,255,255,0.08)' : game.home ? 'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)' : 'rgba(255,255,255,0.08)',
        color: played ? 'rgba(255,255,255,0.5)' : '#fff',
        fontSize: '11px',
        fontWeight: '700',
        padding: '4px 10px',
        borderRadius: '6px',
        letterSpacing: '0.5px',
        textDecoration: 'none'
      }
    }, game.round), isNext && /*#__PURE__*/React.createElement("span", {
      style: {
        background: 'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)',
        color: '#fff',
        fontSize: '9px',
        fontWeight: '800',
        padding: '4px 9px',
        borderRadius: '5px',
        letterSpacing: '1.5px',
        boxShadow: '0 2px 8px rgba(59,130,246,0.4)'
      }
    }, "NEXT UP"), r ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: '12px',
        fontWeight: '800',
        letterSpacing: '0.5px',
        color: r.result === 'W' ? '#22c55e' : r.result === 'D' ? '#fbbf24' : '#f87171'
      }
    }, r.result, " ", r.for, "\u2013", r.against) : played ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: '10px',
        color: 'rgba(255,255,255,0.35)',
        fontWeight: '600',
        fontStyle: 'italic'
      }
    }, "Played") : null, game.tag && /*#__PURE__*/React.createElement("span", {
      style: {
        background: 'linear-gradient(135deg, rgba(251,191,36,0.2) 0%, rgba(251,191,36,0.1) 100%)',
        color: '#fbbf24',
        fontSize: '10px',
        fontWeight: '600',
        padding: '4px 8px',
        borderRadius: '4px'
      }
    }, game.tag)), game.opponent === 'BYE' ? /*#__PURE__*/React.createElement("div", {
      style: {
        color: 'rgba(255,255,255,0.35)',
        fontSize: '14px',
        fontStyle: 'italic',
        paddingLeft: '2px'
      }
    }, "Bye Week") : /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }
    }, /*#__PURE__*/React.createElement(ClubLogo, {
      team: game.opponent,
      size: 36
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: '#fff',
        fontSize: '15px',
        fontWeight: '700',
        marginBottom: '4px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: game.home ? '#22c55e' : '#f59e0b',
        fontWeight: '600'
      }
    }, game.home ? 'vs' : '@'), " ", game.opponent), /*#__PURE__*/React.createElement("div", {
      style: {
        color: 'rgba(255,255,255,0.5)',
        fontSize: '12px'
      }
    }, game.date, " \u2022 ", game.time), /*#__PURE__*/React.createElement("div", {
      style: {
        color: 'rgba(255,255,255,0.35)',
        fontSize: '11px'
      }
    }, game.venue))));
  }));
};

// B&F race chart — cumulative votes per round, top 5
const RACE_COLORS = ['#60a5fa', '#f87171', '#4ade80', '#fbbf24', '#c084fc'];
const RaceChart = ({
  votes,
  playableRounds,
  playerTotals
}) => {
  const roundsWithVotes = playableRounds.map(g => g.round).filter(r => S_PLAYERS.some(pl => {
    const v = votes[pl.id]?.[r];
    return v !== undefined && v !== null;
  }));
  if (roundsWithVotes.length === 0) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        color: 'rgba(255,255,255,0.3)',
        fontSize: '12px',
        textAlign: 'center',
        padding: '40px 20px'
      }
    }, "No votes recorded yet \u2014 the race chart builds as you vote each round.");
  }
  const top5 = playerTotals.filter(pl => pl.games > 0).slice(0, 5);
  const series = top5.map((pl, i) => {
    let c = 0;
    const pts = roundsWithVotes.map(r => {
      const v = votes[pl.id]?.[r];
      if (v !== undefined && v !== null) c += v;
      return c;
    });
    return {
      player: pl,
      pts,
      color: RACE_COLORS[i % RACE_COLORS.length]
    };
  });
  const maxY = Math.max(1, ...series.map(sr => sr.pts[sr.pts.length - 1]));
  const CW = 380,
    CH = 250,
    L = 34,
    R = 12,
    T = 14,
    B = 34;
  const xFor = i => roundsWithVotes.length === 1 ? L + (CW - L - R) / 2 : L + i / (roundsWithVotes.length - 1) * (CW - L - R);
  const yFor = v => T + (1 - v / maxY) * (CH - T - B);
  const labelEvery = Math.max(1, Math.ceil(roundsWithVotes.length / 8));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${CW} ${CH}`,
    style: {
      width: '100%'
    }
  }, [0.25, 0.5, 0.75, 1].map(f => /*#__PURE__*/React.createElement("g", {
    key: f
  }, /*#__PURE__*/React.createElement("line", {
    x1: L,
    y1: yFor(maxY * f),
    x2: CW - R,
    y2: yFor(maxY * f),
    stroke: "rgba(255,255,255,0.07)",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("text", {
    x: L - 5,
    y: yFor(maxY * f) + 3,
    textAnchor: "end",
    fill: "rgba(255,255,255,0.35)",
    fontSize: "8",
    fontFamily: "Inter"
  }, Math.round(maxY * f)))), roundsWithVotes.map((r, i) => i % labelEvery === 0 ? /*#__PURE__*/React.createElement("text", {
    key: r,
    x: xFor(i),
    y: CH - B + 14,
    textAnchor: "middle",
    fill: "rgba(255,255,255,0.35)",
    fontSize: "8",
    fontFamily: "Inter"
  }, r) : null), series.map(sr => /*#__PURE__*/React.createElement("g", {
    key: sr.player.id
  }, /*#__PURE__*/React.createElement("polyline", {
    points: sr.pts.map((v, i) => `${xFor(i)},${yFor(v)}`).join(' '),
    fill: "none",
    stroke: sr.color,
    strokeWidth: "2",
    strokeLinejoin: "round",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: xFor(sr.pts.length - 1),
    cy: yFor(sr.pts[sr.pts.length - 1]),
    r: "3",
    fill: sr.color
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 2px 10px'
    }
  }, series.map(sr => /*#__PURE__*/React.createElement("div", {
    key: sr.player.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '5px 0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '10px',
      height: '10px',
      borderRadius: '3px',
      background: sr.color,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#fff',
      fontSize: '12px',
      fontWeight: '600',
      flex: 1
    }
  }, sr.player.name), /*#__PURE__*/React.createElement("span", {
    style: {
      color: sr.color,
      fontSize: '13px',
      fontWeight: '800'
    }
  }, sr.pts[sr.pts.length - 1])))));
};

// B&F Panel
const BFPanel = ({
  votes,
  setVotes,
  selectedRound,
  setSelectedRound,
  view,
  setView,
  ratings,
  setRatings
}) => {
  const [showImport, setShowImport] = useState(false);
  const [importText, setImportText] = useState('');
  const playableRounds = S_FIXTURE.filter(g => g.opponent !== 'BYE');
  const currentGame = playableRounds.find(g => g.round === selectedRound) || playableRounds[0];
  const playerTotals = S_PLAYERS.map(player => {
    const roundVotes = votes[player.id] || {};
    // Only count rounds where score is explicitly set (not undefined) — blank = DNP
    const playedEntries = Object.entries(roundVotes).filter(([_, v]) => v !== undefined && v !== null);
    const total = playedEntries.reduce((sum, [_, v]) => sum + v, 0);
    const games = playedEntries.length;
    return {
      ...player,
      total,
      games
    };
  }).sort((a, b) => b.total - a.total);
  const setScore = (playerId, score) => {
    const wasToggleOff = votes[playerId]?.[selectedRound] === score;
    setVotes(prev => ({
      ...prev,
      [playerId]: {
        ...prev[playerId],
        [selectedRound]: prev[playerId]?.[selectedRound] === score ? undefined : score
      }
    }));
    if (!wasToggleOff) {
      const idx = voteList.findIndex(p2 => p2.id === playerId);
      const next = voteList.slice(idx + 1).find(p2 => {
        const v = votes[p2.id]?.[selectedRound];
        return v === undefined || v === null;
      });
      if (next) {
        setTimeout(() => {
          const el = voteRowRefs.current[next.id];
          if (el && el.scrollIntoView) el.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
          });
        }, 80);
      }
    }
  };
  const parseRatings = () => {
    const lines = importText.split('\n');
    const newRatings = {};
    lines.forEach(line => {
      const parts = line.split(/\t|,/).map(s => s.trim());
      if (parts.length < 3) return;
      const playerName = parts[0]?.replace(/^[🔵🟡⚫🔴🟤🟢🟠⚪]+\s*/, '');
      const team = parts[1];
      const rating = parseFloat(parts[2]);
      let tog = null;
      for (let i = 3; i < parts.length; i++) {
        const val = parseFloat(parts[i]);
        if (!isNaN(val) && val >= 50 && val <= 100) {
          tog = val;
          break;
        }
      }
      if (team === 'Carl' && playerName && !isNaN(rating)) {
        // Exact name first; a surname only counts if it's unique (or unique with the first initial)
        const surname = normName(playerName.split(' ').pop());
        const initial = normName(playerName)[0];
        const sameSurname = S_PLAYERS.filter(p => normName(p.name.split(' ').pop()) === surname);
        const sameInitial = sameSurname.filter(p => normName(p.name)[0] === initial);
        const player = S_PLAYERS.find(p => normName(p.name) === normName(playerName)) || (sameSurname.length === 1 ? sameSurname[0] : sameInitial.length === 1 ? sameInitial[0] : null);
        if (player) {
          newRatings[player.id] = {
            rating,
            tog
          };
        }
      }
    });
    if (Object.keys(newRatings).length > 0) {
      setRatings(prev => ({
        ...prev,
        [selectedRound]: newRatings
      }));
      setShowImport(false);
      setImportText('');
    }
  };
  const getPlayerStats = playerId => ratings[selectedRound]?.[playerId];
  const hasRatings = ratings[selectedRound] && Object.keys(ratings[selectedRound]).length > 0;
  const voteList = [...S_PLAYERS].sort((a, b) => {
    const statsA = getPlayerStats(a.id);
    const statsB = getPlayerStats(b.id);
    if (statsA?.rating !== undefined && statsB?.rating !== undefined) return statsB.rating - statsA.rating;
    if (statsA?.rating !== undefined) return -1;
    if (statsB?.rating !== undefined) return 1;
    return a.number - b.number;
  });
  const voteRowRefs = useRef({});
  const scoredCount = S_PLAYERS.filter(p2 => {
    const v = votes[p2.id]?.[selectedRound];
    return v !== undefined && v !== null;
  }).length;
  const playedCount = ratings[selectedRound] ? Object.values(ratings[selectedRound]).filter(r2 => r2 && r2.rating !== null && r2.rating !== undefined).length : 0;
  return /*#__PURE__*/React.createElement(GlassCard, {
    style: {
      padding: '16px',
      flex: 1,
      minHeight: 0,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: '11px',
      fontWeight: '800',
      letterSpacing: '2px',
      marginBottom: '16px',
      paddingBottom: '12px',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '3px',
      height: '14px',
      background: 'linear-gradient(180deg, #fbbf24, #b45309)',
      borderRadius: '2px',
      display: 'inline-block'
    }
  }), " BEST & FAIREST"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowImport(!showImport),
    style: {
      background: hasRatings ? 'linear-gradient(135deg, rgba(34,197,94,0.2) 0%, rgba(34,197,94,0.1) 100%)' : 'rgba(255,255,255,0.08)',
      border: hasRatings ? '1px solid rgba(34,197,94,0.3)' : '1px solid rgba(255,255,255,0.1)',
      borderRadius: '6px',
      padding: '4px 8px',
      fontSize: '9px',
      color: hasRatings ? '#22c55e' : 'rgba(255,255,255,0.5)',
      cursor: 'pointer',
      fontWeight: '700',
      transition: BTN_T
    }
  }, hasRatings ? '✓ Wheelo' : '+ Wheelo')), showImport && /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'rgba(0,0,0,0.3)',
      borderRadius: '12px',
      padding: '12px',
      marginBottom: '12px',
      border: '1px solid rgba(255,255,255,0.08)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: '11px',
      color: '#fff',
      marginBottom: '8px',
      fontWeight: '700'
    }
  }, "Import Wheelo Ratings for ", selectedRound), /*#__PURE__*/React.createElement("textarea", {
    value: importText,
    onChange: e => setImportText(e.target.value),
    placeholder: "Paste: Name, Team, Rating, TOG...",
    style: {
      width: '100%',
      height: '70px',
      background: 'rgba(255,255,255,0.05)',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: '8px',
      color: '#fff',
      fontSize: '10px',
      padding: '8px',
      resize: 'none',
      marginBottom: '8px',
      fontFamily: 'Inter, sans-serif'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '6px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: parseRatings,
    style: {
      flex: 1,
      padding: '8px',
      background: 'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)',
      color: '#fff',
      border: 'none',
      borderRadius: '8px',
      fontSize: '10px',
      fontWeight: '700',
      cursor: 'pointer',
      transition: `transform 160ms ${EASE_OUT}`
    }
  }, "Import"), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setShowImport(false);
      setImportText('');
    },
    style: {
      padding: '8px 12px',
      background: 'rgba(255,255,255,0.08)',
      color: 'rgba(255,255,255,0.6)',
      border: 'none',
      borderRadius: '8px',
      fontSize: '10px',
      cursor: 'pointer'
    }
  }, "Cancel"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '6px',
      marginBottom: '12px'
    }
  }, ['vote', 'leaderboard', 'race'].map(v => /*#__PURE__*/React.createElement("button", {
    key: v,
    onClick: () => setView(v),
    style: {
      flex: 1,
      padding: '10px',
      background: view === v ? 'linear-gradient(135deg, #ffffff 0%, #dce5f2 100%)' : 'rgba(255,255,255,0.05)',
      color: view === v ? CARLTON_NAVY : 'rgba(255,255,255,0.5)',
      boxShadow: view === v ? '0 2px 10px rgba(0,0,0,0.35)' : 'none',
      border: 'none',
      borderRadius: '10px',
      fontSize: '11px',
      fontWeight: '700',
      cursor: 'pointer',
      transition: BTN_T
    }
  }, v === 'vote' ? 'Vote' : v === 'leaderboard' ? 'Leaderboard' : 'Race'))), view === 'race' ? /*#__PURE__*/React.createElement(RaceChart, {
    votes: votes,
    playableRounds: playableRounds,
    playerTotals: playerTotals
  }) : view === 'vote' ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("select", {
    value: selectedRound,
    onChange: e => setSelectedRound(e.target.value),
    style: {
      width: '100%',
      padding: '12px 14px',
      background: CARLTON_NAVY,
      color: '#fff',
      border: '1px solid rgba(255,255,255,0.15)',
      borderRadius: '10px',
      fontSize: '14px',
      marginBottom: '12px',
      cursor: 'pointer',
      fontFamily: 'Inter, sans-serif',
      fontWeight: '600'
    }
  }, playableRounds.map(game => /*#__PURE__*/React.createElement("option", {
    key: game.round,
    value: game.round
  }, game.round, ": ", game.home ? 'vs' : '@', " ", game.opponent))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '10px 12px',
      background: 'rgba(255,255,255,0.03)',
      borderRadius: '8px',
      marginBottom: '8px',
      fontSize: '10px',
      color: 'rgba(255,255,255,0.4)',
      fontWeight: '600'
    }
  }, ['0=Bad', '1=OK', '2=Good', '3=V.Good', '4=Great'].map(l => /*#__PURE__*/React.createElement("span", {
    key: l
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '10px',
      padding: '0 2px',
      fontSize: '11px',
      fontWeight: '700'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: scoredCount > 0 ? '#22c55e' : 'rgba(255,255,255,0.35)'
    }
  }, scoredCount, " scored", playedCount > 0 ? ` of ${playedCount} played` : ''), playedCount > 0 && scoredCount < playedCount && /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#fbbf24',
      display: 'flex',
      alignItems: 'center',
      gap: '5px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '6px',
      height: '6px',
      borderRadius: '50%',
      background: '#fbbf24',
      display: 'inline-block'
    }
  }), playedCount - scoredCount, " to go")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto'
    }
  }, voteList.map(player => {
    const score = votes[player.id]?.[selectedRound];
    const stats = getPlayerStats(player.id);
    return /*#__PURE__*/React.createElement("div", {
      key: player.id,
      ref: el => {
        voteRowRefs.current[player.id] = el;
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '10px 0',
        borderBottom: '1px solid rgba(255,255,255,0.03)'
      }
    }, /*#__PURE__*/React.createElement(PlayerPhoto, {
      player: player,
      size: 36
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: '#fff',
        fontSize: '13px',
        fontWeight: '600',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    }, player.name), stats?.rating !== undefined && /*#__PURE__*/React.createElement("span", {
      style: {
        background: stats.rating >= 15 ? 'rgba(34,197,94,0.25)' : stats.rating >= 8 ? 'rgba(251,191,36,0.25)' : 'rgba(255,255,255,0.1)',
        color: stats.rating >= 15 ? '#22c55e' : stats.rating >= 8 ? '#fbbf24' : 'rgba(255,255,255,0.5)',
        fontSize: '9px',
        fontWeight: '700',
        padding: '2px 5px',
        borderRadius: '4px'
      }
    }, stats.rating.toFixed(1)), stats?.tog && /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'rgba(255,255,255,0.3)',
        fontSize: '8px'
      }
    }, Math.round(stats.tog), "%"))), stats?.rating != null && (score === undefined || score === null) && /*#__PURE__*/React.createElement("span", {
      title: "Played this round \u2014 no vote yet",
      style: {
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        background: '#fbbf24',
        flexShrink: 0
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: '4px'
      }
    }, [0, 1, 2, 3, 4].map(s => /*#__PURE__*/React.createElement("button", {
      key: s,
      onClick: () => setScore(player.id, s),
      style: {
        width: '28px',
        height: '28px',
        background: score === s ? scoreColors[s].bg : 'rgba(255,255,255,0.03)',
        color: score === s ? scoreColors[s].text : 'rgba(255,255,255,0.25)',
        border: `1px solid ${score === s ? scoreColors[s].border : 'rgba(255,255,255,0.06)'}`,
        borderRadius: '6px',
        fontSize: '12px',
        fontWeight: '700',
        cursor: 'pointer',
        transition: BTN_T
      }
    }, s))));
  }))) : /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto'
    }
  }, (() => {
    const ranked = playerTotals.filter(p => p.games > 0);
    const ranks = ranked.map((player, i) => {
      if (i === 0) return 1;
      return ranked[i].total === ranked[i - 1].total ? null // will be filled below
      : i + 1;
    });
    // Fill ranks: for each player, find the first player with same total and use its rank
    const finalRanks = ranked.map((player, i) => {
      const firstIdx = ranked.findIndex(p => p.total === player.total);
      return firstIdx + 1;
    });
    return ranked.map((player, i) => {
      const rank = finalRanks[i];
      const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : null;
      // Compute rating & TOG averages from Wheelo data
      const ratingEntries = Object.entries(ratings || {}).reduce((acc, [round, roundData]) => {
        const d = roundData[player.id];
        if (d && d.rating !== null && d.rating !== undefined) acc.push(d);
        return acc;
      }, []);
      const avgRating = ratingEntries.length > 0 ? ratingEntries.reduce((s, d) => s + d.rating, 0) / ratingEntries.length : null;
      const togEntries = ratingEntries.filter(d => d.tog !== null && d.tog !== undefined);
      const avgTog = togEntries.length > 0 ? togEntries.reduce((s, d) => s + d.tog, 0) / togEntries.length : null;
      return /*#__PURE__*/React.createElement("div", {
        key: player.id,
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 0',
          borderBottom: '1px solid rgba(255,255,255,0.03)'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: '24px',
          color: rank <= 3 ? '#fbbf24' : 'rgba(255,255,255,0.35)',
          fontSize: medal ? '14px' : '13px',
          fontWeight: '800',
          textAlign: 'center'
        }
      }, medal || rank), /*#__PURE__*/React.createElement(PlayerPhoto, {
        player: player,
        size: 40
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          color: '#fff',
          fontSize: '14px',
          fontWeight: '700'
        }
      }, player.name), /*#__PURE__*/React.createElement("div", {
        style: {
          color: 'rgba(255,255,255,0.4)',
          fontSize: '11px'
        }
      }, player.games, " gm \u2022 ", player.games > 0 ? (player.total / player.games).toFixed(2) : '0', " avg", avgRating !== null ? ` • ${avgRating.toFixed(1)} rtg` : '', avgTog !== null ? ` • ${Math.round(avgTog)}% TOG` : '')), /*#__PURE__*/React.createElement("div", {
        style: {
          background: 'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)',
          padding: '6px 14px',
          borderRadius: '10px',
          color: '#fff',
          fontSize: '16px',
          fontWeight: '800',
          boxShadow: '0 2px 8px rgba(59,130,246,0.3)'
        }
      }, player.total));
    });
  })(), playerTotals.filter(p => p.games > 0).length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.3)',
      fontSize: '12px',
      textAlign: 'center',
      padding: '40px 20px'
    }
  }, "No votes recorded yet")));
};

// History Panel Component
const HistoryPanel = () => {
  const [selectedYear, setSelectedYear] = useState(2025);
  const years = Object.keys(BF_HISTORY).map(Number).sort((a, b) => b - a);
  const data = (BF_HISTORY[selectedYear] || []).slice().sort((a, b) => b.total - a.total);
  return /*#__PURE__*/React.createElement(GlassCard, {
    style: {
      flex: 1,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 16px 10px',
      borderBottom: '1px solid rgba(255,255,255,0.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: '15px',
      fontWeight: '800',
      marginBottom: '10px'
    }
  }, "B&F History"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '4px',
      flexWrap: 'wrap'
    }
  }, years.map(y => /*#__PURE__*/React.createElement("button", {
    key: y,
    onClick: () => setSelectedYear(y),
    style: {
      padding: '5px 10px',
      background: selectedYear === y ? 'linear-gradient(135deg, #ffffff 0%, #dce5f2 100%)' : 'rgba(255,255,255,0.05)',
      color: selectedYear === y ? CARLTON_NAVY : 'rgba(255,255,255,0.4)',
      border: selectedYear === y ? 'none' : '1px solid rgba(255,255,255,0.08)',
      borderRadius: '8px',
      fontSize: '11px',
      fontWeight: '700',
      cursor: 'pointer'
    }
  }, y)))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '8px 16px'
    }
  }, data.map((player, i) => {
    const rank = (() => {
      const firstIdx = data.findIndex(p => p.total === player.total);
      return firstIdx + 1;
    })();
    const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : null;
    const maxTotal = data[0]?.total || 1;
    return /*#__PURE__*/React.createElement("div", {
      key: player.name,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '6px 0',
        borderBottom: '1px solid rgba(255,255,255,0.03)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: '22px',
        textAlign: 'center',
        color: rank <= 3 ? '#fbbf24' : 'rgba(255,255,255,0.35)',
        fontSize: medal ? '13px' : '11px',
        fontWeight: '800'
      }
    }, medal || rank), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: '#fff',
        fontSize: '12px',
        fontWeight: '600'
      }
    }, player.name), /*#__PURE__*/React.createElement("div", {
      style: {
        height: '3px',
        borderRadius: '2px',
        marginTop: '3px',
        background: 'rgba(255,255,255,0.06)',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: '100%',
        borderRadius: '2px',
        width: `${player.total / maxTotal * 100}%`,
        background: rank <= 3 ? 'linear-gradient(90deg, #1d4ed8, #3b82f6)' : 'rgba(255,255,255,0.15)'
      }
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        background: rank <= 3 ? 'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)' : 'rgba(255,255,255,0.05)',
        padding: '3px 10px',
        borderRadius: '8px',
        color: rank <= 3 ? '#fff' : 'rgba(255,255,255,0.5)',
        fontSize: '12px',
        fontWeight: '800'
      }
    }, player.total));
  })));
};

// Stats Panel Component
const StatsPanel = () => {
  const [selRound, setSelRound] = useState('ALL');
  const [selCat, setSelCat] = useState('Rating');
  const [selStat, setSelStat] = useState('rating');
  const rounds = ['ALL', ...Object.keys(S_STATS)];
  const statDef = Object.values(STAT_CATEGORIES).flat().find(s => s.key === selStat) || {
    label: selStat,
    color: '#3b82f6'
  };

  // Aggregate player data
  const playerData = (() => {
    const map = {};
    const activeRounds = selRound === 'ALL' ? Object.keys(S_STATS) : [selRound];
    activeRounds.forEach(r => {
      const rd = S_STATS[r];
      if (!rd) return;
      rd.players.forEach(p => {
        if (!map[p.name]) map[p.name] = {
          name: p.name,
          values: [],
          rounds: 0
        };
        map[p.name].values.push(p[selStat] || 0);
        map[p.name].rounds++;
      });
    });
    return Object.values(map).map(p => ({
      name: p.name,
      value: selRound === 'ALL' ? +(p.values.reduce((a, b) => a + b, 0) / p.rounds).toFixed(1) : p.values[0] || 0,
      rounds: p.rounds
    })).sort((a, b) => b.value - a.value);
  })();
  const maxVal = Math.max(...playerData.map(p => Math.abs(p.value)), 1);
  const hasNegative = playerData.some(p => p.value < 0);
  const roundIdx = rounds.indexOf(selRound);
  const stepRound = d => setSelRound(rounds[Math.max(0, Math.min(rounds.length - 1, roundIdx + d))]);
  const roundLabel = r => {
    if (r === 'ALL') return `Season average (${rounds.length - 1} games)`;
    const g = S_FIXTURE.find(f => f.round === r);
    const res = S_RESULTS[r];
    return `${r}  ${g ? g.home ? 'vs' : '@' : 'v'} ${S_STATS[r].opponent}${res ? `  (${res.result} ${res.for}–${res.against})` : ''}`;
  };
  const arrowStyle = off => ({
    width: '34px',
    flexShrink: 0,
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '8px',
    color: 'rgba(255,255,255,0.7)',
    fontSize: '15px',
    fontWeight: '700',
    cursor: off ? 'default' : 'pointer',
    opacity: off ? 0.3 : 1
  });
  return /*#__PURE__*/React.createElement(GlassCard, {
    style: {
      flex: 1,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 14px 8px',
      borderBottom: '1px solid rgba(255,255,255,0.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '6px',
      marginBottom: '8px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => stepRound(-1),
    disabled: roundIdx <= 0,
    title: "Previous",
    style: arrowStyle(roundIdx <= 0)
  }, "\u2039"), /*#__PURE__*/React.createElement("select", {
    value: selRound,
    onChange: e => setSelRound(e.target.value),
    style: {
      flex: 1,
      minWidth: 0,
      padding: '8px 10px',
      background: CARLTON_NAVY,
      color: '#fff',
      border: '1px solid rgba(255,255,255,0.15)',
      borderRadius: '8px',
      fontSize: '12px',
      fontWeight: '600',
      cursor: 'pointer',
      fontFamily: 'Inter, sans-serif'
    }
  }, rounds.map(r => /*#__PURE__*/React.createElement("option", {
    key: r,
    value: r
  }, roundLabel(r)))), /*#__PURE__*/React.createElement("button", {
    onClick: () => stepRound(1),
    disabled: roundIdx >= rounds.length - 1,
    title: "Next",
    style: arrowStyle(roundIdx >= rounds.length - 1)
  }, "\u203A")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '3px',
      marginBottom: '8px'
    }
  }, Object.keys(STAT_CATEGORIES).map(cat => /*#__PURE__*/React.createElement("button", {
    key: cat,
    onClick: () => {
      setSelCat(cat);
      setSelStat(STAT_CATEGORIES[cat][0].key);
    },
    style: {
      flex: 1,
      padding: '5px 0',
      background: selCat === cat ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.03)',
      color: selCat === cat ? '#fff' : 'rgba(255,255,255,0.35)',
      border: '1px solid ' + (selCat === cat ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.06)'),
      borderRadius: '6px',
      fontSize: '9px',
      fontWeight: '600',
      cursor: 'pointer'
    }
  }, cat))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '3px',
      flexWrap: 'wrap'
    }
  }, STAT_CATEGORIES[selCat].map(s => /*#__PURE__*/React.createElement("button", {
    key: s.key,
    onClick: () => setSelStat(s.key),
    style: {
      padding: '4px 8px',
      background: selStat === s.key ? s.color + '33' : 'rgba(255,255,255,0.03)',
      color: selStat === s.key ? s.color : 'rgba(255,255,255,0.35)',
      border: '1px solid ' + (selStat === s.key ? s.color + '66' : 'rgba(255,255,255,0.06)'),
      borderRadius: '6px',
      fontSize: '9px',
      fontWeight: '600',
      cursor: 'pointer'
    }
  }, s.label)))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '6px 14px 2px',
      color: 'rgba(255,255,255,0.3)',
      fontSize: '9px',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    }
  }, statDef.label, " ", selRound === 'ALL' ? '(season avg)' : `— ${S_STATS[selRound]?.opponent || ''}`), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '4px 14px 8px'
    }
  }, playerData.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: p.name,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      padding: '4px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    title: p.name,
    style: {
      width: '100px',
      color: i < 3 ? '#fff' : 'rgba(255,255,255,0.5)',
      fontSize: '10px',
      fontWeight: i < 3 ? '700' : '500',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, shortName(p.name)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: '14px',
      background: 'rgba(255,255,255,0.04)',
      borderRadius: '3px',
      overflow: 'hidden',
      position: 'relative'
    }
  }, hasNegative ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '50%',
      top: 0,
      bottom: 0,
      width: '1px',
      background: 'rgba(255,255,255,0.15)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      borderRadius: '3px',
      background: p.value >= 0 ? statDef.color : '#ef4444',
      opacity: 0.7,
      ...(p.value >= 0 ? {
        left: '50%',
        width: `${p.value / maxVal * 50}%`
      } : {
        right: '50%',
        width: `${Math.abs(p.value) / maxVal * 50}%`
      })
    }
  })) : /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      borderRadius: '3px',
      width: '100%',
      transform: `translateX(${p.value / maxVal * 100 - 100}%)`,
      background: `linear-gradient(90deg, ${statDef.color}88, ${statDef.color})`,
      transition: `transform 250ms ${EASE_OUT}`
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '36px',
      textAlign: 'right',
      color: p.value > 0 ? statDef.color : p.value < 0 ? '#ef4444' : 'rgba(255,255,255,0.3)',
      fontSize: '10px',
      fontWeight: '700'
    }
  }, p.value), selRound === 'ALL' && /*#__PURE__*/React.createElement("div", {
    title: `${p.rounds} games`,
    style: {
      width: '22px',
      textAlign: 'right',
      color: 'rgba(255,255,255,0.28)',
      fontSize: '9px',
      fontWeight: '600'
    }
  }, p.rounds, "g")))));
};

// Head-to-head player comparison
const H2H_STATS = [['rating', 'Rating', 1], ['d', 'Disposals', 1], ['k', 'Kicks', 1], ['hb', 'Handballs', 1], ['m', 'Marks', 1], ['tk', 'Tackles', 1], ['g', 'Goals', 1], ['i50', 'Inside 50s', 1], ['cp', 'Contested', 1], ['mg', 'Metres gained', 0], ['tog', 'TOG %', 0]];
const ComparePanel = ({
  ratings
}) => {
  const [aId, setAId] = useState(1);
  const [bId, setBId] = useState(2);
  const A = S_PLAYERS.find(pl => pl.id === aId);
  const B = S_PLAYERS.find(pl => pl.id === bId);
  const roster = [...S_PLAYERS].sort((x, y) => x.number - y.number);
  const playable = S_FIXTURE.filter(g => g.opponent !== 'BYE').map(g => g.round);
  const seriesFor = id => playable.map(r => {
    const e = ratings[r]?.[id];
    return e && e.rating !== null && e.rating !== undefined ? e.rating : null;
  });
  const avgFor = pl => {
    const acc = {};
    let games = 0;
    Object.values(S_STATS).forEach(rd => {
      // Exact name only: a surname fallback credited e.g. Flynn Young with Lewis Young's games
      const rec = rd.players.find(x => x.name === pl.name);
      if (!rec) return;
      games++;
      H2H_STATS.forEach(([k]) => {
        acc[k] = (acc[k] || 0) + (rec[k] || 0);
      });
    });
    if (!games) return null;
    const out = {};
    H2H_STATS.forEach(([k]) => {
      out[k] = acc[k] / games;
    });
    out.games = games;
    return out;
  };
  const aAvg = avgFor(A);
  const bAvg = avgFor(B);
  const aSeries = seriesFor(aId);
  const bSeries = seriesFor(bId);
  const allVals = [...aSeries, ...bSeries].filter(v => v !== null);
  const maxY = Math.max(5, ...allVals.map(v => Math.abs(v)));
  const minY = Math.min(0, ...allVals);
  const CW = 380,
    CH = 190,
    L = 30,
    R = 10,
    T = 10,
    Bm = 26;
  const xFor = i => L + i / Math.max(1, playable.length - 1) * (CW - L - R);
  const yFor = v => T + (1 - (v - minY) / (maxY - minY)) * (CH - T - Bm);
  const ptsOf = series => series.map((v, i) => v === null ? null : `${xFor(i)},${yFor(v)}`).filter(Boolean).join(' ');
  const labelEvery = Math.max(1, Math.ceil(playable.length / 8));
  const selStyle = {
    flex: 1,
    padding: '10px 8px',
    background: CARLTON_NAVY,
    color: '#fff',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '10px',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'Inter, sans-serif',
    minWidth: 0
  };
  const PlayerHead = ({
    pl,
    color,
    avg
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(PlayerPhoto, {
    player: pl,
    size: 40
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: color,
      fontSize: '13px',
      fontWeight: '800',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, "#", numLabel(pl), " ", pl.name), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.4)',
      fontSize: '10px'
    }
  }, avg ? `${avg.games} games` : 'no stats', " \u2022 ", pl.height, "cm \u2022 ", ageLabel(pl.dob))));
  return /*#__PURE__*/React.createElement(GlassCard, {
    style: {
      flex: 1,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 14px 10px',
      borderBottom: '1px solid rgba(255,255,255,0.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '8px',
      marginBottom: '12px'
    }
  }, /*#__PURE__*/React.createElement("select", {
    value: aId,
    onChange: e => setAId(parseInt(e.target.value)),
    style: selStyle
  }, roster.map(pl => /*#__PURE__*/React.createElement("option", {
    key: pl.id,
    value: pl.id
  }, "#", numLabel(pl), " ", pl.name))), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'rgba(255,255,255,0.35)',
      fontSize: '11px',
      fontWeight: '800',
      alignSelf: 'center'
    }
  }, "VS"), /*#__PURE__*/React.createElement("select", {
    value: bId,
    onChange: e => setBId(parseInt(e.target.value)),
    style: selStyle
  }, roster.map(pl => /*#__PURE__*/React.createElement("option", {
    key: pl.id,
    value: pl.id
  }, "#", numLabel(pl), " ", pl.name)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '10px'
    }
  }, /*#__PURE__*/React.createElement(PlayerHead, {
    pl: A,
    color: "#60a5fa",
    avg: aAvg
  }), /*#__PURE__*/React.createElement(PlayerHead, {
    pl: B,
    color: "#f87171",
    avg: bAvg
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '10px 14px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.3)',
      fontSize: '9px',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      marginBottom: '4px'
    }
  }, "Wheelo rating by round"), /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${CW} ${CH}`,
    style: {
      width: '100%'
    }
  }, minY < 0 && /*#__PURE__*/React.createElement("line", {
    x1: L,
    y1: yFor(0),
    x2: CW - R,
    y2: yFor(0),
    stroke: "rgba(255,255,255,0.15)",
    strokeWidth: "1"
  }), [0.5, 1].map(f => /*#__PURE__*/React.createElement("g", {
    key: f
  }, /*#__PURE__*/React.createElement("line", {
    x1: L,
    y1: yFor(maxY * f),
    x2: CW - R,
    y2: yFor(maxY * f),
    stroke: "rgba(255,255,255,0.06)",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("text", {
    x: L - 4,
    y: yFor(maxY * f) + 3,
    textAnchor: "end",
    fill: "rgba(255,255,255,0.35)",
    fontSize: "8",
    fontFamily: "Inter"
  }, Math.round(maxY * f)))), playable.map((r, i) => i % labelEvery === 0 ? /*#__PURE__*/React.createElement("text", {
    key: r,
    x: xFor(i),
    y: CH - Bm + 13,
    textAnchor: "middle",
    fill: "rgba(255,255,255,0.3)",
    fontSize: "8",
    fontFamily: "Inter"
  }, r) : null), /*#__PURE__*/React.createElement("polyline", {
    points: ptsOf(aSeries),
    fill: "none",
    stroke: "#60a5fa",
    strokeWidth: "2",
    strokeLinejoin: "round",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: ptsOf(bSeries),
    fill: "none",
    stroke: "#f87171",
    strokeWidth: "2",
    strokeLinejoin: "round",
    strokeLinecap: "round"
  }), aSeries.map((v, i) => v === null ? null : /*#__PURE__*/React.createElement("circle", {
    key: 'a' + i,
    cx: xFor(i),
    cy: yFor(v),
    r: "2.4",
    fill: "#60a5fa"
  })), bSeries.map((v, i) => v === null ? null : /*#__PURE__*/React.createElement("circle", {
    key: 'b' + i,
    cx: xFor(i),
    cy: yFor(v),
    r: "2.4",
    fill: "#f87171"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.3)',
      fontSize: '9px',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      margin: '10px 0 4px'
    }
  }, "Season averages"), H2H_STATS.map(([key, label, dec]) => {
    const av = aAvg ? aAvg[key] : null;
    const bv = bAvg ? bAvg[key] : null;
    const fmt = v => v === null || v === undefined ? '—' : v.toFixed(dec);
    const aBest = av !== null && bv !== null && av > bv;
    const bBest = av !== null && bv !== null && bv > av;
    return /*#__PURE__*/React.createElement("div", {
      key: key,
      style: {
        display: 'flex',
        alignItems: 'center',
        padding: '7px 0',
        borderBottom: '1px solid rgba(255,255,255,0.04)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: '64px',
        textAlign: 'left',
        fontSize: '13px',
        fontWeight: '800',
        color: aBest ? '#60a5fa' : 'rgba(255,255,255,0.55)'
      }
    }, fmt(av)), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        textAlign: 'center',
        fontSize: '10px',
        fontWeight: '600',
        color: 'rgba(255,255,255,0.4)',
        letterSpacing: '0.5px'
      }
    }, label), /*#__PURE__*/React.createElement("div", {
      style: {
        width: '64px',
        textAlign: 'right',
        fontSize: '13px',
        fontWeight: '800',
        color: bBest ? '#f87171' : 'rgba(255,255,255,0.55)'
      }
    }, fmt(bv)));
  })));
};

// 2027 list changes: who's gone, who's in, what's still to come
const ListPanel = () => {
  const L = S_LIST;
  const prev = SEASONS[2026].players;
  const outs = L.out.map(o => ({
    ...o,
    player: prev.find(pl => pl.name === o.name)
  }));
  const groups = [['Delisted / not offered', outs.filter(o => o.how !== 'Traded' && o.how !== 'Departed')], ['Traded / departed', outs.filter(o => o.how === 'Traded' || o.how === 'Departed')]];
  const sectionHead = (label, color, count) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      margin: '14px 0 6px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '3px',
      height: '13px',
      background: color,
      borderRadius: '2px',
      display: 'inline-block'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#fff',
      fontSize: '11px',
      fontWeight: '800',
      letterSpacing: '1.5px'
    }
  }, label), count !== undefined && /*#__PURE__*/React.createElement("span", {
    style: {
      color,
      fontSize: '11px',
      fontWeight: '800'
    }
  }, count));
  const row = (key, pl, title, sub, accent, tag) => /*#__PURE__*/React.createElement("div", {
    key: key,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '8px 0',
      borderBottom: '1px solid rgba(255,255,255,0.04)'
    }
  }, pl ? /*#__PURE__*/React.createElement(PlayerPhoto, {
    player: pl,
    size: 34
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: '13px',
      fontWeight: '700'
    }
  }, title), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.45)',
      fontSize: '10.5px',
      marginTop: '2px'
    }
  }, sub)), tag && /*#__PURE__*/React.createElement("span", {
    style: {
      color: accent,
      fontSize: '10px',
      fontWeight: '700',
      whiteSpace: 'nowrap'
    }
  }, tag));
  return /*#__PURE__*/React.createElement(GlassCard, {
    style: {
      flex: 1,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px 10px',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#fff',
      fontSize: '13px',
      fontWeight: '800',
      letterSpacing: '2px'
    }
  }, "2027 LIST CHANGES"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'rgba(255,255,255,0.45)',
      fontSize: '10px',
      fontWeight: '600'
    }
  }, "as at ", L.asAt)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '8px',
      padding: '12px 16px 0'
    }
  }, [['ON LIST', S_PLAYERS.length, '#fff'], ['IN', L.in.length, '#4ade80'], ['OUT', L.out.length, '#f87171']].map(([lab, v, c]) => /*#__PURE__*/React.createElement("div", {
    key: lab,
    style: {
      flex: 1,
      textAlign: 'center',
      background: 'rgba(255,255,255,0.04)',
      borderRadius: '10px',
      padding: '8px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: c,
      fontSize: '22px',
      fontWeight: '600',
      fontFamily: "'Oswald', 'Inter', sans-serif"
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.4)',
      fontSize: '9px',
      fontWeight: '700',
      letterSpacing: '1px'
    }
  }, lab)))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '0 16px 12px'
    }
  }, sectionHead('ARRIVALS', '#4ade80', L.in.length), L.in.map(r => row('in' + r.id, r, r.name, `${r.how} from ${r.from}${r.note ? ' • ' + r.note : ''}`, '#4ade80', '#' + numLabel(r))), L.renumbered && L.renumbered.length > 0 && sectionHead('NEW NUMBER', '#60a5fa', L.renumbered.length), (L.renumbered || []).map(r => row('num' + r.name, S_PLAYERS.find(p => p.name === r.name), r.name, `From #${r.from} to #${r.number}${r.note ? ' • ' + r.note : ''}`, '#60a5fa', '#' + r.number)), groups.map(([label, items]) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: label
  }, sectionHead(label.toUpperCase(), '#f87171', items.length), items.map(o => row('out' + o.name, o.player, o.name, `${o.how}${o.note ? ' • ' + o.note : ''}`, 'rgba(255,255,255,0.4)', o.date)))), L.pending && L.pending.length > 0 && sectionHead('STILL TO COME', '#fbbf24'), (L.pending || []).map((pd, i) => row('pd' + i, null, pd.what, pd.note, '#fbbf24', 'PENDING'))));
};

// Shown for match-based tabs before a season has a fixture
const EmptySeasonCard = ({
  what
}) => /*#__PURE__*/React.createElement(GlassCard, {
  style: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '30px'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    textAlign: 'center'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    color: '#fff',
    fontSize: '15px',
    fontWeight: '800',
    letterSpacing: '1px',
    marginBottom: '8px'
  }
}, S_YEAR, " ", what), /*#__PURE__*/React.createElement("div", {
  style: {
    color: 'rgba(255,255,255,0.45)',
    fontSize: '12px',
    lineHeight: 1.5
  }
}, "The ", S_YEAR, " fixture hasn't been released yet. This fills in once the fixture is added to data.js.")));

// Left Panel
const LeftPanel = ({
  votes,
  setVotes,
  selectedRound,
  setSelectedRound,
  bfView,
  setBfView,
  ratings,
  setRatings,
  results,
  onSyncResults,
  syncState
}) => {
  const [activeTab, setActiveTab] = useState(S_LIST ? 'list' : 'bf');
  const noFixture = S_FIXTURE.length === 0;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '420px',
      flexShrink: 0,
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '6px'
    }
  }, [...(S_LIST ? [{
    key: 'list',
    label: 'List'
  }] : []), {
    key: 'bf',
    label: 'B&F'
  }, {
    key: 'stats',
    label: 'Stats'
  }, {
    key: 'h2h',
    label: 'H2H'
  }, {
    key: 'fixture',
    label: 'Fixture'
  }, {
    key: 'history',
    label: 'History'
  }].map(tab => /*#__PURE__*/React.createElement("button", {
    key: tab.key,
    onClick: () => setActiveTab(tab.key),
    style: {
      flex: 1,
      padding: '10px 6px',
      background: activeTab === tab.key ? 'linear-gradient(135deg, #ffffff 0%, #dce5f2 100%)' : 'rgba(255,255,255,0.05)',
      color: activeTab === tab.key ? CARLTON_NAVY : 'rgba(255,255,255,0.5)',
      boxShadow: activeTab === tab.key ? '0 2px 10px rgba(0,0,0,0.35)' : 'none',
      border: activeTab === tab.key ? 'none' : '1px solid rgba(255,255,255,0.08)',
      borderRadius: '10px',
      fontSize: '11px',
      fontWeight: '700',
      cursor: 'pointer',
      transition: BTN_T,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '4px'
    }
  }, tab.label))), activeTab === 'list' && S_LIST ? /*#__PURE__*/React.createElement(ListPanel, null) : noFixture && activeTab === 'bf' ? /*#__PURE__*/React.createElement(EmptySeasonCard, {
    what: "BEST & FAIREST"
  }) : noFixture && activeTab === 'stats' ? /*#__PURE__*/React.createElement(EmptySeasonCard, {
    what: "MATCH STATS"
  }) : noFixture && activeTab === 'fixture' ? /*#__PURE__*/React.createElement(EmptySeasonCard, {
    what: "FIXTURE"
  }) : activeTab === 'bf' ? /*#__PURE__*/React.createElement(BFPanel, {
    votes: votes,
    setVotes: setVotes,
    selectedRound: selectedRound,
    setSelectedRound: setSelectedRound,
    view: bfView,
    setView: setBfView,
    ratings: ratings,
    setRatings: setRatings
  }) : activeTab === 'stats' ? /*#__PURE__*/React.createElement(StatsPanel, null) : activeTab === 'h2h' ? /*#__PURE__*/React.createElement(ComparePanel, {
    ratings: ratings
  }) : activeTab === 'history' ? /*#__PURE__*/React.createElement(HistoryPanel, null) : /*#__PURE__*/React.createElement(FixturePanel, {
    results: results,
    onSync: onSyncResults,
    syncState: syncState
  }));
};

// The player card on the board. One size for every player, on the ground, on the bench and in the
// hand; `k` scales the whole card with the ground (see useCardScale). Never size it by its text.
const CARD_W = 172,
  CARD_H = 58;
const splitName = name => {
  const i = name.indexOf(' ');
  return i < 0 ? ['', name] : [name.slice(0, i), name.slice(i + 1)];
};
const MagnetCard = React.memo(({
  player,
  k = 1,
  lifted = false,
  enter = false
}) => {
  const age = calculateAge(player.dob);
  const [first, last] = splitName(player.name);
  const photo = 38 * k,
    num = 27 * k,
    gap = 7 * k,
    pad = 9 * k;
  const textW = CARD_W * k - 4 - pad * 2 - photo - num - gap * 2;
  const lastSize = Math.max(7, Math.min(13.5 * k, textW / (last.length * 0.64))); // long surnames shrink to fit
  const line = {
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  };
  const shadow = big => ({
    position: 'absolute',
    inset: 0,
    borderRadius: 14 * k,
    pointerEvents: 'none',
    boxShadow: big ? '0 22px 44px rgba(0,0,0,0.55), 0 6px 14px rgba(0,0,0,0.35)' : '0 4px 12px rgba(0,0,0,0.4)',
    opacity: big === lifted ? 1 : 0,
    transition: `opacity 180ms ${EASE_OUT}`
  });
  return /*#__PURE__*/React.createElement("div", {
    "data-card": player.id,
    className: enter ? 'magnet-enter' : undefined,
    style: {
      position: 'relative',
      boxSizing: 'border-box',
      width: CARD_W * k,
      height: CARD_H * k
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: shadow(false)
  }), /*#__PURE__*/React.createElement("div", {
    style: shadow(true)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      boxSizing: 'border-box',
      borderRadius: 14 * k,
      background: `linear-gradient(180deg, rgba(255,255,255,0.06) 0%, transparent 50%), linear-gradient(145deg, ${CARLTON_NAVY_LIGHT} 0%, ${CARLTON_NAVY} 50%, ${CARLTON_NAVY_DARK} 100%)`,
      border: player.captain ? '2px solid #fbbf24' : '1px solid rgba(255,255,255,0.2)',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)',
      padding: `0 ${pad + (player.captain ? 0 : 1)}px`,
      display: 'flex',
      alignItems: 'center',
      gap
    }
  }, /*#__PURE__*/React.createElement(PlayerPhoto, {
    player: player,
    size: photo
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#fff',
      fontWeight: '600',
      fontSize: 24 * k,
      fontFamily: "'Oswald', 'Inter', sans-serif",
      lineHeight: 1,
      textShadow: '0 2px 5px rgba(0,0,0,0.55)',
      width: num,
      textAlign: 'center',
      flexShrink: 0
    }
  }, numLabel(player)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      lineHeight: 1.18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...line,
      color: 'rgba(255,255,255,0.6)',
      fontSize: Math.max(8.5, 10.5 * k),
      fontWeight: '600'
    }
  }, first), /*#__PURE__*/React.createElement("div", {
    style: {
      ...line,
      color: '#fff',
      fontSize: lastSize,
      fontWeight: '700',
      letterSpacing: '0.1px'
    }
  }, last), /*#__PURE__*/React.createElement("div", {
    style: {
      ...line,
      color: 'rgba(255,255,255,0.45)',
      fontSize: Math.max(8.5, 9.5 * k),
      fontWeight: '500',
      fontVariantNumeric: 'tabular-nums'
    }
  }, player.height, "cm", age === null ? '' : ` · ${age}y`))), player.captain && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -7 * k,
      right: -7 * k,
      background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
      color: '#000',
      fontSize: 11 * k,
      fontWeight: '900',
      boxSizing: 'border-box',
      width: 21 * k,
      height: 21 * k,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 2px 8px rgba(251,191,36,0.4)',
      border: '2px solid rgba(255,255,255,0.3)'
    }
  }, "C"), player.recruit && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -6 * k,
      left: 12 * k,
      background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
      color: '#fff',
      fontSize: 8,
      fontWeight: '700',
      padding: '2px 6px',
      borderRadius: '6px',
      boxShadow: '0 2px 6px rgba(34,197,94,0.4)',
      letterSpacing: '0.5px'
    }
  }, "NEW"));
});

// Over another player: what letting go will do
const SwapMark = ({
  k,
  label
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    position: 'absolute',
    inset: -3,
    borderRadius: 16 * k,
    border: '2px solid rgba(255,255,255,0.9)',
    pointerEvents: 'none',
    display: 'flex',
    justifyContent: 'center'
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    position: 'absolute',
    top: '100%',
    marginTop: '5px',
    whiteSpace: 'nowrap',
    background: 'rgba(6,13,26,0.92)',
    color: '#fff',
    fontSize: '11px',
    fontWeight: '700',
    padding: '4px 9px',
    borderRadius: '8px'
  }
}, label));

// How big cards are drawn: three fit across the ground, five fit along the bench
const useCardScale = (fieldRef, benchRef) => {
  const [k, setK] = useState(1);
  useLayoutEffect(() => {
    const measure = () => {
      const f = fieldRef.current ? fieldRef.current.offsetWidth : 0;
      const b = benchRef.current ? benchRef.current.offsetWidth : 0;
      if (!f || !b) return;
      const fit = Math.min(f / 545, (b - 150) / (5 * CARD_W));
      setK(Math.round(Math.max(0.76, Math.min(1.2, fit)) * 100) / 100);
    };
    measure();
    if (typeof ResizeObserver !== 'function') return;
    const ro = new ResizeObserver(measure);
    ro.observe(fieldRef.current);
    ro.observe(benchRef.current);
    return () => ro.disconnect();
  }, []);
  return k;
};

// One step of a spring (damping 1 = no overshoot; response = seconds to get there)
const springStep = (st, key, target, dt, damping, response) => {
  const w = 2 * Math.PI / response,
    vk = 'v' + key;
  for (let left = dt; left > 0; left -= 0.004) {
    const h = Math.min(0.004, left);
    st[vk] += (w * w * (target - st[key]) - 2 * damping * w * st[vk]) * h;
    st[key] += st[vk] * h;
  }
};

// Dragging cards (mouse, pen and touch): the card in the hand is the same card that lands.
// A press becomes a drag after a few pixels, so a click still opens the player's card. The card in
// the hand is moved by writing its transform directly; React only hears about a new landing spot.
//   findSpot(pointerX, pointerY, cardX, cardY, player) -> { key, ... } or null
//   land(spot, player, source) -> { x, y } centre to glide to, or null to fade away
const useCardDrag = ({
  k,
  findSpot,
  land
}) => {
  const [held, setHeld] = useState(null); // { player, source, dropping }
  const [spot, setSpot] = useState(null);
  const ghost = useRef(null);
  const press = useRef(null);
  const L = useRef(null); // the card in the hand: positions, speeds, where it's heading
  const fns = useRef({});
  fns.current = {
    k,
    findSpot,
    land
  };
  const paint = () => {
    const l = L.current;
    if (l && ghost.current) ghost.current.style.transform = `translate3d(${l.x}px, ${l.y}px, 0) translate(-50%, -50%) scale(${l.s})`;
  };
  const finish = () => {
    if (!L.current) return;
    cancelAnimationFrame(L.current.raf);
    L.current = null;
    document.documentElement.classList.remove('card-drag');
    setHeld(null);
    setSpot(null);
  };
  const tick = now => {
    const l = L.current;
    if (!l) return;
    const dt = Math.min(0.032, Math.max(0.001, (now - l.t) / 1000));
    l.t = now;
    if (l.to) {
      springStep(l, 'x', l.to.x, dt, l.damp, 0.32);
      springStep(l, 'y', l.to.y, dt, l.damp, 0.32);
      springStep(l, 's', l.to.s, dt, l.to.s === 1 ? 0.6 : 1, 0.3);
      paint();
      const still = Math.abs(l.x - l.to.x) < 0.3 && Math.abs(l.y - l.to.y) < 0.3 && Math.abs(l.s - l.to.s) < 0.002 && Math.abs(l.vx) + Math.abs(l.vy) < 8 && Math.abs(l.vs) < 0.05;
      if (still) {
        finish();
        return;
      }
    } else {
      // The grab point eases to a comfortable spot inside the card (only ever moves when picked up from the list)
      springStep(l, 'ox', l.tox, dt, 1, 0.28);
      springStep(l, 'oy', l.toy, dt, 1, 0.28);
      springStep(l, 's', 1.05, dt, 0.8, 0.3);
      l.x = l.px + l.ox;
      l.y = l.py + l.oy;
      paint();
    }
    l.raf = requestAnimationFrame(tick);
  };
  const look = () => {
    const l = L.current;
    const next = fns.current.findSpot(l.px, l.py, l.px + l.tox, l.py + l.toy, l.player);
    const changed = (next && next.key) !== (l.spot && l.spot.key);
    l.spot = next;
    if (changed) setSpot(next);
  };
  const begin = e => {
    const p = press.current,
      k = fns.current.k;
    const W = CARD_W * k,
      H = CARD_H * k;
    // Caught again while still gliding home? Carry on from where it is on screen.
    const flying = L.current && L.current.player.id === p.player.id ? {
      x: L.current.x,
      y: L.current.y,
      s: L.current.s
    } : null;
    if (L.current) finish();
    let cx = p.rect.left + p.rect.width / 2,
      cy = p.rect.top + p.rect.height / 2,
      s0 = 1;
    if (flying) {
      cx = flying.x;
      cy = flying.y;
      s0 = flying.s;
    } else if (p.source === 'list') {
      // Start exactly over the row's photo, at its size, so the row turns into the card
      const ph = p.el.querySelector('[data-photo]');
      const r = ph && ph.getBoundingClientRect();
      if (r && r.width) {
        s0 = r.width / (38 * k);
        cx = r.left + r.width / 2 - s0 * ((10 + 19) * k - W / 2);
      }
    }
    const ox = cx - p.x,
      oy = cy - p.y;
    const within = (v, m) => Math.max(-m, Math.min(m, v));
    L.current = {
      player: p.player,
      source: p.source,
      home: p.el,
      homeScale: p.source === 'list' ? s0 : 1,
      px: e.clientX,
      py: e.clientY,
      x: cx,
      y: cy,
      s: s0,
      vx: 0,
      vy: 0,
      vs: 0,
      ox,
      oy,
      vox: 0,
      voy: 0,
      tox: within(ox, W / 2 - 18 * k),
      toy: within(oy, H / 2 - 10 * k),
      trail: [],
      spot: null,
      to: null,
      damp: 1,
      t: performance.now()
    };
    if (REDUCED_MOTION) Object.assign(L.current, {
      ox: L.current.tox,
      oy: L.current.toy,
      s: 1.05
    });
    try {
      p.el.setPointerCapture(e.pointerId);
    } catch {}
    document.documentElement.classList.add('card-drag');
    setHeld({
      player: p.player,
      source: p.source,
      dropping: false
    });
    L.current.raf = requestAnimationFrame(tick);
  };
  const glide = to => {
    const l = L.current;
    l.to = to;
    const a = l.trail[0],
      b = l.trail[l.trail.length - 1];
    if (a && b && b.t > a.t && performance.now() - b.t < 60) {
      const cap = v => Math.max(-1800, Math.min(1800, v));
      l.vx = cap((b.x - a.x) / (b.t - a.t) * 1000);
      l.vy = cap((b.y - a.y) / (b.t - a.t) * 1000);
    }
    l.damp = Math.hypot(l.vx, l.vy) > 300 ? 0.85 : 1; // only a thrown card may overshoot
    document.documentElement.classList.remove('card-drag');
    setSpot(null);
    if (REDUCED_MOTION) {
      finish();
      return;
    }
    setHeld({
      player: l.player,
      source: l.source,
      dropping: true
    });
  };
  const goHome = () => {
    const l = L.current;
    if (!l.home.isConnected) {
      finish();
      return;
    }
    if (l.source === 'list') {
      const ph = l.home.querySelector('[data-photo]').getBoundingClientRect();
      const k = fns.current.k;
      glide({
        x: ph.left + ph.width / 2 - l.homeScale * (29 * k - CARD_W * k / 2),
        y: ph.top + ph.height / 2,
        s: l.homeScale
      });
    } else {
      const r = l.home.getBoundingClientRect();
      glide({
        x: r.left + r.width / 2,
        y: r.top + r.height / 2,
        s: 1
      });
    }
  };
  const fadeAway = () => {
    const el = ghost.current;
    cancelAnimationFrame(L.current.raf);
    document.documentElement.classList.remove('card-drag');
    setSpot(null);
    if (!el || !el.animate) {
      finish();
      return;
    }
    const mine = L.current,
      from = el.style.transform;
    mine.to = {
      x: mine.x,
      y: mine.y,
      s: mine.s
    };
    const done = () => {
      if (L.current === mine) finish();
    };
    const a = el.animate([{
      opacity: 1,
      transform: from
    }, {
      opacity: 0,
      transform: REDUCED_MOTION ? from : `${from} scale(0.92)`
    }], {
      duration: 160,
      easing: EASE_OUT,
      fill: 'forwards'
    });
    a.onfinish = done;
    a.oncancel = done;
  };
  const startPress = (e, player, source) => {
    if (e.button > 0 || press.current || L.current && !L.current.to) return;
    press.current = {
      id: e.pointerId,
      player,
      source,
      el: e.currentTarget,
      rect: e.currentTarget.getBoundingClientRect(),
      x: e.clientX,
      y: e.clientY,
      touch: e.pointerType === 'touch'
    };
  };
  useEffect(() => {
    const move = e => {
      const p = press.current;
      if (!p || e.pointerId !== p.id) return;
      if (!p.on) {
        const dx = e.clientX - p.x,
          dy = e.clientY - p.y;
        if (Math.hypot(dx, dy) < (p.touch ? 8 : 4)) return;
        if (p.touch && p.source === 'list' && Math.abs(dy) > Math.abs(dx) * 1.4) {
          press.current = null;
          return;
        } // scrolling the list
        p.on = true;
        begin(e);
      }
      const l = L.current;
      if (!l) {
        press.current = null;
        return;
      }
      l.px = e.clientX;
      l.py = e.clientY;
      l.trail.push({
        x: e.clientX,
        y: e.clientY,
        t: performance.now()
      });
      while (l.trail.length > 2 && performance.now() - l.trail[0].t > 80) l.trail.shift();
      look();
    };
    const up = e => {
      const p = press.current;
      if (!p || e.pointerId !== p.id) return;
      press.current = null;
      if (!p.on || !L.current) return;
      // This was a drag, so it isn't also a click
      const stop = ev => {
        ev.stopPropagation();
        ev.preventDefault();
      };
      window.addEventListener('click', stop, true);
      setTimeout(() => window.removeEventListener('click', stop, true), 40);
      const l = L.current;
      if (e.type === 'pointercancel' || !l.spot || l.spot.zone === 'list' && l.source === 'list') {
        goHome();
        return;
      }
      const at = fns.current.land(l.spot, l.player, l.source);
      if (at) glide({
        ...at,
        s: 1
      });else fadeAway();
    };
    const key = e => {
      if (e.key !== 'Escape' || !press.current || !press.current.on) return;
      e.stopPropagation();
      press.current = null;
      goHome();
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    window.addEventListener('keydown', key, true);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      window.removeEventListener('keydown', key, true);
      finish();
    };
  }, []);
  useLayoutEffect(paint);
  const layer = held && ReactDOM.createPortal(/*#__PURE__*/React.createElement("div", {
    ref: ghost,
    style: {
      position: 'fixed',
      left: 0,
      top: 0,
      zIndex: 2400,
      pointerEvents: 'none',
      willChange: 'transform'
    }
  }, /*#__PURE__*/React.createElement(MagnetCard, {
    player: held.player,
    k: k,
    lifted: !held.dropping
  })), document.body);
  return {
    held,
    spot,
    layer,
    startPress
  };
};

// AFL field — bird's-eye oval at true proportions (165m x 138m, 1m ≈ 3px)
const Field = () => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 480 560",
  preserveAspectRatio: "xMidYMid meet",
  style: {
    width: '100%',
    height: '100%'
  }
}, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("radialGradient", {
  id: "fieldGlow",
  cx: "50%",
  cy: "44%",
  r: "74%"
}, /*#__PURE__*/React.createElement("stop", {
  offset: "0%",
  stopColor: "rgba(255,255,255,0.09)"
}), /*#__PURE__*/React.createElement("stop", {
  offset: "55%",
  stopColor: "rgba(255,255,255,0.02)"
}), /*#__PURE__*/React.createElement("stop", {
  offset: "100%",
  stopColor: "rgba(0,0,0,0.32)"
})), /*#__PURE__*/React.createElement("radialGradient", {
  id: "towerGlow"
}, /*#__PURE__*/React.createElement("stop", {
  offset: "0%",
  stopColor: "rgba(255,255,235,0.28)"
}), /*#__PURE__*/React.createElement("stop", {
  offset: "45%",
  stopColor: "rgba(255,255,235,0.08)"
}), /*#__PURE__*/React.createElement("stop", {
  offset: "100%",
  stopColor: "rgba(255,255,235,0)"
})), /*#__PURE__*/React.createElement("clipPath", {
  id: "fieldClip"
}, /*#__PURE__*/React.createElement("ellipse", {
  cx: "240",
  cy: "280",
  rx: "206",
  ry: "246"
}))), /*#__PURE__*/React.createElement("ellipse", {
  cx: "240",
  cy: "280",
  rx: "231",
  ry: "271",
  fill: "none",
  stroke: "rgba(4,8,16,0.85)",
  strokeWidth: "15"
}), /*#__PURE__*/React.createElement("ellipse", {
  cx: "240",
  cy: "280",
  rx: "224",
  ry: "264",
  fill: "none",
  stroke: "rgba(148,163,184,0.10)",
  strokeWidth: "3"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "36",
  cy: "64",
  r: "46",
  fill: "url(#towerGlow)"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "444",
  cy: "64",
  r: "46",
  fill: "url(#towerGlow)"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "36",
  cy: "496",
  r: "46",
  fill: "url(#towerGlow)"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "444",
  cy: "496",
  r: "46",
  fill: "url(#towerGlow)"
}), [[36, 64], [444, 64], [36, 496], [444, 496]].map(([tx, ty], ti) => /*#__PURE__*/React.createElement("g", {
  key: ti
}, /*#__PURE__*/React.createElement("circle", {
  cx: tx - 5,
  cy: ty,
  r: "1.6",
  fill: "rgba(255,255,240,0.9)"
}), /*#__PURE__*/React.createElement("circle", {
  cx: tx,
  cy: ty - 4,
  r: "1.6",
  fill: "rgba(255,255,240,0.9)"
}), /*#__PURE__*/React.createElement("circle", {
  cx: tx + 5,
  cy: ty,
  r: "1.6",
  fill: "rgba(255,255,240,0.9)"
}))), /*#__PURE__*/React.createElement("ellipse", {
  cx: "240",
  cy: "280",
  rx: "222",
  ry: "262",
  fill: "#0f4a26"
}), [1, 0.875, 0.75, 0.625, 0.5, 0.375, 0.25, 0.125].map((f, bi) => /*#__PURE__*/React.createElement("ellipse", {
  key: bi,
  cx: "240",
  cy: "280",
  rx: 218 * f,
  ry: 258 * f,
  fill: bi % 2 === 0 ? '#1a7a3c' : '#1f8945'
})), /*#__PURE__*/React.createElement("ellipse", {
  cx: "240",
  cy: "280",
  rx: "218",
  ry: "258",
  fill: "url(#fieldGlow)"
}), /*#__PURE__*/React.createElement("ellipse", {
  cx: "240",
  cy: "280",
  rx: "208",
  ry: "248",
  fill: "none",
  stroke: "rgba(255,255,255,0.88)",
  strokeWidth: "2"
}), /*#__PURE__*/React.createElement("g", {
  clipPath: "url(#fieldClip)"
}, /*#__PURE__*/React.createElement("circle", {
  cx: "240",
  cy: "32",
  r: "150",
  fill: "none",
  stroke: "rgba(255,255,255,0.78)",
  strokeWidth: "2"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "240",
  cy: "528",
  r: "150",
  fill: "none",
  stroke: "rgba(255,255,255,0.78)",
  strokeWidth: "2"
})), [[134, 148], [346, 148], [134, 432], [346, 432]].map(([lx, ly], li) => /*#__PURE__*/React.createElement("text", {
  key: li,
  x: lx,
  y: ly,
  textAnchor: "middle",
  fill: "rgba(255,255,255,0.75)",
  fontSize: "15",
  fontWeight: "600",
  fontFamily: "Oswald, Inter, sans-serif",
  letterSpacing: "1"
}, "50")), /*#__PURE__*/React.createElement("rect", {
  x: "165",
  y: "205",
  width: "150",
  height: "150",
  fill: "none",
  stroke: "rgba(255,255,255,0.75)",
  strokeWidth: "2"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "240",
  cy: "280",
  r: "15",
  fill: "none",
  stroke: "rgba(255,255,255,0.8)",
  strokeWidth: "1.8"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "240",
  cy: "280",
  r: "4.5",
  fill: "none",
  stroke: "rgba(255,255,255,0.8)",
  strokeWidth: "1.5"
}), /*#__PURE__*/React.createElement("line", {
  x1: "225",
  y1: "280",
  x2: "255",
  y2: "280",
  stroke: "rgba(255,255,255,0.8)",
  strokeWidth: "1.5"
}), /*#__PURE__*/React.createElement("rect", {
  x: "230",
  y: "32",
  width: "20",
  height: "27",
  fill: "none",
  stroke: "rgba(255,255,255,0.78)",
  strokeWidth: "1.6"
}), /*#__PURE__*/React.createElement("line", {
  x1: "230",
  y1: "32",
  x2: "230",
  y2: "16",
  stroke: "#f5f5f5",
  strokeWidth: "3.5",
  strokeLinecap: "round"
}), /*#__PURE__*/React.createElement("line", {
  x1: "250",
  y1: "32",
  x2: "250",
  y2: "16",
  stroke: "#f5f5f5",
  strokeWidth: "3.5",
  strokeLinecap: "round"
}), /*#__PURE__*/React.createElement("line", {
  x1: "211",
  y1: "34",
  x2: "211",
  y2: "24",
  stroke: "rgba(245,245,245,0.7)",
  strokeWidth: "2.5",
  strokeLinecap: "round"
}), /*#__PURE__*/React.createElement("line", {
  x1: "269",
  y1: "34",
  x2: "269",
  y2: "24",
  stroke: "rgba(245,245,245,0.7)",
  strokeWidth: "2.5",
  strokeLinecap: "round"
}), /*#__PURE__*/React.createElement("rect", {
  x: "230",
  y: "501",
  width: "20",
  height: "27",
  fill: "none",
  stroke: "rgba(255,255,255,0.78)",
  strokeWidth: "1.6"
}), /*#__PURE__*/React.createElement("line", {
  x1: "230",
  y1: "528",
  x2: "230",
  y2: "544",
  stroke: "#f5f5f5",
  strokeWidth: "3.5",
  strokeLinecap: "round"
}), /*#__PURE__*/React.createElement("line", {
  x1: "250",
  y1: "528",
  x2: "250",
  y2: "544",
  stroke: "#f5f5f5",
  strokeWidth: "3.5",
  strokeLinecap: "round"
}), /*#__PURE__*/React.createElement("line", {
  x1: "211",
  y1: "526",
  x2: "211",
  y2: "536",
  stroke: "rgba(245,245,245,0.7)",
  strokeWidth: "2.5",
  strokeLinecap: "round"
}), /*#__PURE__*/React.createElement("line", {
  x1: "269",
  y1: "526",
  x2: "269",
  y2: "536",
  stroke: "rgba(245,245,245,0.7)",
  strokeWidth: "2.5",
  strokeLinecap: "round"
}), /*#__PURE__*/React.createElement("line", {
  x1: "33",
  y1: "252",
  x2: "23",
  y2: "252",
  stroke: "rgba(255,255,255,0.55)",
  strokeWidth: "2.5"
}), /*#__PURE__*/React.createElement("line", {
  x1: "33",
  y1: "308",
  x2: "23",
  y2: "308",
  stroke: "rgba(255,255,255,0.55)",
  strokeWidth: "2.5"
}));

// Position Labels
const PositionLabels = () => /*#__PURE__*/React.createElement("div", {
  style: {
    position: 'absolute',
    left: '-55px',
    top: 0,
    bottom: 0,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '6% 0'
  }
}, ['FB', 'HB', 'C', 'HF', 'FF'].map(label => /*#__PURE__*/React.createElement("div", {
  key: label,
  style: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: '14px',
    fontWeight: '800',
    letterSpacing: '2px',
    textShadow: '0 2px 4px rgba(0,0,0,0.5)'
  }
}, label)));

// Premium Sidebar
const Sidebar = ({
  sideRef,
  players,
  selected,
  heldId,
  removing,
  onPointerStart,
  onOpenCard,
  filter,
  setFilter,
  query,
  setQuery,
  fieldCount,
  interchangeCount
}) => {
  const totalSelected = fieldCount + interchangeCount;
  const isComplete = fieldCount === 18 && interchangeCount === 5;
  const searchRef = useRef(null);

  // '/' jumps to the search box, like most sites
  useEffect(() => {
    const key = e => {
      if (e.key === '/' && !isTyping(e.target) && searchRef.current) {
        e.preventDefault();
        searchRef.current.focus();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  const {
    comp,
    warnings
  } = teamBalance(selected, fieldCount);
  return /*#__PURE__*/React.createElement("div", {
    ref: sideRef,
    style: {
      width: '300px',
      height: '100%',
      position: 'relative',
      background: `linear-gradient(180deg, ${CARLTON_NAVY_LIGHT} 0%, ${CARLTON_NAVY} 50%, ${CARLTON_NAVY_DARK} 100%)`,
      borderLeft: '1px solid rgba(255,255,255,0.08)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 20,
      pointerEvents: 'none',
      background: 'rgba(6,13,26,0.82)',
      boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.35)',
      display: 'flex',
      justifyContent: 'center',
      color: '#fff',
      fontSize: '14px',
      fontWeight: '700',
      alignItems: 'flex-start',
      paddingTop: '196px',
      opacity: removing ? 1 : 0,
      transition: `opacity 150ms ${EASE_OUT}`
    }
  }, "Let go to take off the board"), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px',
      borderBottom: '1px solid rgba(255,255,255,0.08)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
      marginBottom: '18px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '52px',
      height: '52px',
      background: 'linear-gradient(145deg, #fff 0%, #e8e8e8 100%)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 12px rgba(0,0,0,0.3), inset 0 -2px 4px rgba(0,0,0,0.1)'
    }
  }, /*#__PURE__*/React.createElement(ClubLogo, {
    team: "Carlton",
    size: 40
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      color: '#fff',
      fontWeight: '800',
      fontSize: '20px',
      letterSpacing: '2px'
    }
  }, "CARLTON"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.5)',
      fontSize: '11px',
      fontWeight: '500',
      letterSpacing: '1px'
    }
  }, S_YEAR, " TEAM SELECTION"))), /*#__PURE__*/React.createElement(GlassCard, {
    style: {
      padding: '16px',
      marginBottom: '14px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '12px'
    }
  }, [{
    label: 'ON FIELD',
    value: fieldCount,
    target: 18,
    color: fieldCount === 18 ? '#22c55e' : '#3b82f6'
  }, {
    label: 'BENCH',
    value: interchangeCount,
    target: 5,
    color: interchangeCount === 5 ? '#22c55e' : '#f59e0b'
  }, {
    label: 'TOTAL',
    value: totalSelected,
    target: 23,
    color: isComplete ? '#22c55e' : 'rgba(255,255,255,0.7)'
  }].map((stat, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: stat.label
  }, i > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: '1px',
      background: 'rgba(255,255,255,0.08)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: stat.color,
      fontWeight: '800',
      fontSize: '24px'
    }
  }, stat.value), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.4)',
      fontSize: '9px',
      fontWeight: '700',
      letterSpacing: '1px'
    }
  }, stat.label))))), isComplete && /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'linear-gradient(90deg, rgba(34,197,94,0.15) 0%, rgba(34,197,94,0.25) 50%, rgba(34,197,94,0.15) 100%)',
      borderRadius: '8px',
      padding: '8px',
      textAlign: 'center',
      color: '#22c55e',
      fontSize: '11px',
      fontWeight: '700',
      border: '1px solid rgba(34,197,94,0.3)'
    }
  }, "\u2713 TEAM COMPLETE (18 + 5)"), comp && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: isComplete ? '10px' : 0,
      paddingTop: '10px',
      borderTop: '1px solid rgba(255,255,255,0.06)'
    }
  }, [['AVG AGE', comp.age.toFixed(1), 'Average age of the selected players'], ['AVG HT', `${Math.round(comp.height)}`, 'Average height (cm)'], ['TALLS', comp.talls, 'Non-midfielders 193cm or taller, rucks included'], ['RUCKS', comp.rucks, 'Players listed as rucks']].map(([label, v, tip]) => /*#__PURE__*/React.createElement("div", {
    key: label,
    title: tip,
    style: {
      textAlign: 'center',
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.85)',
      fontSize: '13px',
      fontWeight: '700'
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.35)',
      fontSize: '8px',
      fontWeight: '700',
      letterSpacing: '0.8px',
      marginTop: '1px'
    }
  }, label)))), warnings.map(w => /*#__PURE__*/React.createElement("div", {
    key: w,
    style: {
      marginTop: '8px',
      padding: '6px 9px',
      background: 'rgba(251,191,36,0.1)',
      border: '1px solid rgba(251,191,36,0.25)',
      borderRadius: '7px',
      color: '#fbbf24',
      fontSize: '10.5px',
      fontWeight: '700',
      display: 'flex',
      alignItems: 'center',
      gap: '7px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '6px',
      height: '6px',
      borderRadius: '50%',
      background: '#fbbf24',
      flexShrink: 0
    }
  }), w))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '5px'
    }
  }, ['ALL', 'DEF', 'MID', 'RCK', 'FWD'].map(pos => {
    const key = pos === 'RCK' ? 'RUCK' : pos;
    return /*#__PURE__*/React.createElement("button", {
      key: pos,
      onClick: () => setFilter(key),
      style: {
        flex: 1,
        padding: '10px 4px',
        background: filter === key ? 'linear-gradient(135deg, #fff 0%, #e8e8e8 100%)' : 'rgba(255,255,255,0.05)',
        color: filter === key ? CARLTON_NAVY : 'rgba(255,255,255,0.4)',
        border: filter === key ? 'none' : '1px solid rgba(255,255,255,0.08)',
        borderRadius: '8px',
        fontSize: '10px',
        fontWeight: '700',
        cursor: 'pointer',
        transition: BTN_T,
        boxShadow: filter === key ? '0 2px 8px rgba(0,0,0,0.2)' : 'none'
      }
    }, pos);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginTop: '10px'
    }
  }, /*#__PURE__*/React.createElement("input", {
    ref: searchRef,
    value: query,
    onChange: e => setQuery(e.target.value),
    onKeyDown: e => {
      if (e.key === 'Escape') {
        setQuery('');
        e.currentTarget.blur();
      }
    },
    onFocus: e => {
      e.currentTarget.style.borderColor = 'rgba(96,165,250,0.6)';
    },
    onBlur: e => {
      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
    },
    placeholder: "Find a player or number",
    spellCheck: false,
    style: {
      width: '100%',
      padding: '9px 34px 9px 12px',
      background: 'rgba(255,255,255,0.05)',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: '8px',
      color: '#fff',
      fontSize: '12px',
      fontWeight: '500',
      fontFamily: 'Inter, sans-serif',
      outline: 'none',
      transition: 'border-color 0.15s ease'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: '6px',
      top: 0,
      bottom: 0,
      display: 'flex',
      alignItems: 'center'
    }
  }, query ? /*#__PURE__*/React.createElement("button", {
    onClick: () => setQuery(''),
    title: "Clear search (Esc)",
    style: {
      width: '22px',
      height: '22px',
      borderRadius: '6px',
      border: 'none',
      background: 'rgba(255,255,255,0.08)',
      color: 'rgba(255,255,255,0.6)',
      fontSize: '11px',
      cursor: 'pointer'
    }
  }, "\u2715") : /*#__PURE__*/React.createElement("span", {
    title: "Press / to search",
    style: {
      padding: '1px 7px',
      borderRadius: '5px',
      border: '1px solid rgba(255,255,255,0.12)',
      color: 'rgba(255,255,255,0.3)',
      fontSize: '10px',
      fontWeight: '700'
    }
  }, "/")))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto',
      padding: '10px'
    }
  }, players.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.3)',
      fontSize: '12px',
      textAlign: 'center',
      padding: '40px 20px'
    }
  }, query.trim() ? `No available player matches “${query.trim()}”` : filter === 'ALL' ? 'All players on field!' : `No ${filter} available`) : players.map(player => {
    return /*#__PURE__*/React.createElement("div", {
      key: player.id,
      onPointerDown: e => onPointerStart(e, player, 'list'),
      onClick: e => onOpenCard && onOpenCard(e, player),
      className: "side-row",
      style: {
        borderRadius: '12px',
        padding: '12px 14px',
        marginBottom: '8px',
        cursor: 'grab',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        touchAction: 'pan-y',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        opacity: heldId === player.id ? 0.3 : 1
      }
    }, /*#__PURE__*/React.createElement(PlayerPhoto, {
      player: player,
      size: 44
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        color: '#fff',
        fontWeight: '600',
        fontSize: '23px',
        fontFamily: "'Oswald', 'Inter', sans-serif",
        lineHeight: 1,
        letterSpacing: '0.5px',
        textShadow: '0 2px 5px rgba(0,0,0,0.55)',
        minWidth: '26px',
        textAlign: 'center',
        flexShrink: 0
      }
    }, numLabel(player)), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: '#fff',
        fontSize: '14px',
        fontWeight: '700',
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, player.name), player.captain && /*#__PURE__*/React.createElement("span", {
      style: {
        color: '#fbbf24',
        fontSize: '12px'
      }
    }, "\xA9"), player.recruit && /*#__PURE__*/React.createElement("span", {
      style: {
        background: 'rgba(34,197,94,0.2)',
        color: '#22c55e',
        fontSize: '8px',
        fontWeight: '700',
        padding: '2px 5px',
        borderRadius: '4px'
      }
    }, "NEW")), /*#__PURE__*/React.createElement("div", {
      style: {
        color: 'rgba(255,255,255,0.4)',
        fontSize: '11px',
        marginTop: '2px'
      }
    }, player.height, "cm \u2022 ", ageLabel(player.dob, 'yo'))));
  })));
};
const POS_NAMES = {
  DEF: 'Defender',
  MID: 'Midfielder',
  RUCK: 'Ruck',
  FWD: 'Forward'
};

// This season's numbers for the player card, or last season's before the first bounce
const seasonSummary = (player, votes) => {
  let year = S_YEAR,
    stats = S_STATS;
  if (!Object.keys(stats).length && SEASONS[S_YEAR - 1]) {
    year = S_YEAR - 1;
    stats = SEASONS[year].stats;
  }
  const games = Object.entries(stats).map(([r, rd]) => ({
    r,
    opp: rd.opponent,
    rec: rd.players.find(x => x.name === player.name)
  })).filter(g => g.rec);
  let bf = votes;
  if (year !== S_YEAR) {
    try {
      bf = JSON.parse(localStorage.getItem(`carlton-bf-${year}`)) || {};
    } catch {
      bf = {};
    }
  }
  const pv = Object.values(bf[player.id] || {}).filter(v => v !== undefined && v !== null);
  const avgOf = k => games.reduce((s, g) => s + (g.rec[k] || 0), 0) / games.length;
  return {
    year,
    games,
    rating: games.length ? avgOf('rating') : null,
    disp: games.length ? avgOf('d') : null,
    goals: games.reduce((s, g) => s + (g.rec.g || 0), 0),
    votes: pv.length ? pv.reduce((s, v) => s + v, 0) : null
  };
};

// Who they are and how their season's going: shared by the desktop card and the mobile sheet
const PlayerSummary = ({
  player,
  votes
}) => {
  const s = seasonSummary(player, votes);
  const vals = s.games.map(g => g.rec.rating);
  const SW = 276,
    SH = 46;
  const hi = Math.max(1, ...vals),
    lo = Math.min(0, ...vals);
  const sx = i => vals.length === 1 ? SW / 2 : 4 + i * (SW - 8) / (vals.length - 1);
  const sy = v => 5 + (1 - (v - lo) / (hi - lo)) * (SH - 10);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      paddingRight: '24px'
    }
  }, /*#__PURE__*/React.createElement(PlayerPhoto, {
    player: player,
    size: 52
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#fff',
      fontWeight: '600',
      fontSize: '32px',
      fontFamily: "'Oswald', 'Inter', sans-serif",
      lineHeight: 1,
      textShadow: '0 2px 5px rgba(0,0,0,0.55)',
      minWidth: '30px',
      textAlign: 'center'
    }
  }, numLabel(player)), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: '15px',
      fontWeight: '800',
      lineHeight: 1.2,
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      flexWrap: 'wrap'
    }
  }, player.name, player.captain && /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
      color: '#000',
      fontSize: '9px',
      fontWeight: '900',
      padding: '2px 6px',
      borderRadius: '5px'
    }
  }, "CAPTAIN"), player.recruit && /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'rgba(34,197,94,0.2)',
      color: '#22c55e',
      fontSize: '9px',
      fontWeight: '700',
      padding: '2px 6px',
      borderRadius: '5px'
    }
  }, "NEW")), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.5)',
      fontSize: '11px',
      marginTop: '3px'
    }
  }, POS_NAMES[player.position] || player.position, " \u2022 ", player.height, "cm \u2022 ", ageLabel(player.dob)))), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '14px 0 8px',
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'rgba(255,255,255,0.45)',
      fontSize: '9px',
      fontWeight: '800',
      letterSpacing: '1.5px'
    }
  }, s.year, " SEASON"), s.year !== S_YEAR && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'rgba(255,255,255,0.3)',
      fontSize: '9.5px'
    }
  }, "no ", S_YEAR, " games yet")), s.games.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.4)',
      fontSize: '11.5px',
      padding: '6px 0 4px'
    }
  }, player.recruit ? `No Carlton games yet: recruited ${S_YEAR > s.year ? 'for ' + S_YEAR : 'this season'}.` : `No senior games in ${s.year}.`) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '6px'
    }
  }, [['GAMES', s.games.length], ['RATING', s.rating.toFixed(1)], ['DISP', s.disp.toFixed(1)], ['GOALS', s.goals]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      flex: 1,
      textAlign: 'center',
      background: 'rgba(255,255,255,0.05)',
      borderRadius: '8px',
      padding: '7px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: '17px',
      fontWeight: '600',
      fontFamily: "'Oswald', 'Inter', sans-serif"
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.38)',
      fontSize: '8px',
      fontWeight: '700',
      letterSpacing: '0.8px'
    }
  }, l)))), /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.3)',
      fontSize: '9px',
      fontWeight: '600',
      margin: '10px 0 2px'
    }
  }, "Wheelo rating by game"), /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${SW} ${SH}`,
    style: {
      width: '100%',
      display: 'block'
    }
  }, lo < 0 && /*#__PURE__*/React.createElement("line", {
    x1: "0",
    x2: SW,
    y1: sy(0),
    y2: sy(0),
    stroke: "rgba(255,255,255,0.12)",
    strokeWidth: "1"
  }), vals.length > 1 && /*#__PURE__*/React.createElement("polyline", {
    points: vals.map((v, i) => `${sx(i)},${sy(v)}`).join(' '),
    fill: "none",
    stroke: "#60a5fa",
    strokeWidth: "1.8",
    strokeLinejoin: "round",
    strokeLinecap: "round"
  }), s.games.map((g, i) => /*#__PURE__*/React.createElement("circle", {
    key: g.r,
    cx: sx(i),
    cy: sy(g.rec.rating),
    r: "2.4",
    fill: "#60a5fa"
  }, /*#__PURE__*/React.createElement("title", null, `${g.r} v ${g.opp}: ${g.rec.rating.toFixed(1)}`)))), s.votes !== null && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '8px',
      color: 'rgba(255,255,255,0.55)',
      fontSize: '11px'
    }
  }, "Your B&F votes: ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#fbbf24',
      fontWeight: '800'
    }
  }, s.votes))));
};

// Click a magnet, bench card or list row: the summary plus quick moves
const PlayerCard = ({
  player,
  rect,
  votes,
  status,
  benchFull,
  onClose,
  onBench,
  onRemove
}) => {
  const ref = useRef(null);
  const [pos, setPos] = useState({
    left: -9999,
    top: 0
  });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const w = el.offsetWidth,
      h = el.offsetHeight,
      gap = 12,
      pad = 8;
    let left = rect.right + gap;
    if (left + w > window.innerWidth - pad) left = rect.left - w - gap;
    left = Math.max(pad, Math.min(window.innerWidth - w - pad, left));
    const top = Math.max(pad, Math.min(window.innerHeight - h - pad, rect.top));
    // Origin-aware: it scales in from the side facing what was clicked, at that height
    const originX = left < rect.left ? w : 0;
    const originY = Math.round(Math.max(0, Math.min(h, rect.top + rect.height / 2 - top)));
    setPos({
      left,
      top,
      origin: `${originX}px ${originY}px`
    });
  }, [rect, player.id]);
  useEffect(() => {
    const down = e => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    const key = e => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', down, true);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('mousedown', down, true);
      document.removeEventListener('keydown', key);
    };
  }, [onClose]);
  const actionBtn = (label, onClick, tone, disabled) => /*#__PURE__*/React.createElement("button", {
    key: label,
    onClick: onClick,
    disabled: disabled,
    style: {
      flex: 1,
      padding: '8px 6px',
      borderRadius: '8px',
      background: tone === 'red' ? 'rgba(239,68,68,0.1)' : 'rgba(255,255,255,0.07)',
      border: `1px solid ${tone === 'red' ? 'rgba(239,68,68,0.28)' : 'rgba(255,255,255,0.12)'}`,
      color: tone === 'red' ? '#f87171' : '#fff',
      fontSize: '11px',
      fontWeight: '700',
      cursor: disabled ? 'default' : 'pointer',
      opacity: disabled ? 0.35 : 1
    }
  }, label);
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      position: 'fixed',
      left: pos.left,
      top: pos.top,
      width: '304px',
      zIndex: 3000,
      background: `linear-gradient(160deg, ${CARLTON_NAVY_LIGHT} 0%, ${CARLTON_NAVY} 55%, ${CARLTON_NAVY_DARK} 100%)`,
      border: '1px solid rgba(255,255,255,0.14)',
      borderRadius: '16px',
      boxShadow: '0 24px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)',
      padding: '14px',
      animation: `pop-in 150ms ${EASE_OUT}`,
      transformOrigin: pos.origin || 'center'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    title: "Close (Esc)",
    style: {
      position: 'absolute',
      top: '10px',
      right: '10px',
      width: '24px',
      height: '24px',
      borderRadius: '7px',
      border: 'none',
      background: 'rgba(255,255,255,0.06)',
      color: 'rgba(255,255,255,0.5)',
      fontSize: '11px',
      cursor: 'pointer'
    }
  }, "\u2715"), /*#__PURE__*/React.createElement(PlayerSummary, {
    player: player,
    votes: votes
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '6px',
      marginTop: '14px'
    }
  }, status === 'field' && actionBtn('Move to bench', onBench, null, benchFull), status === 'none' && actionBtn(benchFull ? 'Bench is full' : 'Add to bench', onBench, null, benchFull), status !== 'none' && actionBtn('Remove from board', onRemove, 'red')));
};

// ---- Shared by the desktop board and the mobile app ----

const SEED_VERSION = '2';
const loadJSON = key => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
};
// Wheelo ratings: bundled seed rounds are written once per SEED_VERSION;
// after that, user-imported data is never clobbered on load.
const loadRatings = () => {
  try {
    const saved = localStorage.getItem(`carlton-wheelo-${S_YEAR}`);
    if (!saved) return S_SEEDS();
    const parsed = JSON.parse(saved);
    const seeds = S_SEEDS();
    let storedVer = null;
    try {
      storedVer = localStorage.getItem(S_SEED_KEY);
    } catch {}
    if (storedVer !== SEED_VERSION) {
      Object.keys(seeds).forEach(r => {
        parsed[r] = seeds[r];
      });
      try {
        localStorage.setItem(S_SEED_KEY, SEED_VERSION);
      } catch {}
    } else {
      Object.keys(seeds).forEach(r => {
        if (!parsed[r]) parsed[r] = seeds[r];
      });
    }
    return parsed;
  } catch {
    return S_SEEDS();
  }
};

// Undo toast (clear, remove). ⌘Z/Ctrl+Z undoes while it's showing. Built on the rules behind
// Emil Kowalski's Sonner: transitions rather than keyframes so it can be interrupted; it leaves
// the way it came (up from the bottom, swipe down to dismiss); out faster than in; and the
// timer pauses while the app is in the background.
const TOAST_MS = 8000;
const useUndoToast = () => {
  const [toast, setToast] = useState(null);
  const timer = useRef(null),
    gone = useRef(null),
    left = useRef(0),
    since = useRef(0);
  const live = useRef(null);
  live.current = toast;
  // instant = no exit animation, for the keyboard (keyboard actions never animate)
  const dismiss = instant => {
    clearTimeout(timer.current);
    clearTimeout(gone.current);
    if (instant === true) {
      setToast(null);
      return;
    }
    setToast(t => t ? {
      ...t,
      leaving: true
    } : t);
    gone.current = setTimeout(() => setToast(null), 220);
  };
  const arm = ms => {
    clearTimeout(timer.current);
    left.current = ms;
    since.current = Date.now();
    timer.current = setTimeout(dismiss, ms);
  };
  const showToast = (msg, undo) => {
    clearTimeout(gone.current);
    setToast({
      msg,
      undo,
      id: Date.now()
    });
    arm(TOAST_MS);
  };
  const runUndo = instant => {
    if (toast && toast.undo && !toast.leaving) toast.undo();
    dismiss(instant === true);
  };
  useEffect(() => {
    if (!toast || !toast.undo || toast.leaving) return;
    const key = e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !isTyping(e.target)) {
        e.preventDefault();
        runUndo(true);
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [toast]);
  useEffect(() => {
    const vis = () => {
      if (!live.current || live.current.leaving) return;
      if (document.visibilityState === 'hidden') {
        clearTimeout(timer.current);
        left.current = Math.max(2000, left.current - (Date.now() - since.current));
      } else arm(left.current);
    };
    document.addEventListener('visibilitychange', vis);
    return () => {
      document.removeEventListener('visibilitychange', vis);
      clearTimeout(timer.current);
      clearTimeout(gone.current);
    };
  }, []);
  return {
    toast,
    showToast,
    runUndo,
    dismissToast: dismiss
  };
};
const TOAST_IN = 'transform 400ms ease, opacity 400ms ease';
const TOAST_OUT = `transform 200ms ${EASE_OUT}, opacity 200ms ease`;
const ToastPill = ({
  toast,
  onUndo,
  onDismiss,
  big
}) => {
  const ref = useRef(null);
  const drag = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const r = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(r);
  }, []);
  const out = !shown || !!toast.leaving;
  const transition = toast.leaving ? TOAST_OUT : TOAST_IN;

  // Swipe down to dismiss. The pill follows the finger directly (no React state per move);
  // a short flick is enough (speed, not just distance); upwards it resists rather than stops.
  const down = e => {
    if (drag.current || toast.leaving || e.target.closest('button')) return; // one finger at a time
    drag.current = {
      id: e.pointerId,
      y: e.clientY,
      t: Date.now(),
      dy: 0
    };
    ref.current.style.transition = 'none';
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };
  const move = e => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    const raw = e.clientY - d.y;
    d.dy = raw >= 0 ? raw : -Math.pow(-raw, 0.6);
    ref.current.style.transform = `translateY(${d.dy}px)`;
  };
  const up = e => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    drag.current = null;
    const speed = Math.abs(d.dy) / Math.max(1, Date.now() - d.t);
    ref.current.style.transition = transition;
    if (d.dy > 4 && (d.dy >= 36 || speed > 0.11) && onDismiss) onDismiss();else ref.current.style.transform = 'translateY(0)';
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    onPointerDown: down,
    onPointerMove: move,
    onPointerUp: up,
    onPointerCancel: up,
    style: {
      pointerEvents: toast.leaving ? 'none' : 'auto',
      touchAction: 'none',
      transform: out && !REDUCED_MOTION ? 'translateY(calc(100% + 24px))' : 'translateY(0)',
      opacity: out ? 0 : 1,
      transition,
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
      padding: big ? '10px 10px 10px 18px' : '9px 10px 9px 16px',
      background: 'rgba(13,28,54,0.97)',
      border: '1px solid rgba(255,255,255,0.16)',
      borderRadius: big ? '14px' : '12px',
      boxShadow: '0 16px 40px rgba(0,0,0,0.55)',
      color: '#fff',
      fontSize: big ? '15px' : '12.5px',
      fontWeight: '600'
    }
  }, toast.msg, toast.undo && /*#__PURE__*/React.createElement("button", {
    onClick: onUndo,
    title: "Undo (\u2318Z)",
    style: {
      padding: big ? '8px 14px' : '6px 12px',
      borderRadius: '8px',
      cursor: 'pointer',
      background: 'rgba(96,165,250,0.15)',
      border: '1px solid rgba(96,165,250,0.35)',
      color: '#60a5fa',
      fontSize: big ? '15px' : '12px',
      fontWeight: '800'
    }
  }, "Undo"));
};

// Team balance: talls = non-midfielders 193cm+ (rucks included)
const teamBalance = (selected, fieldCount) => {
  const avg = xs => xs.reduce((s, x) => s + x, 0) / xs.length;
  const comp = selected.length ? {
    age: avg(selected.map(p => calculateAge(p.dob)).filter(a => a !== null)),
    height: avg(selected.map(p => p.height)),
    talls: selected.filter(p => p.height >= 193 && p.position !== 'MID').length,
    rucks: selected.filter(p => p.position === 'RUCK').length
  } : null;
  const warnings = [];
  if (fieldCount > 18) warnings.push(`${fieldCount} on the field (max 18)`);
  if (comp && selected.length >= 18 && comp.rucks === 0) warnings.push('No ruck selected');
  if (comp && comp.rucks >= 3) warnings.push(`${comp.rucks} rucks selected`);
  if (comp && comp.talls >= 9) warnings.push(`${comp.talls} talls: top-heavy`);
  return {
    comp,
    warnings
  };
};

// Named team-sheet slots. x/y are board percentages (FB end at the top), so a team picked
// on the phone lands sensibly on the magnet board and vice versa. Followers sit just above
// the centre line on the board but are listed last, the way team sheets read.
const TEAM_LINES = [{
  key: 'B',
  label: 'BACKS',
  short: 'B',
  slots: [{
    key: 'LBP',
    pos: 'BP',
    x: 15,
    y: 10
  }, {
    key: 'FB',
    pos: 'FB',
    x: 50,
    y: 8
  }, {
    key: 'RBP',
    pos: 'BP',
    x: 85,
    y: 10
  }]
}, {
  key: 'HB',
  label: 'HALF BACKS',
  short: 'HB',
  slots: [{
    key: 'LHB',
    pos: 'HBF',
    x: 13,
    y: 26
  }, {
    key: 'CHB',
    pos: 'CHB',
    x: 50,
    y: 24
  }, {
    key: 'RHB',
    pos: 'HBF',
    x: 87,
    y: 26
  }]
}, {
  key: 'C',
  label: 'CENTRES',
  short: 'C',
  slots: [{
    key: 'LW',
    pos: 'W',
    x: 11,
    y: 50
  }, {
    key: 'C',
    pos: 'C',
    x: 34,
    y: 63.4
  }, {
    key: 'RW',
    pos: 'W',
    x: 89,
    y: 50
  }]
}, {
  key: 'HF',
  label: 'HALF FORWARDS',
  short: 'HF',
  slots: [{
    key: 'LHF',
    pos: 'HFF',
    x: 13,
    y: 74
  }, {
    key: 'CHF',
    pos: 'CHF',
    x: 50,
    y: 76
  }, {
    key: 'RHF',
    pos: 'HFF',
    x: 87,
    y: 74
  }]
}, {
  key: 'F',
  label: 'FORWARDS',
  short: 'F',
  slots: [{
    key: 'LFP',
    pos: 'FP',
    x: 15,
    y: 90
  }, {
    key: 'FF',
    pos: 'FF',
    x: 50,
    y: 92
  }, {
    key: 'RFP',
    pos: 'FP',
    x: 85,
    y: 90
  }]
}, {
  key: 'FOL',
  label: 'FOLLOWERS',
  short: 'FOL',
  slots: [{
    key: 'R',
    pos: 'R',
    x: 34,
    y: 36.6
  }, {
    key: 'RR',
    pos: 'RR',
    x: 66,
    y: 36.6
  }, {
    key: 'ROV',
    pos: 'ROV',
    x: 66,
    y: 63.4
  }]
}];
const TEAM_SLOTS = TEAM_LINES.flatMap(l => l.slots);
// Ruck on the top-left corner of the centre square, the mids on the other three (8 Dec 2026).
// Saved boards with players still on the old midfield spots move with them.
const OLD_SPOTS = {
  '50,39': 'R',
  '19,41': 'RR',
  '17,41': 'RR',
  '81,41': 'ROV',
  '83,41': 'ROV',
  '50,57': 'C',
  '11,56': 'LW',
  '89,56': 'RW'
};
const loadBoard = () => {
  const b = loadJSON(`carlton-board-${S_YEAR}`);
  Object.values(b).forEach(p => {
    const key = !p.isInterchange && OLD_SPOTS[`${p.x},${p.y}`];
    const to = key && TEAM_SLOTS.find(s => s.key === key);
    if (to) {
      p.x = to.x;
      p.y = to.y;
    }
  });
  return b;
};
const BENCH_SIZE = 5;
const playerById = id => S_PLAYERS.find(p => p.id === id);
const surname = p => p.name.split(' ').slice(1).join(' ') || p.name;

// Board -> named slots: each field magnet takes the nearest free slot, closest pairs first.
// More than 18 on the field (possible on the desktop board) leaves the rest in `extra`.
const slotsFromBoard = board => {
  const field = Object.entries(board).filter(([id, p]) => !p.isInterchange && playerById(+id)).map(([id, p]) => ({
    id: +id,
    x: p.x,
    y: p.y
  }));
  const pairs = [];
  field.forEach(f => TEAM_SLOTS.forEach(s => pairs.push([Math.hypot(f.x - s.x, (f.y - s.y) * 1.17), f.id, s.key])));
  pairs.sort((a, b) => a[0] - b[0]);
  const slots = {},
    placed = new Set();
  pairs.forEach(([, id, key]) => {
    if (!slots[key] && !placed.has(id)) {
      slots[key] = id;
      placed.add(id);
    }
  });
  const bench = Array.from({
    length: BENCH_SIZE
  }, (_, i) => {
    const hit = Object.entries(board).find(([id, p]) => p.isInterchange && p.slot === i && playerById(+id));
    return hit ? +hit[0] : null;
  });
  return {
    slots,
    bench,
    extra: field.filter(f => !placed.has(f.id)).map(f => f.id)
  };
};

// Named slots -> board, snapping everyone to their slot's spot on the ground
const boardFromSlots = ({
  slots,
  bench,
  extra
}, prev) => {
  const b = {};
  TEAM_SLOTS.forEach(s => {
    if (slots[s.key]) b[slots[s.key]] = {
      x: s.x,
      y: s.y
    };
  });
  bench.forEach((id, i) => {
    if (id) b[id] = {
      isInterchange: true,
      slot: i
    };
  });
  extra.forEach(id => {
    if (prev[id]) b[id] = prev[id];
  });
  return b;
};
const teamSheetLines = board => {
  const {
    slots,
    bench,
    extra
  } = slotsFromBoard(board);
  return {
    lines: TEAM_LINES.map(l => ({
      label: l.label,
      short: l.short,
      players: l.slots.map(s => playerById(slots[s.key])).filter(Boolean)
    })),
    bench: bench.map(playerById).filter(Boolean),
    extra: extra.map(playerById).filter(Boolean)
  };
};

// 'B: Saad, Weitering, Newman' etc., for pasting into a group chat
const teamText = board => {
  const {
    lines,
    bench
  } = teamSheetLines(board);
  const nm = p => surname(p) + (p.captain ? ' (c)' : '');
  return [`Carlton ${S_YEAR}: my best 23`, ...lines.filter(l => l.players.length).map(l => `${l.short}: ${l.players.map(nm).join(', ')}`), bench.length ? `I/C: ${bench.map(nm).join(', ')}` : null].filter(Boolean).join('\n');
};
const downloadBlob = (blob, name) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
const drawTeamSheet = (lines, benchPlayers) => {
  const W = 1000,
    H = 340 + lines.length * 130 + (benchPlayers.length ? 170 : 60);
  const scale = 2;
  const cv = document.createElement('canvas');
  cv.width = W * scale;
  cv.height = H * scale;
  const ctx = cv.getContext('2d');
  ctx.scale(scale, scale);
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0b1729');
  bg.addColorStop(1, '#04080f');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, W - 48, H - 48);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 48px Oswald, Inter, sans-serif';
  ctx.fillText('C A R L T O N', W / 2, 112);
  ctx.font = '700 19px Inter, sans-serif';
  ctx.fillStyle = '#60a5fa';
  ctx.fillText(`${String(S_YEAR).split('').join(' ')}   T E A M   S H E E T`, W / 2, 148);
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.moveTo(90, 180);
  ctx.lineTo(W - 90, 180);
  ctx.stroke();
  const drawPlayer = (pl, cx, cy) => {
    const num = String(numLabel(pl));
    const name = pl.name + (pl.captain ? ' (c)' : '');
    ctx.font = '600 23px Oswald, Inter, sans-serif';
    const numW = ctx.measureText(num).width;
    ctx.font = '700 21px Inter, sans-serif';
    const nameW = ctx.measureText(name).width;
    const gap = 9;
    let x = cx - (numW + gap + nameW) / 2;
    ctx.textAlign = 'left';
    ctx.font = '600 23px Oswald, Inter, sans-serif';
    ctx.fillStyle = '#60a5fa';
    ctx.fillText(num, x, cy);
    ctx.font = '700 21px Inter, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(name, x + numW + gap, cy);
    ctx.textAlign = 'center';
  };
  let y = 245;
  lines.forEach(line => {
    ctx.font = '800 13px Inter, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.fillText(line.label.split('').join(' '), W / 2, y);
    const cols = line.players.length;
    line.players.forEach((pl, i) => {
      const cx = W * (i + 1) / (cols + 1);
      drawPlayer(pl, cx, y + 42);
    });
    y += 130;
  });
  if (benchPlayers.length) {
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.beginPath();
    ctx.moveTo(90, y - 20);
    ctx.lineTo(W - 90, y - 20);
    ctx.stroke();
    ctx.font = '800 13px Inter, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.fillText('I N T E R C H A N G E', W / 2, y + 18);
    benchPlayers.forEach((pl, i) => {
      const cx = W * (i + 1) / (benchPlayers.length + 1);
      drawPlayer(pl, cx, y + 62);
    });
    y += 110;
  }
  ctx.font = '600 12px Inter, sans-serif';
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.fillText(new Date().toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }), W / 2, H - 44);
  return cv;
};

// Team-sheet PNG. Lines come from the named slots, so followers around the centre square
// are labelled followers (the old top-to-bottom split called them half forwards).
// share=true uses the phone's share sheet where it takes files, else it downloads.
const saveTeamSheet = (board, share) => {
  const {
    lines,
    bench
  } = teamSheetLines(board);
  const drawn = lines.filter(l => l.players.length);
  if (!drawn.length && !bench.length) {
    alert('Pick some players first — the team sheet is built from your selection.');
    return;
  }
  const cv = drawTeamSheet(drawn, bench);
  const name = `carlton-team-sheet-${new Date().toISOString().slice(0, 10)}.png`;
  // Built synchronously so navigator.share still counts as part of the tap (Safari insists)
  const bin = atob(cv.toDataURL('image/png').split(',')[1]);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const blob = new Blob([bytes], {
    type: 'image/png'
  });
  const file = typeof File === 'function' ? new File([blob], name, {
    type: 'image/png'
  }) : null;
  if (share && file && navigator.canShare && navigator.canShare({
    files: [file]
  })) {
    navigator.share({
      files: [file],
      title: `Carlton ${S_YEAR} team`
    }).catch(err => {
      if (!err || err.name !== 'AbortError') downloadBlob(blob, name);
    });
    return;
  }
  downloadBlob(blob, name);
};

// v2 backs up every season (v1 only saved the one on screen, so backing up from 2027
// silently skipped 2026's votes). Top-level votes/ratings/board stay as v1 had them.
const downloadBackup = current => {
  const read = key => {
    try {
      return JSON.parse(localStorage.getItem(key)) || {};
    } catch {
      return {};
    }
  };
  const seasons = {};
  Object.keys(SEASONS).forEach(y => {
    seasons[y] = String(S_YEAR) === y ? current : {
      votes: read(`carlton-bf-${y}`),
      ratings: read(`carlton-wheelo-${y}`),
      board: read(`carlton-board-${y}`)
    };
  });
  const data = {
    app: 'carlton-magnetboard',
    version: 2,
    exported: new Date().toISOString(),
    season: S_YEAR,
    votes: current.votes,
    ratings: current.ratings,
    board: current.board,
    seasons
  };
  downloadBlob(new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json'
  }), `carlton-backup-${new Date().toISOString().slice(0, 10)}.json`);
};

// File-input change handler. applyHere(d) loads the on-screen season's part into state.
const restoreBackupFile = (e, applyHere) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    let data;
    try {
      data = JSON.parse(reader.result);
      if (!data || !data.votes && !data.ratings && !data.board && !data.seasons) throw new Error('empty');
    } catch {
      alert('Could not read that file — expected a Carlton magnetboard backup (.json).');
      return;
    }
    const when = data.exported ? new Date(data.exported).toLocaleDateString('en-AU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }) : 'unknown date';
    if (data.seasons) {
      const years = Object.keys(data.seasons).filter(y => SEASONS[y]);
      if (!confirm(`Restore votes, ratings and boards for ${years.join(' and ')} from this backup (saved ${when})?\n\nThis replaces what's currently saved in this browser for those seasons.`)) return;
      years.forEach(y => {
        const d = data.seasons[y];
        if (y === String(S_YEAR)) {
          applyHere(d);
          return;
        }
        try {
          if (d.votes) {
            const st = loadJSON(stampsKey(y));
            stampChanges(loadJSON(`carlton-bf-${y}`), d.votes, st, Date.now());
            localStorage.setItem(stampsKey(y), JSON.stringify(st));
            localStorage.setItem(`carlton-bf-${y}`, JSON.stringify(d.votes));
          }
          if (d.ratings) localStorage.setItem(`carlton-wheelo-${y}`, JSON.stringify(d.ratings));
          if (d.board) localStorage.setItem(`carlton-board-${y}`, JSON.stringify(d.board));
        } catch {}
      });
    } else {
      // v1 files don't say which season they hold
      if (!confirm(`This backup (saved ${when}) doesn't record which season it's from.\n\nRestore it into ${S_YEAR}, replacing your current ${S_YEAR} votes, ratings and board? If it's from another season, cancel and switch seasons first.`)) return;
      applyHere(data);
    }
    alert('Backup restored.');
  };
  reader.readAsText(file);
  e.target.value = '';
};

// ---- Vote sync between devices (phone ⇄ Mac) through a private GitHub gist ----
// Votes stay in localStorage exactly as before. Sync also keeps the time every vote was
// last set or cleared (carlton-bf-stamps-<year>) and merges vote by vote, newest wins, so
// voting on both devices between syncs loses nothing. Needs a token with only `gist` scope.
const SYNC_KEY = 'carlton-sync';
const SYNC_FILE = 'carlton-votes.json';
const GH_API = 'https://api.github.com';
const TOKEN_URL = 'https://github.com/settings/tokens/new?scopes=gist&description=Carlton%20Magnetboard%20vote%20sync';
const stampsKey = y => `carlton-bf-stamps-${y}`;
const loadSync = () => {
  try {
    return JSON.parse(localStorage.getItem(SYNC_KEY)) || null;
  } catch {
    return null;
  }
};
const saveSync = cfg => {
  try {
    if (cfg) localStorage.setItem(SYNC_KEY, JSON.stringify(cfg));else localStorage.removeItem(SYNC_KEY);
  } catch {}
};
// JSON with sorted keys, so "nothing changed" checks don't depend on key order
const stableJSON = o => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).sort().reduce((acc, key) => {
  acc[key] = v[key];
  return acc;
}, {}) : v);
const ghFetch = async (token, path, opts = {}) => {
  const res = await fetch(GH_API + path, {
    method: opts.method || 'GET',
    cache: 'no-store',
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      ...(opts.body ? {
        'Content-Type': 'application/json'
      } : {})
    },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    keepalive: !!opts.keepalive
  });
  if (!res.ok) {
    throw new Error(res.status === 401 ? 'GitHub didn’t accept the token (expired or revoked?)' : res.status === 404 ? 'The sync gist is gone, or this token can’t see it' : `GitHub error ${res.status}`);
  }
  return res.json();
};

// Vote cells: { 'playerId|round': [score, or null once cleared, lastChangedMs] }.
// Votes made before sync existed have no stamp (0).
const voteKeys = votes => {
  const ks = [];
  Object.entries(votes || {}).forEach(([pid, rs]) => Object.keys(rs || {}).forEach(r => ks.push(`${pid}|${r}`)));
  return ks;
};
const cellVal = (votes, k) => {
  const [pid, r] = k.split('|');
  const v = votes && votes[pid] ? votes[pid][r] : undefined;
  return v === undefined ? null : v;
};
const stampChanges = (before, after, stamps, now) => {
  let changed = false;
  new Set([...voteKeys(before), ...voteKeys(after)]).forEach(k => {
    if (cellVal(before, k) !== cellVal(after, k)) {
      stamps[k] = now;
      changed = true;
    }
  });
  return changed;
};
const toCells = (votes, stamps) => {
  const cells = {};
  voteKeys(votes).forEach(k => {
    const v = cellVal(votes, k);
    if (v !== null) cells[k] = [v, stamps[k] || 0];
  });
  Object.keys(stamps).forEach(k => {
    if (!cells[k]) cells[k] = [null, stamps[k]];
  });
  return cells;
};
const fromCells = cells => {
  const votes = {},
    stamps = {};
  Object.entries(cells).forEach(([k, [v, ts]]) => {
    if (ts) stamps[k] = ts;
    if (v === null) return;
    const [pid, r] = k.split('|');
    (votes[pid] = votes[pid] || {})[r] = v;
  });
  return {
    votes,
    stamps
  };
};
// Newest wins per vote. On a tie (both unstamped) `b` wins unless `strict`.
const mergeCells = (a, b, strict) => {
  const out = {
    ...a
  };
  Object.entries(b || {}).forEach(([k, c]) => {
    if (!out[k] || c[1] > out[k][1] || !strict && c[1] === out[k][1]) out[k] = c;
  });
  return out;
};

// After "Send this device's votes to all devices" the gist records when (`resets[year]`).
// Anything a device changed before then is out of date, including votes only it has.
const dropBefore = (cells, t) => {
  if (!t) return cells;
  const out = {};
  Object.entries(cells).forEach(([k, c]) => {
    if (c[1] >= t) out[k] = c;
  });
  return out;
};

// Reuse the gist another device made (same GitHub account), or make one. Returns the login.
const connectSync = async rawToken => {
  const token = rawToken.trim();
  const user = await ghFetch(token, '/user');
  const mine = await ghFetch(token, '/gists?per_page=100');
  let gist = mine.find(g => g.files && g.files[SYNC_FILE]);
  if (!gist) {
    gist = await ghFetch(token, '/gists', {
      method: 'POST',
      body: {
        description: 'Carlton Magnetboard B&F votes (synced by the app)',
        public: false,
        files: {
          [SYNC_FILE]: {
            content: JSON.stringify({
              app: 'carlton-magnetboard',
              version: 1,
              seasons: {}
            })
          }
        }
      }
    });
  }
  saveSync({
    token,
    gistId: gist.id,
    login: user.login,
    last: 0
  });
  // Does another device already have votes for the season on screen?
  let hasVotes = false;
  try {
    const full = gist.files[SYNC_FILE].content ? gist : await ghFetch(token, `/gists/${gist.id}`);
    const cells = (JSON.parse(full.files[SYNC_FILE].content).seasons || {})[String(S_YEAR)] || {};
    hasVotes = Object.values(cells).some(c => c[0] !== null);
  } catch {}
  return {
    login: user.login,
    hasVotes
  };
};

// Pull, merge, push if anything's new. `cur` is the on-screen season's live { votes, stamps };
// other seasons merge straight into localStorage. Returns the merged cells for `cur`.
// Unstamped ties go to the gist, so set up the device holding the real votes first.
// `year` is the season the calling screen shows, fixed when it opened. Never read S_YEAR after
// an await: switching seasons mid-sync changes it, and the votes on screen would be saved under
// the new season (that copied all 2026 votes into 2027 in Nov 2026).
const syncVotes = async (cur, year) => {
  const cfg = loadSync();
  if (!cfg) return null;
  const gist = await ghFetch(cfg.token, `/gists/${cfg.gistId}`);
  let remote = {},
    resets = {};
  try {
    const doc = JSON.parse(gist.files[SYNC_FILE].content);
    remote = doc.seasons || {};
    resets = doc.resets || {};
  } catch {}
  const seasons = {
    ...remote
  };
  let dirty = false,
    curCells = null;
  Object.keys(SEASONS).forEach(y => {
    const here = String(year) === y;
    const local = dropBefore(here ? toCells(cur.votes, cur.stamps) : toCells(loadJSON(`carlton-bf-${y}`), loadJSON(stampsKey(y))), resets[y]);
    const merged = mergeCells(local, remote[y]);
    if (stableJSON(merged) !== stableJSON(remote[y] || {})) dirty = true;
    seasons[y] = merged;
    if (here) {
      curCells = merged;
      return;
    }
    const {
      votes,
      stamps
    } = fromCells(merged);
    try {
      localStorage.setItem(`carlton-bf-${y}`, JSON.stringify(votes));
      localStorage.setItem(stampsKey(y), JSON.stringify(stamps));
    } catch {}
  });
  if (dirty) {
    await ghFetch(cfg.token, `/gists/${cfg.gistId}`, {
      method: 'PATCH',
      body: {
        files: {
          [SYNC_FILE]: {
            content: JSON.stringify({
              app: 'carlton-magnetboard',
              version: 1,
              updated: new Date().toISOString(),
              seasons,
              resets
            })
          }
        }
      }
    });
  }
  saveSync({
    ...loadSync(),
    last: Date.now()
  });
  lastDoc = {
    seasons,
    resets
  };
  return {
    cells: curCells,
    reset: resets[String(year)]
  };
};
// The gist as of the last sync. When the app is put away with votes not yet sent, there's no
// time for a fresh read, so they're merged onto this and sent in one go (see flush below).
let lastDoc = null;
const isOffline = e => typeof navigator !== 'undefined' && navigator.onLine === false || e && (e.name === 'TypeError' || /fetch|network|load failed/i.test(e.message || ''));

// Stamps this device's vote changes and sends them within a second. Pulls on open, on coming
// back to the front, when the signal returns and every minute while on screen. With no signal
// the votes wait on the device (state 'offline', amber) and go as soon as it can reach GitHub;
// that isn't an error. `onPulled(n)` is told when votes arrive from another device.
const useVoteSync = (votes, setVotes, onPulled) => {
  const [status, setStatus] = useState(() => {
    const c = loadSync();
    return c ? {
      state: 'idle',
      last: c.last
    } : null;
  });
  const year = useRef(S_YEAR).current;
  const stamps = useRef(loadJSON(stampsKey(year)));
  const prev = useRef(votes);
  const live = useRef(votes);
  live.current = votes;
  const fromSync = useRef(false);
  const busy = useRef(false),
    again = useRef(false),
    timer = useRef(null),
    retry = useRef(null),
    fails = useRef(0);
  const pulledRef = useRef(onPulled);
  pulledRef.current = onPulled;
  // Votes changed here since the last successful sync
  const pendingCount = () => {
    const c = loadSync();
    return c ? Object.values(stamps.current).filter(t => t > (c.last || 0)).length : 0;
  };
  const run = async () => {
    if (!loadSync()) {
      setStatus(null);
      return;
    }
    if (busy.current) {
      again.current = true;
      return;
    }
    busy.current = true;
    clearTimeout(retry.current);
    setStatus(s => ({
      ...(s || {}),
      state: 'syncing'
    }));
    try {
      const before = live.current;
      const {
        cells: merged,
        reset
      } = await syncVotes({
        votes: live.current,
        stamps: stamps.current
      }, year);
      // Votes made while that request was out are newer than anything it brought back
      const {
        votes: nv,
        stamps: ns
      } = fromCells(mergeCells(merged, dropBefore(toCells(live.current, stamps.current), reset), true));
      stamps.current = ns;
      try {
        localStorage.setItem(stampsKey(year), JSON.stringify(ns));
      } catch {}
      if (stableJSON(nv) !== stableJSON(fromCells(toCells(live.current, {})).votes)) {
        fromSync.current = true;
        setVotes(nv);
        const n = [...new Set([...voteKeys(before), ...voteKeys(nv)])].filter(k => cellVal(before, k) !== cellVal(nv, k)).length;
        if (n && pulledRef.current) pulledRef.current(n);
      }
      fails.current = 0;
      setStatus({
        state: 'ok',
        last: Date.now()
      });
    } catch (e) {
      if (isOffline(e)) {
        // Try again soon: 15s, 30s, then every minute
        fails.current += 1;
        retry.current = setTimeout(() => runRef.current(), Math.min(60000, 15000 * fails.current));
        setStatus({
          state: 'offline',
          pending: pendingCount(),
          last: (loadSync() || {}).last
        });
      } else {
        setStatus({
          state: 'error',
          msg: e && e.message || 'Sync failed',
          last: (loadSync() || {}).last
        });
      }
    }
    busy.current = false;
    if (again.current) {
      again.current = false;
      run();
    }
  };
  const runRef = useRef(run);
  runRef.current = run;

  // Put away with votes not yet sent (phone locked on the way home): send them now, in one
  // request the browser finishes even after the page stops (keepalive), merged onto the gist
  // as last seen. The next normal sync tidies up anything another device changed meanwhile.
  const flush = () => {
    const cfg = loadSync();
    if (!cfg || !pendingCount()) return;
    clearTimeout(timer.current);
    if (!lastDoc) {
      runRef.current();
      return;
    }
    const seasons = {
      ...lastDoc.seasons
    };
    Object.keys(SEASONS).forEach(y => {
      const here = String(year) === y;
      const local = dropBefore(here ? toCells(live.current, stamps.current) : toCells(loadJSON(`carlton-bf-${y}`), loadJSON(stampsKey(y))), lastDoc.resets[y]);
      seasons[y] = mergeCells(local, lastDoc.seasons[y]);
    });
    const body = {
      files: {
        [SYNC_FILE]: {
          content: JSON.stringify({
            app: 'carlton-magnetboard',
            version: 1,
            updated: new Date().toISOString(),
            seasons,
            resets: lastDoc.resets
          })
        }
      }
    };
    // keepalive requests are capped at 64 KB; past that, fall back to an ordinary sync
    if (JSON.stringify(body).length > 60000) {
      runRef.current();
      return;
    }
    ghFetch(cfg.token, `/gists/${cfg.gistId}`, {
      method: 'PATCH',
      body,
      keepalive: true
    }).then(() => {
      lastDoc = {
        seasons,
        resets: lastDoc.resets
      };
      saveSync({
        ...loadSync(),
        last: Date.now()
      });
    }).catch(() => {});
  };
  useEffect(() => {
    const before = prev.current;
    prev.current = votes;
    if (fromSync.current) {
      fromSync.current = false;
      return;
    }
    if (before === votes) return;
    if (stampChanges(before, votes, stamps.current, Date.now())) {
      try {
        localStorage.setItem(stampsKey(year), JSON.stringify(stamps.current));
      } catch {}
      if (loadSync()) {
        clearTimeout(timer.current);
        timer.current = setTimeout(() => runRef.current(), 600);
      }
    }
  }, [votes]);

  // Pull on open, on coming back to the front, when the signal returns, and every minute while
  // on screen (a board left open on the Mac never gets a focus event). Send on the way out.
  useEffect(() => {
    runRef.current();
    const wake = () => {
      if (document.visibilityState === 'visible') runRef.current();else flush();
    };
    const online = () => runRef.current();
    const tick = setInterval(() => {
      if (document.visibilityState === 'visible') runRef.current();
    }, 60000);
    document.addEventListener('visibilitychange', wake);
    window.addEventListener('focus', wake);
    window.addEventListener('online', online);
    window.addEventListener('pagehide', flush);
    return () => {
      document.removeEventListener('visibilitychange', wake);
      window.removeEventListener('focus', wake);
      window.removeEventListener('online', online);
      window.removeEventListener('pagehide', flush);
      clearInterval(tick);
      clearTimeout(timer.current);
      clearTimeout(retry.current);
    };
  }, []);

  // "This device has the right votes": make the on-screen season's synced copy exactly this
  // device's votes. Every vote here is stamped now, and any vote only the gist has is cleared
  // (also stamped now), so other devices take these over whatever they hold.
  const claim = async () => {
    const cfg = loadSync();
    if (!cfg) return;
    if (busy.current) {
      setTimeout(claim, 400);
      return;
    }
    busy.current = true;
    clearTimeout(timer.current);
    setStatus(s => ({
      ...(s || {}),
      state: 'syncing'
    }));
    try {
      const y = String(year);
      const gist = await ghFetch(cfg.token, `/gists/${cfg.gistId}`);
      let remote = {},
        resets = {};
      try {
        const doc = JSON.parse(gist.files[SYNC_FILE].content);
        remote = doc.seasons || {};
        resets = doc.resets || {};
      } catch {}
      // Keep a copy of what the gist held, in case this was pressed on the wrong device
      try {
        localStorage.setItem(`carlton-bf-replaced-${y}`, JSON.stringify({
          at: Date.now(),
          cells: remote[y] || {}
        }));
      } catch {}
      // Newer than anything already synced, even if another device's clock runs ahead
      const now = Math.max(Date.now(), ...Object.values(remote[y] || {}).map(c => (c[1] || 0) + 1));
      const cells = {};
      voteKeys(live.current).forEach(k => {
        const v = cellVal(live.current, k);
        if (v !== null) cells[k] = [v, now];
      });
      [...Object.keys(remote[y] || {}), ...Object.keys(stamps.current)].forEach(k => {
        if (!cells[k]) cells[k] = [null, now];
      });
      await ghFetch(cfg.token, `/gists/${cfg.gistId}`, {
        method: 'PATCH',
        body: {
          files: {
            [SYNC_FILE]: {
              content: JSON.stringify({
                app: 'carlton-magnetboard',
                version: 1,
                updated: new Date().toISOString(),
                seasons: {
                  ...remote,
                  [y]: cells
                },
                resets: {
                  ...resets,
                  [y]: now
                }
              })
            }
          }
        }
      });
      stamps.current = fromCells(cells).stamps;
      try {
        localStorage.setItem(stampsKey(y), JSON.stringify(stamps.current));
      } catch {}
      saveSync({
        ...loadSync(),
        last: now
      });
      setStatus({
        state: 'ok',
        last: now
      });
    } catch (e) {
      const msg = e && e.message === 'Failed to fetch' ? 'Couldn’t reach GitHub (offline?)' : e && e.message || 'Sync failed';
      setStatus({
        state: 'error',
        msg,
        last: (loadSync() || {}).last
      });
    }
    busy.current = false;
    // Pull the other seasons as usual
    runRef.current();
  };

  // The opposite: make this device's on-screen season exactly what's synced. Recording a reset
  // time of now makes the next sync drop everything this device changed before it.
  const take = async () => {
    const cfg = loadSync();
    if (!cfg) return;
    if (busy.current) {
      setTimeout(take, 400);
      return;
    }
    busy.current = true;
    setStatus(s => ({
      ...(s || {}),
      state: 'syncing'
    }));
    try {
      const y = String(year);
      const gist = await ghFetch(cfg.token, `/gists/${cfg.gistId}`);
      const doc = JSON.parse(gist.files[SYNC_FILE].content);
      doc.resets = {
        ...(doc.resets || {}),
        [y]: Math.max(Date.now(), (doc.resets || {})[y] || 0)
      };
      doc.updated = new Date().toISOString();
      await ghFetch(cfg.token, `/gists/${cfg.gistId}`, {
        method: 'PATCH',
        body: {
          files: {
            [SYNC_FILE]: {
              content: JSON.stringify(doc)
            }
          }
        }
      });
    } catch (e) {
      const msg = e && e.message === 'Failed to fetch' ? 'Couldn’t reach GitHub (offline?)' : e && e.message || 'Sync failed';
      setStatus({
        state: 'error',
        msg,
        last: (loadSync() || {}).last
      });
      busy.current = false;
      return;
    }
    busy.current = false;
    runRef.current();
  };
  const refresh = () => {
    const c = loadSync();
    setStatus(c ? {
      state: 'idle',
      last: c.last
    } : null);
  };
  return {
    status,
    syncNow: () => runRef.current(),
    claim,
    take,
    refresh,
    pendingCount
  };
};
const ago = ms => {
  if (!ms) return 'not yet';
  const s = Math.round((Date.now() - ms) / 1000);
  if (s < 45) return 'just now';
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  return new Date(ms).toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'short'
  });
};
const syncColor = st => !st ? 'rgba(255,255,255,0.55)' : st.state === 'error' ? '#f87171' : st.state === 'syncing' || st.state === 'offline' ? '#fbbf24' : '#4ade80';
const syncLabel = st => !st ? 'Sync votes' : st.state === 'error' ? 'Sync failed' : st.state === 'syncing' ? 'Syncing…' : st.state === 'offline' ? st.pending ? `${st.pending} vote${st.pending === 1 ? '' : 's'} waiting for signal` : 'No signal' : 'Synced';

// Connect / status / disconnect. Shared by the desktop modal and the phone sheet.
const SyncPanel = ({
  sync
}) => {
  const CLAIM_ASK = `Does this device have the right ${S_YEAR} votes?\n\nOK: your other devices change to match this one exactly (any ${S_YEAR} votes only they have are removed).\nCancel: combine the votes instead, keeping the newest of each.`;
  const cfg = loadSync();
  const [token, setToken] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [copied, setCopied] = useState('');
  const st = sync.status;
  const para = {
    color: 'rgba(255,255,255,0.65)',
    fontSize: '13.5px',
    lineHeight: 1.5,
    marginBottom: '12px'
  };
  const btn = primary => ({
    padding: '11px 16px',
    borderRadius: '10px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '700',
    background: primary ? 'linear-gradient(135deg, #ffffff 0%, #dce5f2 100%)' : 'rgba(255,255,255,0.08)',
    color: primary ? CARLTON_NAVY : '#fff',
    border: primary ? 'none' : '1px solid rgba(255,255,255,0.14)'
  });
  const connect = async () => {
    if (!token.trim()) return;
    setBusy(true);
    setErr('');
    try {
      const {
        hasVotes
      } = await connectSync(token);
      setToken('');
      sync.refresh();
      if (hasVotes && confirm(`Your other device has already synced ${S_YEAR} votes.\n\nOK: make this device match it exactly.\nCancel: combine both devices' votes instead.`)) sync.take();else sync.syncNow();
    } catch (e) {
      setErr(e && e.message === 'Failed to fetch' ? 'Couldn’t reach GitHub. Check your connection.' : e && e.message || 'Couldn’t connect');
    }
    setBusy(false);
  };
  if (cfg) {
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '6px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: '9px',
        height: '9px',
        borderRadius: '50%',
        background: syncColor(st)
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        color: '#fff',
        fontSize: '15px',
        fontWeight: '700'
      }
    }, "Connected as @", cfg.login)), /*#__PURE__*/React.createElement("div", {
      style: {
        ...para,
        color: st && st.state === 'error' ? '#f87171' : para.color
      }
    }, st && st.state === 'error' ? st.msg : st && st.state === 'syncing' ? 'Syncing…' : st && st.state === 'offline' ? `${syncLabel(st)}. They’ll send by themselves once you have signal.` : `Last synced ${ago(st ? st.last : cfg.last)}`), /*#__PURE__*/React.createElement("div", {
      style: para
    }, "Nothing to press: votes send a second after you make them, or when you lock your phone, and wait on the phone if there's no signal. Your other device picks them up when it opens, and every minute while it's on screen. Every season syncs."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: '8px'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => sync.syncNow(),
      style: {
        ...btn(true),
        flex: 1
      }
    }, "Sync now"), /*#__PURE__*/React.createElement("button", {
      onClick: () => {
        if (!confirm('Stop syncing on this device? Votes already here stay here.')) return;
        saveSync(null);
        sync.refresh();
      },
      style: btn(false)
    }, "Disconnect")), /*#__PURE__*/React.createElement("button", {
      onClick: () => {
        if (confirm(CLAIM_ASK)) sync.claim();
      },
      disabled: st && st.state === 'syncing',
      style: {
        ...btn(false),
        width: '100%',
        marginTop: '8px',
        opacity: st && st.state === 'syncing' ? 0.5 : 1
      }
    }, "Send this device\u2019s ", S_YEAR, " votes to all devices"), !CARLTON_MOBILE && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: '14px',
        paddingTop: '14px',
        borderTop: '1px solid rgba(255,255,255,0.1)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: '#fff',
        fontSize: '13.5px',
        fontWeight: '700',
        marginBottom: '6px'
      }
    }, "Connect your phone"), /*#__PURE__*/React.createElement("div", {
      style: para
    }, "Copy the sync key here, then on your phone tap the cloud button and paste it in. iPhones can paste what a Mac copied when both use the same Apple Account."), /*#__PURE__*/React.createElement("button", {
      onClick: async () => {
        let ok = false;
        try {
          await navigator.clipboard.writeText(cfg.token);
          ok = true;
        } catch {}
        setCopied(ok ? 'copied' : 'show');
      },
      style: {
        ...btn(true),
        width: '100%'
      }
    }, copied === 'copied' ? 'Copied: now paste it on your phone' : 'Copy sync key'), copied === 'show' && /*#__PURE__*/React.createElement("input", {
      readOnly: true,
      value: cfg.token,
      onFocus: e => e.target.select(),
      autoFocus: true,
      style: {
        width: '100%',
        marginTop: '8px',
        padding: '10px 12px',
        borderRadius: '10px',
        background: 'rgba(255,255,255,0.06)',
        border: '1px solid rgba(255,255,255,0.14)',
        color: '#fff',
        fontSize: '13px',
        fontFamily: 'monospace'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        ...para,
        fontSize: '12px',
        marginTop: '8px',
        marginBottom: 0,
        color: 'rgba(255,255,255,0.4)'
      }
    }, "Treat the key like a password: it can read and change your gists.")), /*#__PURE__*/React.createElement("div", {
      style: {
        ...para,
        fontSize: '12px',
        marginTop: '12px',
        marginBottom: 0,
        color: 'rgba(255,255,255,0.4)'
      }
    }, "The votes live in a private gist on your GitHub account (gist.github.com)."));
  }
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: para
  }, "Keep B&F votes the same on your phone and computer. They're stored in a private gist on your GitHub account, and each device needs a GitHub token that can only read and write gists."), /*#__PURE__*/React.createElement("div", {
    style: {
      ...para,
      color: '#fff',
      background: 'rgba(96,165,250,0.12)',
      border: '1px solid rgba(96,165,250,0.3)',
      borderRadius: '10px',
      padding: '10px 12px'
    }
  }, "Already syncing on your computer? Click \u201CCopy sync key\u201D in its sync window, then paste it in step 2 below and skip step 1."), /*#__PURE__*/React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: '13.5px',
      fontWeight: '700',
      marginBottom: '6px'
    }
  }, "1. Make a gist-only token"), /*#__PURE__*/React.createElement("div", {
    style: para
  }, /*#__PURE__*/React.createElement("a", {
    href: TOKEN_URL,
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      color: '#60a5fa',
      fontWeight: '700'
    }
  }, "Open GitHub\u2019s token page \u2197"), ". Only \u201Cgist\u201D is ticked: leave it that way, pick an expiry, then Generate token and copy it."), /*#__PURE__*/React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: '13.5px',
      fontWeight: '700',
      marginBottom: '6px'
    }
  }, "2. Paste it here"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '8px',
      marginBottom: '10px'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "password",
    value: token,
    onChange: e => setToken(e.target.value),
    onKeyDown: e => {
      if (e.key === 'Enter') connect();
    },
    placeholder: "ghp_\u2026",
    autoComplete: "off",
    spellCheck: false,
    onBlur: unshiftAfterKeyboard,
    style: {
      flex: 1,
      minWidth: 0,
      padding: '11px 12px',
      borderRadius: '10px',
      background: 'rgba(255,255,255,0.06)',
      border: '1px solid rgba(255,255,255,0.14)',
      color: '#fff',
      fontSize: '16px',
      fontFamily: 'Inter, sans-serif',
      outline: 'none'
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: connect,
    disabled: busy || !token.trim(),
    style: {
      ...btn(true),
      opacity: busy || !token.trim() ? 0.5 : 1
    }
  }, busy ? 'Connecting…' : 'Connect')), err && /*#__PURE__*/React.createElement("div", {
    style: {
      ...para,
      color: '#f87171'
    }
  }, err), /*#__PURE__*/React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: '13.5px',
      fontWeight: '700',
      marginBottom: '6px'
    }
  }, "3. Repeat on your other device"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...para,
      marginBottom: 0
    }
  }, "Same token or a second one: both find the same gist. Connect the computer first so the votes already on it go up first."));
};

// Centred dialog for the desktop board. It scales in from the centre (a dialog isn't anchored to
// what opened it, unlike a popover) and leaves faster than it arrives. Escape closes it at once:
// keyboard actions never animate.
const Modal = ({
  title,
  onClose,
  children
}) => {
  const [closing, setClosing] = useState(false);
  const close = () => {
    if (closing) return;
    setClosing(true);
    setTimeout(onClose, 150);
  };
  useEffect(() => {
    const key = e => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onClose]);
  return /*#__PURE__*/React.createElement("div", {
    onClick: close,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 4000,
      background: 'rgba(2,6,14,0.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      animation: 'fade-in 150ms ease',
      opacity: closing ? 0 : 1,
      transition: 'opacity 150ms ease'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: '460px',
      maxWidth: 'calc(100% - 32px)',
      padding: '20px 22px 22px',
      background: `linear-gradient(160deg, ${CARLTON_NAVY_LIGHT} 0%, ${CARLTON_NAVY} 55%, ${CARLTON_NAVY_DARK} 100%)`,
      border: '1px solid rgba(255,255,255,0.14)',
      borderRadius: '18px',
      boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
      animation: `pop-in 200ms ${EASE_OUT}`,
      transform: closing ? 'scale(0.97)' : 'none',
      transition: `transform 150ms ${EASE_OUT}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '14px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#fff',
      fontSize: '18px',
      fontWeight: '800'
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    onClick: close,
    style: {
      padding: '6px 13px',
      borderRadius: '999px',
      border: 'none',
      cursor: 'pointer',
      background: 'rgba(255,255,255,0.1)',
      color: '#fff',
      fontSize: '13px',
      fontWeight: '700'
    }
  }, "Done")), children));
};
function App({
  onSeason
}) {
  const [fieldPlayers, setFieldPlayers] = useState(loadBoard);
  const [filter, setFilter] = useState('ALL');
  const fieldRef = useRef(null);
  const benchRef = useRef(null);
  const sideRef = useRef(null);
  const k = useCardScale(fieldRef, benchRef);
  const [votes, setVotes] = useState(() => loadJSON(`carlton-bf-${S_YEAR}`));
  const [selectedRound, setSelectedRound] = useState('OR');
  const [bfView, setBfView] = useState('vote');
  const [ratings, setRatings] = useState(loadRatings);
  useEffect(() => {
    try {
      localStorage.setItem(`carlton-bf-${S_YEAR}`, JSON.stringify(votes));
    } catch {}
  }, [votes]);
  useEffect(() => {
    try {
      localStorage.setItem(`carlton-board-${S_YEAR}`, JSON.stringify(fieldPlayers));
    } catch {}
  }, [fieldPlayers]);
  useEffect(() => {
    try {
      localStorage.setItem(`carlton-wheelo-${S_YEAR}`, JSON.stringify(ratings));
    } catch {}
  }, [ratings]);
  const [query, setQuery] = useState('');
  const q = query.trim();
  const matchesQuery = p => !q || (/^\d+$/.test(q) ? String(p.number) === q : normName(p.name).includes(normName(q)));
  const filtered = S_PLAYERS.filter(p => (filter === 'ALL' || p.position === filter) && matchesQuery(p));
  const bench = filtered.filter(p => !fieldPlayers[p.id]).sort((a, b) => a.number - b.number);
  const selectedPlayers = S_PLAYERS.filter(p => fieldPlayers[p.id]);
  const interchangeCount = Object.values(fieldPlayers).filter(p => p.isInterchange).length;
  const onFieldCount = Object.keys(fieldPlayers).length - interchangeCount;

  // --- Undo toast (clear board, remove player) ---
  const {
    toast,
    showToast,
    runUndo,
    dismissToast
  } = useUndoToast();

  // --- Vote sync with the phone ---
  const sync = useVoteSync(votes, setVotes, n => showToast(`${n} vote${n === 1 ? '' : 's'} from your other device`));
  const [syncOpen, setSyncOpen] = useState(false);
  const closeSync = useCallback(() => setSyncOpen(false), []);

  // Board edits that touch-drag handlers (registered once) can call: read live state via ref
  const boardRef = useRef(fieldPlayers);
  boardRef.current = fieldPlayers;
  const freeBenchSlot = fp => [0, 1, 2, 3, 4].find(sl => !Object.values(fp).some(pp => pp.isInterchange && pp.slot === sl));
  const removePlayer = player => {
    const was = boardRef.current[player.id];
    if (!was) return;
    landed.current.delete(player.id);
    setFieldPlayers(prev => {
      const n = {
        ...prev
      };
      delete n[player.id];
      return n;
    });
    showToast(`${player.name} removed`, () => setFieldPlayers(prev => {
      if (prev[player.id]) return prev;
      if (was.isInterchange && freeBenchSlot(prev) === undefined) return prev;
      const slotTaken = was.isInterchange && Object.values(prev).some(pp => pp.isInterchange && pp.slot === was.slot);
      return {
        ...prev,
        [player.id]: slotTaken ? {
          isInterchange: true,
          slot: freeBenchSlot(prev)
        } : was
      };
    }));
  };
  const moveToBench = player => setFieldPlayers(prev => {
    const slot = freeBenchSlot(prev);
    if (slot === undefined) return prev;
    return {
      ...prev,
      [player.id]: {
        isInterchange: true,
        slot
      }
    };
  });
  const clearBoard = () => {
    const snapshot = fieldPlayers;
    const n = Object.keys(snapshot).length;
    if (!n) return;
    setFieldPlayers({});
    showToast(`Board cleared (${n} player${n === 1 ? '' : 's'})`, () => setFieldPlayers(snapshot));
  };

  // --- Player card (single click; a double-click still removes) ---
  const [card, setCard] = useState(null);
  const cardTimer = useRef(null);
  const closeCard = useCallback(() => setCard(null), []);
  const openCard = (e, player, delay = 0) => {
    if (e.detail > 1) return;
    const rect = e.currentTarget.getBoundingClientRect();
    clearTimeout(cardTimer.current);
    cardTimer.current = setTimeout(() => setCard({
      player,
      rect
    }), delay);
  };
  const removeOnDblClick = player => {
    clearTimeout(cardTimer.current);
    setCard(null);
    removePlayer(player);
  };

  // --- Results (baked into data.js, refreshed via Squiggle) ---
  const [results, setResults] = useState(() => {
    try {
      const saved = localStorage.getItem(`carlton-results-${S_YEAR}`);
      return saved ? {
        ...S_RESULTS,
        ...JSON.parse(saved)
      } : S_RESULTS;
    } catch {
      return S_RESULTS;
    }
  });
  const [syncState, setSyncState] = useState('');
  const syncResults = async () => {
    setSyncState('syncing');
    const merged = await fetchSquiggleResults();
    if (merged) {
      setResults(prev => {
        const next = {
          ...prev,
          ...merged
        };
        try {
          localStorage.setItem(`carlton-results-${S_YEAR}`, JSON.stringify(next));
        } catch {}
        return next;
      });
      setSyncState('ok');
      setTimeout(() => setSyncState(''), 3000);
      return;
    }
    setSyncState('fail');
    setTimeout(() => setSyncState(''), 4000);
  };
  // Fetch new scores by themselves once a game has finished
  useEffect(() => {
    if (resultsDue(results)) syncResults();
  }, []);

  // --- Team sheet PNG export ---
  const exportTeamSheet = () => saveTeamSheet(fieldPlayers, false);

  // --- Backup / restore ---
  const fileInputRef = useRef(null);
  const exportBackup = () => downloadBackup({
    votes,
    ratings,
    board: fieldPlayers
  });
  const importBackup = e => restoreBackupFile(e, d => {
    if (d.votes) setVotes(d.votes);
    if (d.ratings) setRatings(d.ratings);
    if (d.board) setFieldPlayers(d.board);
  });

  // --- Dragging cards ---
  const landed = useRef(new Set()); // put down by hand: already in place, so no entrance animation
  const flip = useRef(null); // the other card in a swap, and where it was
  const inRect = (r, x, y, m = 0) => x >= r.left - m && x <= r.right + m && y >= r.top - m && y <= r.bottom + m;

  // Where would the card land? A named spot when close to one, on top of another player (swap or
  // replace), or right where it's held.
  const findSpot = (px, py, cx, cy, player) => {
    const board = boardRef.current;
    const side = sideRef.current.getBoundingClientRect();
    if (inRect(side, px, py)) return {
      key: 'list',
      zone: 'list'
    };
    const bench = benchRef.current.getBoundingClientRect();
    if (inRect(bench, px, py, 6)) {
      let best = null;
      benchRef.current.querySelectorAll('[data-bench]').forEach(el => {
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - cx);
        if (!best || d < best.d) best = {
          d,
          slot: +el.dataset.bench
        };
      });
      const other = Object.keys(board).map(Number).find(id => id !== player.id && board[id].isInterchange && board[id].slot === best.slot && playerById(id));
      return {
        key: `bench:${best.slot}:${other || ''}`,
        zone: 'bench',
        to: {
          isInterchange: true,
          slot: best.slot
        },
        other
      };
    }
    const f = fieldRef.current.getBoundingClientRect();
    if (!inRect(f, px, py, 30)) return null;
    const near = pos => {
      const dx = Math.abs(f.left + f.width * pos.x / 100 - cx),
        dy = Math.abs(f.top + f.height * pos.y / 100 - cy);
      return dx < 66 * k && dy < 36 * k ? Math.hypot(dx, dy) : Infinity;
    };
    const others = Object.keys(board).map(Number).filter(id => id !== player.id && !board[id].isInterchange && playerById(id));
    const other = others.filter(id => near(board[id]) < Infinity).sort((a, b) => near(board[a]) - near(board[b]))[0];
    if (other) return {
      key: `on:${other}`,
      zone: 'field',
      to: {
        x: board[other].x,
        y: board[other].y
      },
      other
    };
    const slot = freeSpots(player.id).filter(s => near(s) < Infinity).sort((a, b) => near(a) - near(b))[0];
    if (slot) return {
      key: `slot:${slot.key}`,
      zone: 'field',
      slot: slot.key,
      to: {
        x: slot.x,
        y: slot.y
      }
    };
    return {
      key: 'free',
      zone: 'field',
      to: {
        x: Math.max(8, Math.min(92, (cx - f.left) / f.width * 100)),
        y: Math.max(4, Math.min(96, (cy - f.top) / f.height * 100))
      }
    };
  };
  const freeSpots = exceptId => {
    const taken = Object.keys(boardRef.current).map(Number).filter(id => id !== exceptId && !boardRef.current[id].isInterchange && playerById(id)).map(id => boardRef.current[id]);
    return TEAM_SLOTS.filter(s => !taken.some(t => Math.abs(t.x - s.x) < 16 && Math.abs(t.y - s.y) < 8));
  };
  const land = (spot, player, source) => {
    if (spot.zone === 'list') {
      removePlayer(player);
      return null;
    }
    const before = boardRef.current;
    const next = {
      ...before,
      [player.id]: spot.to
    };
    landed.current.add(player.id);
    if (spot.other) {
      const from = before[player.id];
      const el = document.querySelector(`#root [data-card="${spot.other}"]`);
      if (from) {
        next[spot.other] = from;
        landed.current.add(spot.other);
        flip.current = el && {
          id: spot.other,
          rect: el.getBoundingClientRect()
        };
      } else {
        delete next[spot.other];
        landed.current.delete(spot.other);
        showToast(`${player.name} replaced ${playerById(spot.other).name}`, () => setFieldPlayers(before));
      }
    }
    setFieldPlayers(next);
    const r = spot.zone === 'bench' ? benchRef.current.querySelector(`[data-bench="${spot.to.slot}"]`).getBoundingClientRect() : fieldRef.current.getBoundingClientRect();
    return spot.zone === 'bench' ? {
      x: r.left + r.width / 2,
      y: r.top + r.height / 2
    } : {
      x: r.left + r.width * spot.to.x / 100,
      y: r.top + r.height * spot.to.y / 100
    };
  };
  const {
    held,
    spot,
    layer: heldLayer,
    startPress
  } = useCardDrag({
    k,
    findSpot,
    land
  });

  // The other half of a swap glides to its new place
  useLayoutEffect(() => {
    const f = flip.current;
    flip.current = null;
    if (!f || REDUCED_MOTION) return;
    const el = document.querySelector(`#root [data-card="${f.id}"]`);
    if (!el || !el.animate) return;
    const r = el.getBoundingClientRect();
    el.animate([{
      transform: `translate(${f.rect.left - r.left}px, ${f.rect.top - r.top}px)`
    }, {
      transform: 'none'
    }], {
      duration: 320,
      easing: EASE_DRAWER
    });
  }, [fieldPlayers]);
  const dragNow = held && !held.dropping;
  const heldHidden = id => held && held.player.id === id;
  const spotLabel = !spot || !spot.other ? null : `${fieldPlayers[held.player.id] ? 'Swap with' : 'Replace'} ${surname(playerById(spot.other))}`;
  const cardStatus = card ? !fieldPlayers[card.player.id] ? 'none' : fieldPlayers[card.player.id].isInterchange ? 'bench' : 'field' : null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      height: '100vh',
      background: 'transparent'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      padding: '60px 16px 16px',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '14px',
      left: '18px',
      zIndex: 50,
      display: 'flex',
      flexDirection: 'column',
      gap: '6px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: '10px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#fff',
      fontWeight: '900',
      fontSize: '16px',
      letterSpacing: '4px'
    }
  }, "CARLTON"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: '4px',
      alignSelf: 'center'
    }
  }, Object.keys(SEASONS).map(y => /*#__PURE__*/React.createElement("button", {
    key: y,
    onClick: () => onSeason && onSeason(y),
    style: {
      padding: '3px 9px',
      borderRadius: '7px',
      cursor: 'pointer',
      fontSize: '13px',
      fontWeight: '800',
      letterSpacing: '1px',
      background: String(S_YEAR) === y ? 'linear-gradient(135deg, #ffffff 0%, #dce5f2 100%)' : 'rgba(255,255,255,0.05)',
      color: String(S_YEAR) === y ? CARLTON_NAVY : 'rgba(255,255,255,0.5)',
      border: String(S_YEAR) === y ? 'none' : '1px solid rgba(255,255,255,0.1)'
    }
  }, y))), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'rgba(255,255,255,0.35)',
      fontWeight: '600',
      fontSize: '10px',
      letterSpacing: '2px'
    }
  }, "SEASON HUB")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '3px',
      alignItems: 'center'
    }
  }, S_FIXTURE.filter(g => results[g.round]).map(g => {
    const r = results[g.round];
    return /*#__PURE__*/React.createElement("span", {
      key: g.round,
      title: `${g.round} ${g.home ? 'vs' : '@'} ${g.opponent}: ${r.result} ${r.for}–${r.against}`,
      style: {
        width: '11px',
        height: '11px',
        borderRadius: '3px',
        background: r.result === 'W' ? 'rgba(34,197,94,0.85)' : r.result === 'D' ? 'rgba(251,191,36,0.85)' : 'rgba(239,68,68,0.55)',
        display: 'inline-block'
      }
    });
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '16px',
      left: '452px',
      zIndex: 100,
      display: 'flex',
      gap: '8px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: clearBoard,
    title: "Take every player off the board (you can undo)",
    style: {
      padding: '10px 13px',
      '--tb': 'rgba(239,68,68,0.1)',
      '--tb-hover': 'rgba(239,68,68,0.2)',
      color: '#f87171',
      border: '1px solid rgba(239,68,68,0.25)',
      borderRadius: '10px',
      cursor: 'pointer',
      fontSize: '12px',
      fontWeight: '700'
    },
    className: "tb"
  }, "\u2715 Clear board"), /*#__PURE__*/React.createElement("button", {
    onClick: exportBackup,
    title: "Download all votes, ratings and the board layout as a JSON file",
    style: {
      padding: '10px 13px',
      '--tb': 'rgba(59,130,246,0.1)',
      '--tb-hover': 'rgba(59,130,246,0.2)',
      color: '#60a5fa',
      border: '1px solid rgba(59,130,246,0.25)',
      borderRadius: '10px',
      cursor: 'pointer',
      fontSize: '12px',
      fontWeight: '700'
    },
    className: "tb"
  }, "\u2B73 Backup"), /*#__PURE__*/React.createElement("button", {
    onClick: exportTeamSheet,
    title: "Export the current board as a classic team-sheet PNG (lines read top-to-bottom off the board)",
    style: {
      padding: '10px 13px',
      '--tb': 'rgba(34,197,94,0.1)',
      '--tb-hover': 'rgba(34,197,94,0.2)',
      color: '#4ade80',
      border: '1px solid rgba(34,197,94,0.25)',
      borderRadius: '10px',
      cursor: 'pointer',
      fontSize: '12px',
      fontWeight: '700'
    },
    className: "tb"
  }, "\u2B73 Team sheet"), /*#__PURE__*/React.createElement("button", {
    onClick: () => fileInputRef.current && fileInputRef.current.click(),
    title: "Restore votes, ratings and board layout from a backup file",
    style: {
      padding: '10px 13px',
      '--tb': 'rgba(255,255,255,0.05)',
      '--tb-hover': 'rgba(255,255,255,0.1)',
      color: 'rgba(255,255,255,0.6)',
      border: '1px solid rgba(255,255,255,0.12)',
      borderRadius: '10px',
      cursor: 'pointer',
      fontSize: '12px',
      fontWeight: '700'
    },
    className: "tb"
  }, "\u2B71 Restore"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setSyncOpen(true),
    title: sync.status ? sync.status.state === 'error' ? sync.status.msg : `Votes last synced ${ago(sync.status.last)}` : 'Sync B&F votes with your phone',
    style: {
      padding: '10px 14px',
      background: 'rgba(255,255,255,0.05)',
      color: syncColor(sync.status),
      border: `1px solid ${sync.status && sync.status.state === 'error' ? 'rgba(239,68,68,0.35)' : 'rgba(255,255,255,0.12)'}`,
      borderRadius: '10px',
      cursor: 'pointer',
      fontSize: '12px',
      fontWeight: '700'
    }
  }, "\u2601 ", syncLabel(sync.status)), window.CARLTON_PHONE && /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      try {
        localStorage.setItem('carlton-view', 'mobile');
      } catch {}
      location.reload();
    },
    style: {
      padding: '10px 16px',
      background: 'rgba(255,255,255,0.9)',
      color: CARLTON_NAVY,
      border: 'none',
      borderRadius: '10px',
      cursor: 'pointer',
      fontSize: '12px',
      fontWeight: '800'
    }
  }, "Mobile view"), /*#__PURE__*/React.createElement("input", {
    ref: fileInputRef,
    type: "file",
    accept: ".json,application/json",
    onChange: importBackup,
    style: {
      display: 'none'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      display: 'flex',
      gap: '16px'
    }
  }, /*#__PURE__*/React.createElement(LeftPanel, {
    votes: votes,
    setVotes: setVotes,
    selectedRound: selectedRound,
    setSelectedRound: setSelectedRound,
    bfView: bfView,
    setBfView: setBfView,
    ratings: ratings,
    setRatings: setRatings,
    results: results,
    onSyncResults: syncResults,
    syncState: syncState
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      containerType: 'size',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: fieldRef,
    style: {
      height: 'min(100cqh, calc((100cqw - 120px) * 1.1667))',
      aspectRatio: '480/560',
      position: 'relative',
      borderRadius: '50%'
    }
  }, /*#__PURE__*/React.createElement(PositionLabels, null), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      filter: 'drop-shadow(0 0 40px rgba(0,0,0,0.5))'
    }
  }, /*#__PURE__*/React.createElement(Field, null)), TEAM_SLOTS.map(sl => {
    const free = dragNow && freeSpots(held.player.id).some(f => f.key === sl.key);
    const on = dragNow && spot && spot.slot === sl.key;
    return /*#__PURE__*/React.createElement("div", {
      key: sl.key,
      style: {
        position: 'absolute',
        left: `${sl.x}%`,
        top: `${sl.y}%`,
        boxSizing: 'border-box',
        width: CARD_W * k,
        height: CARD_H * k,
        marginLeft: -CARD_W * k / 2,
        marginTop: -CARD_H * k / 2,
        borderRadius: 14 * k,
        pointerEvents: 'none',
        border: `${on ? 2 : 1.5}px ${on ? 'solid' : 'dashed'} rgba(255,255,255,${on ? 0.9 : 0.28})`,
        background: on ? 'rgba(255,255,255,0.16)' : 'rgba(6,13,26,0.10)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: `rgba(255,255,255,${on ? 0.95 : 0.4})`,
        fontSize: 12 * k,
        fontWeight: '700',
        letterSpacing: '1px',
        opacity: free ? 1 : 0,
        transition: `opacity 160ms ${EASE_OUT}, background-color 120ms ease, border-color 120ms ease`
      }
    }, sl.pos);
  }), Object.keys(fieldPlayers).length === 0 && !dragNow && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '50%',
      top: '50%',
      transform: 'translate(-50%, -50%)',
      pointerEvents: 'none',
      textAlign: 'center',
      whiteSpace: 'nowrap',
      background: 'rgba(6,13,26,0.72)',
      border: '1px solid rgba(255,255,255,0.12)',
      borderRadius: '12px',
      padding: '10px 16px',
      backdropFilter: 'blur(4px)',
      color: 'rgba(255,255,255,0.8)',
      fontSize: '12px',
      fontWeight: '600',
      lineHeight: 1.6
    }
  }, "Drag players from the list onto the ground or bench", /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.45)',
      fontSize: '11px',
      fontWeight: '500'
    }
  }, "Click a player for their card \u2022 Double-click to remove")), Object.entries(fieldPlayers).map(([id, pos]) => {
    if (pos.isInterchange) return null;
    const player = S_PLAYERS.find(p => p.id === parseInt(id));
    if (!player) return null;
    const dimmed = filter !== 'ALL' && player.position !== filter;
    const isOther = dragNow && spot && spot.other === player.id;
    return /*#__PURE__*/React.createElement("div", {
      key: id,
      onPointerDown: e => startPress(e, player, 'field'),
      onClick: e => openCard(e, player, 250),
      onDoubleClick: () => removeOnDblClick(player),
      style: {
        position: 'absolute',
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        width: CARD_W * k,
        height: CARD_H * k,
        marginLeft: -CARD_W * k / 2,
        marginTop: -CARD_H * k / 2,
        cursor: 'grab',
        touchAction: 'none',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        zIndex: isOther ? 12 : 10,
        opacity: heldHidden(player.id) ? 0 : dimmed ? 0.22 : 1,
        filter: dimmed ? 'saturate(0.3)' : 'none',
        pointerEvents: dimmed ? 'none' : 'auto',
        transition: held ? 'none' : 'opacity 0.2s ease, filter 0.2s ease'
      }
    }, /*#__PURE__*/React.createElement(MagnetCard, {
      player: player,
      k: k,
      enter: !landed.current.has(player.id)
    }), isOther && /*#__PURE__*/React.createElement(SwapMark, {
      k: k,
      label: spotLabel
    }));
  })))), /*#__PURE__*/React.createElement("div", {
    ref: benchRef,
    style: {
      flexShrink: 0,
      background: `linear-gradient(145deg, ${CARLTON_NAVY_LIGHT} 0%, ${CARLTON_NAVY} 100%)`,
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: '18px',
      padding: '10px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '58px',
      flexShrink: 0,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,0.6)',
      fontSize: '12px',
      fontWeight: '800',
      letterSpacing: '2px'
    }
  }, "BENCH"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: interchangeCount === 5 ? '#22c55e' : 'rgba(255,255,255,0.35)',
      fontSize: '11px',
      fontWeight: '700',
      marginTop: '3px'
    }
  }, interchangeCount, "/5")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      display: 'flex',
      justifyContent: 'space-evenly'
    }
  }, [0, 1, 2, 3, 4].map(slot => {
    const playerInSlot = Object.entries(fieldPlayers).find(([_, pos]) => pos.isInterchange && pos.slot === slot);
    const player = playerInSlot ? S_PLAYERS.find(p => p.id === parseInt(playerInSlot[0])) : null;
    const on = dragNow && spot && spot.zone === 'bench' && spot.to.slot === slot;
    return /*#__PURE__*/React.createElement("div", {
      key: slot,
      "data-bench": slot,
      style: {
        position: 'relative',
        flexShrink: 0,
        width: CARD_W * k,
        height: CARD_H * k
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        boxSizing: 'border-box',
        borderRadius: 14 * k,
        border: `2px ${on ? 'solid' : 'dashed'} rgba(255,255,255,${on ? 0.9 : dragNow ? 0.28 : 0.12})`,
        background: on ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.02)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: `rgba(255,255,255,${on ? 0.95 : 0.25})`,
        fontSize: '14px',
        fontWeight: '700',
        transition: 'background-color 120ms ease, border-color 120ms ease'
      }
    }, slot + 1), player && /*#__PURE__*/React.createElement("div", {
      key: player.id,
      onPointerDown: e => startPress(e, player, 'bench'),
      onClick: e => openCard(e, player, 250),
      onDoubleClick: () => removeOnDblClick(player),
      style: {
        position: 'absolute',
        inset: 0,
        cursor: 'grab',
        touchAction: 'none',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        opacity: heldHidden(player.id) ? 0 : 1
      }
    }, /*#__PURE__*/React.createElement(MagnetCard, {
      player: player,
      k: k,
      enter: !landed.current.has(player.id)
    }), on && spot.other === player.id && /*#__PURE__*/React.createElement(SwapMark, {
      k: k,
      label: spotLabel
    })));
  })))), /*#__PURE__*/React.createElement(Sidebar, {
    players: bench,
    selected: selectedPlayers,
    sideRef: sideRef,
    heldId: held ? held.player.id : null,
    removing: !!(dragNow && held.source !== 'list' && spot && spot.zone === 'list'),
    onPointerStart: startPress,
    onOpenCard: openCard,
    filter: filter,
    setFilter: setFilter,
    query: query,
    setQuery: setQuery,
    fieldCount: onFieldCount,
    interchangeCount: interchangeCount
  }), card && /*#__PURE__*/React.createElement(PlayerCard, {
    key: card.player.id,
    player: card.player,
    rect: card.rect,
    votes: votes,
    status: cardStatus,
    benchFull: freeBenchSlot(fieldPlayers) === undefined,
    onClose: closeCard,
    onBench: () => moveToBench(card.player),
    onRemove: () => {
      setCard(null);
      removePlayer(card.player);
    }
  }), syncOpen && /*#__PURE__*/React.createElement(Modal, {
    title: "Sync votes",
    onClose: closeSync
  }, /*#__PURE__*/React.createElement(SyncPanel, {
    sync: sync
  })), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      left: '452px',
      right: '316px',
      bottom: '104px',
      zIndex: 2500,
      display: 'flex',
      justifyContent: 'center',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement(ToastPill, {
    toast: toast,
    onUndo: runUndo,
    onDismiss: dismissToast
  })), heldLayer);
}

// ============================ MOBILE ============================
// Phones get their own layout (the head script in the HTML decides): a tap-to-pick team
// sheet and one-round-at-a-time B&F voting. Same localStorage keys as the desktop board.
// Styled like a native iPhone app: system font, translucent nav and tab bars that content
// scrolls under, large titles, segmented controls and grouped cards. Colours live in `M`.

const OSWALD = "'Oswald', 'Inter', sans-serif";
const M = {
  font: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', system-ui, sans-serif",
  card: 'rgba(255,255,255,0.05)',
  cardHi: 'rgba(255,255,255,0.085)',
  fill: 'rgba(255,255,255,0.09)',
  // control backgrounds: search field, segmented track
  sep: 'rgba(255,255,255,0.08)',
  text2: 'rgba(235,241,255,0.64)',
  text3: 'rgba(235,241,255,0.40)',
  gold: '#f5b83d',
  green: '#34c759',
  warn: '#ffcf66',
  bar: 'rgba(9,17,33,0.78)',
  // nav and tab bars, blurred
  blur: 'saturate(180%) blur(20px)',
  navH: 'calc(env(safe-area-inset-top) + 52px)',
  tabH: 'calc(env(safe-area-inset-bottom) + 56px)'
};
const LINE_FILTER = {
  B: 'DEF',
  HB: 'DEF',
  C: 'MID',
  HF: 'FWD',
  F: 'FWD',
  FOL: 'MID'
};
const LINE_NAMES = {
  B: 'Backs',
  HB: 'Half-backs',
  C: 'Centres',
  HF: 'Half-forwards',
  F: 'Forwards',
  FOL: 'Followers'
};
const sameTarget = (a, b) => !!a && !!b && a.key === b.key && a.bench === b.bench;
const POS_LONG = {
  BP: 'Back pocket',
  FB: 'Full back',
  HBF: 'Half-back flank',
  CHB: 'Centre half-back',
  W: 'Wing',
  C: 'Centre',
  HFF: 'Half-forward flank',
  CHF: 'Centre half-forward',
  FP: 'Forward pocket',
  FF: 'Full forward',
  R: 'Ruck',
  RR: 'Ruck-rover',
  ROV: 'Rover'
};
const targetLabel = t => t.bench !== undefined ? `Interchange ${t.bench + 1}` : POS_LONG[TEAM_SLOTS.find(s => s.key === t.key).pos];
const roundName = g => g.tag || (g.round === 'OR' ? 'Opening Round' : `Round ${g.round.slice(1)}`);

// Average Wheelo rating by name: this season, or last season before the first game
const ratingAverages = () => {
  let year = S_YEAR,
    stats = S_STATS;
  if (!Object.keys(stats).length && SEASONS[S_YEAR - 1]) {
    year = S_YEAR - 1;
    stats = SEASONS[year].stats;
  }
  const acc = {};
  Object.values(stats).forEach(rd => rd.players.forEach(p => {
    const a = acc[p.name] || (acc[p.name] = {
      sum: 0,
      games: 0
    });
    a.sum += p.rating;
    a.games++;
  }));
  const avg = {};
  Object.entries(acc).forEach(([n, a]) => {
    avg[n] = a.sum / a.games;
  });
  return {
    year,
    avg
  };
};

// ---- Building blocks ----

const ICON_PATHS = {
  shirt: 'M7.5 3.5 3.5 6l1.8 3.6 1.7-.8V20.5h10V8.8l1.7.8L20.5 6l-4-2.5c-.7 1.4-2.4 2.3-4.5 2.3S8.2 4.9 7.5 3.5z',
  medal: 'M8.5 2.5h7l-2.3 6h-2.4zM12 21.5a5.8 5.8 0 1 0 0-11.6 5.8 5.8 0 0 0 0 11.6z',
  cloud: 'M7 18.5h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.4 9.2 4.6 4.6 0 0 0 7 18.5z',
  share: 'M12 14.5V3.5M8 7.5l4-4 4 4M7 10.5H5.5v10h13v-10H17',
  copy: 'M8.5 8.5h11v11h-11zM15.5 8.5v-4h-11v11h4',
  trash: 'M4.5 6.5h15M9.5 6.5V4h5v2.5M6.5 6.5l1 13.5h9l1-13.5',
  chevL: 'M14.5 5.5 8 12l6.5 6.5',
  chevR: 'M9.5 5.5 16 12l-6.5 6.5',
  chevD: 'M6.5 9.5 12 15l5.5-5.5',
  plus: 'M12 5.5v13M5.5 12h13',
  swap: 'M7 8h11.5l-3.5-3.5M17 16H5.5L9 19.5',
  replace: 'M4.5 12a7.5 7.5 0 0 1 12.8-5.3L19.5 9M19.5 4.5V9H15M19.5 12a7.5 7.5 0 0 1-12.8 5.3L4.5 15M4.5 19.5V15H9',
  search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM20 20l-4.6-4.6',
  download: 'M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14',
  upload: 'M12 15.5v-11M7.5 9 12 4.5 16.5 9M5 19.5h14',
  desktop: 'M3.5 5h17v11h-17zM9 20h6M12 16v4',
  alert: 'M12 4 2.8 19.5h18.4zM12 10v4.5M12 17.2v.3'
};
const Icon = ({
  name,
  size = 22,
  width = 1.8
}) => name === 'more' ? /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("circle", {
  cx: "5.5",
  cy: "12",
  r: "1.9"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "1.9"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "18.5",
  cy: "12",
  r: "1.9"
})) : /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: width,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: ICON_PATHS[name]
}));
const IconButton = ({
  icon,
  label,
  onClick,
  badge,
  disabled,
  size = 38
}) => /*#__PURE__*/React.createElement("button", {
  onClick: onClick,
  "aria-label": label,
  disabled: disabled,
  className: "m-hit",
  style: {
    position: 'relative',
    width: size,
    height: size,
    borderRadius: size / 2,
    flexShrink: 0,
    border: 'none',
    background: M.fill,
    color: '#fff',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: disabled ? 0.3 : 1
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: icon,
  size: size * 0.55
}), badge && /*#__PURE__*/React.createElement("span", {
  style: {
    position: 'absolute',
    right: 4,
    top: 4,
    width: 10,
    height: 10,
    borderRadius: 5,
    background: badge,
    border: '2px solid #0b1424'
  }
}));

// iOS-style segmented control: one white thumb that slides to the chosen option (it's moving on
// screen, so it travels rather than blinking between two places). Equal columns keep it lined up.
const Segmented = ({
  options,
  value,
  onChange,
  small,
  style
}) => {
  const at = Math.max(0, options.findIndex(([k]) => k === value));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'grid',
      gridTemplateColumns: `repeat(${options.length}, 1fr)`,
      padding: 2,
      borderRadius: 10,
      background: M.fill,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      top: 2,
      bottom: 2,
      left: 2,
      width: `calc((100% - 4px) / ${options.length})`,
      borderRadius: 8,
      background: '#fff',
      boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
      transform: `translateX(${at * 100}%)`,
      transition: REDUCED_MOTION ? 'none' : `transform 250ms ${EASE_OUT}`
    }
  }), options.map(([k, label]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: "m-seg",
    onClick: () => onChange(k),
    style: {
      position: 'relative',
      padding: small ? '5px 11px' : '7px 10px',
      borderRadius: 8,
      border: 'none',
      cursor: 'pointer',
      background: 'transparent',
      color: value === k ? CARLTON_NAVY : 'rgba(255,255,255,0.78)',
      fontSize: small ? 13 : 14,
      fontWeight: 600,
      fontFamily: 'inherit',
      whiteSpace: 'nowrap',
      transition: `color 200ms ease, transform 160ms ${EASE_OUT}`
    }
  }, label)));
};
const MButton = ({
  children,
  onClick,
  kind = 'secondary',
  icon,
  style,
  disabled
}) => /*#__PURE__*/React.createElement("button", {
  onClick: onClick,
  disabled: disabled,
  style: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: '13px 16px',
    borderRadius: 13,
    border: 'none',
    cursor: 'pointer',
    fontSize: 15,
    fontWeight: 600,
    fontFamily: 'inherit',
    background: kind === 'primary' ? '#fff' : kind === 'danger' ? 'rgba(255,69,58,0.14)' : M.cardHi,
    color: kind === 'primary' ? CARLTON_NAVY : kind === 'danger' ? '#ff6961' : '#fff',
    opacity: disabled ? 0.4 : 1,
    ...style
  }
}, icon && /*#__PURE__*/React.createElement(Icon, {
  name: icon,
  size: 18
}), children);
const Card = ({
  children,
  style
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    background: M.card,
    border: `1px solid ${M.sep}`,
    borderRadius: 22,
    ...style
  }
}, children);
const SectionHeader = ({
  children,
  right
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    padding: '0 4px',
    margin: '22px 0 8px'
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    color: M.text2,
    fontSize: 13,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  }
}, children), right && /*#__PURE__*/React.createElement("span", {
  style: {
    color: M.text3,
    fontSize: 13
  }
}, right));

// Large page title with the season switch beside it; collapses into the nav bar on scroll
const LargeTitle = ({
  title,
  subtitle,
  onSeason
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    padding: '4px 4px 0'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12
  }
}, /*#__PURE__*/React.createElement("h1", {
  style: {
    margin: 0,
    fontSize: 32,
    fontWeight: 700,
    letterSpacing: '0.2px',
    color: '#fff',
    lineHeight: 1.15
  }
}, title), /*#__PURE__*/React.createElement(Segmented, {
  small: true,
  options: Object.keys(SEASONS).map(y => [y, y]),
  value: String(S_YEAR),
  onChange: y => {
    if (y !== String(S_YEAR) && onSeason) onSeason(y);
  }
})), subtitle && /*#__PURE__*/React.createElement("div", {
  style: {
    color: M.text2,
    fontSize: 15,
    marginTop: 3
  }
}, subtitle));

// Club logos are mostly dark (Carlton's is navy), so on the dark app they sit on a white disc
const LogoDisc = ({
  team,
  size = 40
}) => /*#__PURE__*/React.createElement("span", {
  style: {
    width: size,
    height: size,
    borderRadius: size / 2,
    background: 'rgba(255,255,255,0.95)',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
  }
}, /*#__PURE__*/React.createElement(ClubLogo, {
  team: team,
  size: Math.round(size * 0.74)
}));
const EmptyState = ({
  icon,
  title,
  text
}) => /*#__PURE__*/React.createElement(Card, {
  style: {
    marginTop: 18,
    padding: '34px 22px',
    textAlign: 'center'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 56,
    height: 56,
    borderRadius: 28,
    margin: '0 auto 14px',
    background: M.fill,
    color: M.text2,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: icon,
  size: 28
})), /*#__PURE__*/React.createElement("div", {
  style: {
    fontSize: 17,
    fontWeight: 600
  }
}, title), /*#__PURE__*/React.createElement("div", {
  className: "m-balance",
  style: {
    color: M.text2,
    fontSize: 15,
    marginTop: 6,
    lineHeight: 1.45
  }
}, text));
const Ring = ({
  value,
  max,
  size = 60
}) => {
  const r = (size - 6) / 2,
    c = 2 * Math.PI * r,
    done = value >= max;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: size,
      height: size,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    style: {
      transform: 'rotate(-90deg)'
    },
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: "rgba(255,255,255,0.1)",
    strokeWidth: "5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: done ? M.green : '#fff',
    strokeWidth: "5",
    strokeLinecap: "round",
    strokeDasharray: c,
    strokeDashoffset: c * (1 - Math.min(1, value / max)),
    style: {
      transition: `stroke-dashoffset 300ms ${EASE_OUT}`
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: OSWALD,
      fontSize: 20,
      fontWeight: 600
    }
  }, value));
};

// Visible part of the screen in px. On iPhones it shrinks while the keyboard is up.
const useVisibleViewport = () => {
  const read = () => {
    const vv = window.visualViewport;
    return vv ? {
      height: Math.round(vv.height),
      top: Math.round(vv.offsetTop)
    } : {
      height: window.innerHeight,
      top: 0
    };
  };
  const [view, setView] = useState(read);
  useEffect(() => {
    const vv = window.visualViewport;
    const update = () => setView(read());
    (vv || window).addEventListener('resize', update);
    if (vv) vv.addEventListener('scroll', update);
    window.addEventListener('orientationchange', update);
    return () => {
      (vv || window).removeEventListener('resize', update);
      if (vv) vv.removeEventListener('scroll', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);
  return view;
};

// After the iPhone keyboard closes, Safari can leave the page shifted up; put it back
const unshiftAfterKeyboard = () => setTimeout(() => window.scrollTo(0, 0), 60);

// Bottom sheet: tap the backdrop or Done to close. It renders into <body> (a portal): left inside
// the page's scroll area, iPhone Safari hands a swipe that hits the end of the list to the page
// behind it, so the list feels stuck. Heights are explicit pixels from the visible screen rather
// than flexbox shrinking, which older Safari gets wrong, so the list always fits above the keyboard.
// `pinned` stays above the scrolling part (e.g. the picker's search and filters). Changing
// `scrollKey` puts the list back at the top. Swipe the top of the sheet down (or tap the
// backdrop / Done) to close; it slides away rather than vanishing.
// How many sheets are open. While any is, the app behind steps back (.m-shell in the CSS).
let openSheets = 0;
const countSheet = d => {
  openSheets = Math.max(0, openSheets + d);
  document.documentElement.toggleAttribute('data-sheet-open', openSheets > 0);
};

// Motion, after Emil Kowalski's Vaul drawer: the iOS sheet curve; a transition rather than a
// keyframe animation, so a swipe or a tap on Done can interrupt it mid-flight; while dragging,
// the panel follows the finger directly (no React render per move); a quick flick closes it
// (speed, not just distance); dragging up meets friction instead of a hard stop; and it leaves
// faster than it arrives.
const Sheet = ({
  title,
  onClose,
  children,
  pinned,
  scrollKey
}) => {
  const view = useVisibleViewport();
  const headRef = useRef(null),
    bodyRef = useRef(null),
    panelRef = useRef(null),
    backRef = useRef(null);
  const [headH, setHeadH] = useState(64);
  const [shown, setShown] = useState(false);
  const [closing, setClosing] = useState(false);
  const drag = useRef(null);
  const counted = useRef(false);
  useLayoutEffect(() => {
    if (headRef.current) setHeadH(headRef.current.offsetHeight);
  });
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [scrollKey]);
  useEffect(() => {
    counted.current = true;
    countSheet(1);
    let r2;
    const r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => setShown(true));
    });
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
      if (counted.current) {
        counted.current = false;
        countSheet(-1);
      }
    };
  }, []);
  const panelMax = Math.max(240, view.height - 44);
  const hidden = !shown || closing;
  const panelT = `transform ${closing ? 300 : 450}ms ${EASE_DRAWER}`;
  const backT = `opacity ${closing ? 250 : 350}ms ease`;
  const close = () => {
    if (closing) return;
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    if (counted.current) {
      counted.current = false;
      countSheet(-1);
    }
    setClosing(true);
    setTimeout(onClose, REDUCED_MOTION ? 200 : 300);
  };
  const down = e => {
    if (drag.current || closing || REDUCED_MOTION) return; // one finger at a time
    if (e.target.closest('input, button, select')) return;
    drag.current = {
      id: e.pointerId,
      y: e.clientY,
      t: performance.now(),
      dy: 0,
      h: panelRef.current.offsetHeight
    };
    panelRef.current.style.transition = 'none';
    backRef.current.style.transition = 'none';
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };
  const move = e => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    const raw = e.clientY - d.y;
    d.dy = raw >= 0 ? raw : -Math.pow(-raw, 0.6);
    panelRef.current.style.transform = `translateY(${d.dy}px)`;
    backRef.current.style.opacity = String(1 - Math.min(1, Math.max(0, d.dy) / d.h) * 0.7);
  };
  const up = e => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    drag.current = null;
    const speed = d.dy / Math.max(1, performance.now() - d.t); // px per ms, downwards
    if (d.dy > d.h * 0.25 || d.dy > 12 && speed > 0.4) {
      close();
      return;
    }
    panelRef.current.style.transition = panelT;
    panelRef.current.style.transform = 'translateY(0)';
    backRef.current.style.transition = backT;
    backRef.current.style.opacity = '1';
  };
  return ReactDOM.createPortal(/*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      left: 0,
      right: 0,
      top: view.top,
      height: view.height,
      zIndex: 4000,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      fontFamily: M.font,
      color: '#fff',
      fontVariantNumeric: 'tabular-nums',
      pointerEvents: closing ? 'none' : 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: backRef,
    onClick: close,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0,0,0,0.5)',
      opacity: hidden ? 0 : 1,
      transition: backT
    }
  }), /*#__PURE__*/React.createElement("div", {
    ref: panelRef,
    style: {
      position: 'relative',
      maxHeight: panelMax,
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      background: '#0e1a30',
      borderRadius: '22px 22px 0 0',
      boxShadow: '0 -10px 40px rgba(0,0,0,0.45)',
      ...(REDUCED_MOTION ? {
        opacity: hidden ? 0 : 1,
        transition: 'opacity 200ms ease'
      } : {
        transform: hidden ? 'translateY(100%)' : 'translateY(0)',
        transition: panelT
      })
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: headRef,
    onPointerDown: down,
    onPointerMove: move,
    onPointerUp: up,
    onPointerCancel: up,
    style: {
      flexShrink: 0,
      touchAction: 'none',
      cursor: 'grab'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      paddingTop: 7
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 5,
      borderRadius: 3,
      background: 'rgba(255,255,255,0.25)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '64px 1fr 64px',
      alignItems: 'center',
      padding: '6px 12px 10px'
    }
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: 'center',
      fontSize: 17,
      fontWeight: 600,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    onClick: close,
    className: "m-hit",
    style: {
      position: 'relative',
      justifySelf: 'end',
      padding: '6px 4px',
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: '#fff',
      fontSize: 17,
      fontWeight: 600,
      fontFamily: 'inherit'
    }
  }, "Done")), pinned && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px'
    }
  }, pinned)), /*#__PURE__*/React.createElement("div", {
    ref: bodyRef,
    style: {
      maxHeight: panelMax - headH,
      overflowY: 'auto',
      overscrollBehavior: 'contain',
      WebkitOverflowScrolling: 'touch',
      padding: '0 16px calc(20px + env(safe-area-inset-bottom))'
    }
  }, children))), document.body);
};

// ---- Best 23 ----

const SlotTile = ({
  label,
  player,
  onTap,
  highlight
}) => /*#__PURE__*/React.createElement("button", {
  onClick: onTap,
  "aria-label": player ? `${label}: ${player.name}` : `Add ${label}`,
  style: {
    position: 'relative',
    minWidth: 0,
    height: 104,
    padding: '18px 6px 10px',
    borderRadius: 16,
    background: player ? M.cardHi : 'rgba(255,255,255,0.025)',
    border: highlight ? '2px solid #fff' : `1px solid ${player ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.06)'}`,
    boxShadow: highlight ? '0 0 0 4px rgba(255,255,255,0.14)' : 'none',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    color: '#fff',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: `transform 160ms ${EASE_OUT}, background-color 150ms ease, box-shadow 150ms ease`
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    position: 'absolute',
    top: 7,
    left: 9,
    fontSize: 10.5,
    fontWeight: 600,
    color: M.text3,
    letterSpacing: '0.3px'
  }
}, label), player && player.captain && /*#__PURE__*/React.createElement("span", {
  style: {
    position: 'absolute',
    top: 6,
    right: 7,
    width: 18,
    height: 18,
    borderRadius: 9,
    background: M.gold,
    color: '#2a1d00',
    fontSize: 10,
    fontWeight: 800,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
}, "C"), player ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PlayerPhoto, {
  player: player,
  size: 42
}), /*#__PURE__*/React.createElement("span", {
  style: {
    display: 'flex',
    alignItems: 'baseline',
    gap: 5,
    maxWidth: '100%',
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: OSWALD,
    fontSize: 18,
    fontWeight: 600,
    lineHeight: 1,
    flexShrink: 0
  }
}, numLabel(player)), /*#__PURE__*/React.createElement("span", {
  style: {
    fontSize: 13.5,
    fontWeight: 600,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  }
}, surname(player)))) : /*#__PURE__*/React.createElement("span", {
  style: {
    width: 34,
    height: 34,
    borderRadius: 17,
    background: 'rgba(255,255,255,0.07)',
    color: M.text2,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -6
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "plus",
  size: 18
})));

// Pick a player for one slot. Opens filtered to the slot's line; only unpicked players.
// When `onSkip` is set the picker is filling empty slots in a row: after each pick the parent
// hands it the next empty slot, and the filter resets to suit that slot.
const slotFilter = t => {
  if (t.bench !== undefined) return 'ALL';
  if (t.key === 'R') return 'RUCK';
  return LINE_FILTER[TEAM_LINES.find(l => l.slots.some(s => s.key === t.key)).key];
};
const targetKey = t => t.bench !== undefined ? `IC${t.bench}` : t.key;
const PickerSheet = ({
  target,
  board,
  onPick,
  onClose,
  onSkip,
  picked
}) => {
  const [pos, setPos] = useState(() => slotFilter(target));
  const [query, setQuery] = useState('');
  useEffect(() => {
    setPos(slotFilter(target));
    setQuery('');
  }, [targetKey(target)]);
  const [byRating, setByRating] = useState(false);
  const ra = useMemo(ratingAverages, []);
  const q = query.trim();
  const avail = S_PLAYERS.filter(p => !board[p.id]).filter(p => pos === 'ALL' || p.position === pos).filter(p => !q || (/^\d+$/.test(q) ? String(p.number) === q : normName(p.name).includes(normName(q)))).sort((a, b) => byRating ? (ra.avg[b.name] ?? -99) - (ra.avg[a.name] ?? -99) : a.number - b.number);
  return /*#__PURE__*/React.createElement(Sheet, {
    title: targetLabel(target),
    onClose: onClose,
    scrollKey: targetKey(target),
    pinned: /*#__PURE__*/React.createElement(React.Fragment, null, onSkip && /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        margin: '-4px 2px 10px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: M.text2,
        fontSize: 14
      }
    }, "Pick ", Math.min(23, picked + 1), " of 23"), /*#__PURE__*/React.createElement("button", {
      onClick: onSkip,
      style: {
        border: 'none',
        background: 'transparent',
        color: '#fff',
        fontSize: 15,
        fontWeight: 600,
        fontFamily: 'inherit',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        padding: '4px 0'
      }
    }, "Skip ", /*#__PURE__*/React.createElement(Icon, {
      name: "chevR",
      size: 16,
      width: 2.2
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement("label", {
      style: {
        flex: 1,
        minWidth: 0,
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '0 10px',
        height: 38,
        borderRadius: 10,
        background: M.fill,
        color: M.text3
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 17
    }), /*#__PURE__*/React.createElement("input", {
      value: query,
      onChange: e => setQuery(e.target.value),
      placeholder: "Search players",
      spellCheck: false,
      onBlur: unshiftAfterKeyboard,
      style: {
        flex: 1,
        minWidth: 0,
        border: 'none',
        outline: 'none',
        background: 'transparent',
        color: '#fff',
        fontSize: 16,
        fontFamily: 'inherit'
      }
    })), /*#__PURE__*/React.createElement(Segmented, {
      small: true,
      options: [['no', 'No.'], ['rt', 'Rating']],
      value: byRating ? 'rt' : 'no',
      onChange: k => setByRating(k === 'rt')
    })), /*#__PURE__*/React.createElement(Segmented, {
      options: [['ALL', 'All'], ['DEF', 'Def'], ['MID', 'Mid'], ['RUCK', 'Ruck'], ['FWD', 'Fwd']],
      value: pos,
      onChange: setPos,
      style: {
        marginBottom: 6
      }
    }))
  }, avail.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      color: M.text2,
      fontSize: 15,
      textAlign: 'center',
      padding: '30px 10px'
    }
  }, q ? `Nobody left matching “${q}”` : `No ${pos === 'ALL' ? '' : (POS_NAMES[pos] || pos).toLowerCase() + 's '}left to pick`, pos !== 'ALL' && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(MButton, {
    onClick: () => setPos('ALL'),
    style: {
      margin: '0 auto'
    }
  }, "Show everyone"))), avail.map(p => /*#__PURE__*/React.createElement("button", {
    key: p.id,
    onClick: () => onPick(p.id),
    className: "m-row",
    "data-player-row": "",
    style: {
      width: 'calc(100% + 16px)',
      margin: '0 -8px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '9px 8px',
      background: 'transparent',
      border: 'none',
      borderRadius: 12,
      color: '#fff',
      cursor: 'pointer',
      textAlign: 'left',
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement(PlayerPhoto, {
    player: p,
    size: 44
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      alignSelf: 'stretch',
      borderBottom: `1px solid ${M.sep}`,
      paddingBottom: 9,
      marginBottom: -9
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: OSWALD,
      fontSize: 20,
      fontWeight: 600,
      minWidth: 26,
      textAlign: 'center'
    }
  }, numLabel(p)), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 16,
      fontWeight: 600,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, p.name, p.captain ? ' (c)' : ''), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 13,
      color: M.text2,
      marginTop: 1
    }
  }, POS_NAMES[p.position] || p.position, " \xB7 ", p.height, "cm \xB7 ", ageLabel(p.dob, ''))), ra.avg[p.name] !== undefined && /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: 'right',
      paddingRight: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      color: '#60a5fa',
      fontSize: 16,
      fontWeight: 600
    }
  }, ra.avg[p.name].toFixed(1)), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      color: M.text3,
      fontSize: 11
    }
  }, ra.year === S_YEAR ? 'avg' : `${ra.year} avg`))))));
};
const MobileTeam = ({
  board,
  setBoard,
  votes,
  showToast,
  onSeason,
  setNavTitle,
  intro
}) => {
  const a = slotsFromBoard(board);
  const [picker, setPicker] = useState(null);
  const [detail, setDetail] = useState(null);
  const [moving, setMoving] = useState(null);
  const getT = (as, t) => t.bench !== undefined ? as.bench[t.bench] : as.slots[t.key];
  const setT = (as, t, id) => {
    if (t.bench !== undefined) as.bench[t.bench] = id || null;else if (id) as.slots[t.key] = id;else delete as.slots[t.key];
  };
  const draft = () => ({
    slots: {
      ...a.slots
    },
    bench: [...a.bench],
    extra: [...a.extra]
  });
  const commit = next => setBoard(prev => boardFromSlots(next, prev));
  const place = (t, id) => {
    const n = draft();
    setT(n, t, id);
    commit(n);
    return n;
  };
  // Team-sheet order for filling: B, HB, C, HF, F, FOL, then interchange
  const ORDER = [...TEAM_SLOTS.map(s => ({
    key: s.key
  })), ...[0, 1, 2, 3, 4].map(i => ({
    bench: i
  }))];
  const nextEmpty = (as, after) => {
    const i = ORDER.findIndex(t => sameTarget(t, after));
    for (let k = 1; k < ORDER.length; k++) {
      const t = ORDER[(i + k) % ORDER.length];
      if (!getT(as, t)) return t;
    }
    return null;
  };
  const swap = (from, to) => {
    const n = draft();
    const x = getT(n, from),
      y = getT(n, to);
    setT(n, to, x);
    setT(n, from, y);
    commit(n);
  };
  const remove = t => {
    const pl = playerById(getT(a, t));
    const before = board;
    const n = draft();
    setT(n, t, null);
    commit(n);
    showToast(`${pl ? pl.name : 'Player'} removed`, () => setBoard(before));
  };
  const removeExtra = id => {
    const before = board;
    setBoard(prev => {
      const n = {
        ...prev
      };
      delete n[id];
      return n;
    });
    showToast(`${playerById(id).name} removed`, () => setBoard(before));
  };
  const tap = t => {
    if (moving) {
      if (!sameTarget(moving.target, t)) swap(moving.target, t);
      setMoving(null);
      return;
    }
    const id = getT(a, t);
    if (id) setDetail({
      target: t,
      id
    });else setPicker({
      target: t,
      chain: true
    });
  };
  const fieldCount = TEAM_SLOTS.filter(s => a.slots[s.key]).length + a.extra.length;
  const benchCount = a.bench.filter(Boolean).length;
  const selected = S_PLAYERS.filter(p => board[p.id]);
  const {
    comp,
    warnings
  } = teamBalance(selected, fieldCount);
  const complete = fieldCount === 18 && benchCount === 5;
  const detailPlayer = detail && playerById(detail.id);
  useEffect(() => {
    setNavTitle(`Best 23 · ${selected.length}/23`);
  }, [selected.length]);
  const copyText = async () => {
    const text = teamText(board);
    try {
      await navigator.clipboard.writeText(text);
      showToast('Team copied');
      return;
    } catch {}
    if (navigator.share) {
      try {
        await navigator.share({
          text
        });
        return;
      } catch {}
    }
    window.prompt('Copy your team:', text);
  };
  const tile = (t, label) => {
    const pl = playerById(getT(a, t));
    return /*#__PURE__*/React.createElement(SlotTile, {
      key: t.key || 'b' + t.bench,
      label: label,
      player: pl,
      onTap: () => tap(t),
      highlight: moving && sameTarget(moving.target, t)
    });
  };
  const grid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: 8
  };
  return /*#__PURE__*/React.createElement("div", {
    className: intro ? 'm-stagger' : undefined
  }, /*#__PURE__*/React.createElement(LargeTitle, {
    title: "Best 23",
    subtitle: `${S_YEAR} season · ${selected.length} of 23 picked`,
    onSeason: onSeason
  }), /*#__PURE__*/React.createElement(Card, {
    style: {
      marginTop: 16,
      padding: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Ring, {
    value: selected.length,
    max: 23
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 600
    }
  }, complete ? 'Team complete' : selected.length ? `${Math.max(0, 23 - selected.length)} to pick` : 'Pick your 23'), /*#__PURE__*/React.createElement("div", {
    style: {
      color: M.text2,
      fontSize: 14,
      marginTop: 2
    }
  }, selected.length ? `${fieldCount}/18 on field · ${benchCount}/5 interchange` : 'Tap any spot to start'))), comp && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      marginTop: 14,
      paddingTop: 14,
      borderTop: `1px solid ${M.sep}`
    }
  }, [['Avg age', comp.age.toFixed(1)], ['Avg height', `${Math.round(comp.height)}`], ['Talls', comp.talls], ['Rucks', comp.rucks]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 600
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      color: M.text3,
      fontSize: 12,
      marginTop: 1
    }
  }, l)))), warnings.map(w => /*#__PURE__*/React.createElement("div", {
    key: w,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginTop: 12,
      color: M.warn,
      fontSize: 14,
      fontWeight: 500
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "alert",
    size: 17
  }), " ", w))), moving && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: `calc(${M.navH} + 8px)`,
      zIndex: 5,
      marginTop: 14,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 10px 10px 14px',
      background: 'rgba(255,255,255,0.96)',
      color: CARLTON_NAVY,
      borderRadius: 14,
      boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
      fontSize: 15,
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "swap",
    size: 19
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, "Tap where ", surname(playerById(moving.id)), " should go"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setMoving(null),
    style: {
      border: 'none',
      borderRadius: 9,
      padding: '7px 12px',
      background: CARLTON_NAVY,
      color: '#fff',
      fontSize: 14,
      fontWeight: 600,
      fontFamily: 'inherit',
      cursor: 'pointer'
    }
  }, "Cancel")), TEAM_LINES.map(line => /*#__PURE__*/React.createElement("div", {
    key: line.key
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    right: `${line.slots.filter(s => a.slots[s.key]).length}/3`
  }, LINE_NAMES[line.key]), /*#__PURE__*/React.createElement("div", {
    style: grid
  }, line.slots.map(s => tile({
    key: s.key
  }, s.pos))))), /*#__PURE__*/React.createElement(SectionHeader, {
    right: `${benchCount}/5`
  }, "Interchange"), /*#__PURE__*/React.createElement("div", {
    style: grid
  }, [0, 1, 2, 3, 4].map(i => tile({
    bench: i
  }, `IC${i + 1}`))), a.extra.length > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(SectionHeader, null, "Also on the field (desktop board)"), /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: '4px 14px'
    }
  }, a.extra.map((id, i) => /*#__PURE__*/React.createElement("div", {
    key: id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 0',
      borderTop: i ? `1px solid ${M.sep}` : 'none'
    }
  }, /*#__PURE__*/React.createElement(PlayerPhoto, {
    player: playerById(id),
    size: 32
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 15,
      fontWeight: 600
    }
  }, playerById(id).name), /*#__PURE__*/React.createElement("button", {
    onClick: () => removeExtra(id),
    style: {
      border: 'none',
      background: 'transparent',
      color: '#ff6961',
      fontSize: 15,
      fontWeight: 600,
      fontFamily: 'inherit',
      cursor: 'pointer'
    }
  }, "Remove"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10,
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement(MButton, {
    kind: complete ? 'primary' : 'secondary',
    icon: "share",
    onClick: () => saveTeamSheet(board, true),
    disabled: !selected.length
  }, "Share team"), /*#__PURE__*/React.createElement(MButton, {
    icon: "copy",
    onClick: copyText,
    disabled: !selected.length
  }, "Copy as text")), picker && /*#__PURE__*/React.createElement(PickerSheet, {
    target: picker.target,
    board: board,
    picked: selected.length,
    onClose: () => setPicker(null),
    onSkip: picker.chain ? () => {
      const nxt = nextEmpty(a, picker.target);
      setPicker(nxt && !sameTarget(nxt, picker.target) ? {
        target: nxt,
        chain: true
      } : null);
    } : null,
    onPick: id => {
      const n = place(picker.target, id);
      const nxt = picker.chain ? nextEmpty(n, picker.target) : null;
      setPicker(nxt ? {
        target: nxt,
        chain: true
      } : null);
    }
  }), detailPlayer && /*#__PURE__*/React.createElement(Sheet, {
    title: targetLabel(detail.target),
    onClose: () => setDetail(null)
  }, /*#__PURE__*/React.createElement(PlayerSummary, {
    player: detailPlayer,
    votes: votes
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 8,
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(MButton, {
    icon: "swap",
    onClick: () => {
      setMoving({
        target: detail.target,
        id: detail.id
      });
      setDetail(null);
    }
  }, "Move"), /*#__PURE__*/React.createElement(MButton, {
    icon: "replace",
    onClick: () => {
      setPicker({
        target: detail.target,
        chain: false
      });
      setDetail(null);
    }
  }, "Change"), /*#__PURE__*/React.createElement(MButton, {
    kind: "danger",
    icon: "trash",
    onClick: () => {
      remove(detail.target);
      setDetail(null);
    }
  }, "Remove"))));
};

// ---- B&F votes ----

const RANK_COLORS = {
  1: '#f5b83d',
  2: '#c7cfda',
  3: '#d4915a'
};
// One distinct colour per vote (the desktop's scoreColors share amber for 1 and 2)
const VOTE_COLORS = ['#ff6b6b', '#ff9f43', '#ffd166', '#4cd964', '#60a5fa'];

// The 0-4 control. Changing a vote slides the coloured thumb across (it's moving on screen);
// a first vote fades in on the spot from 0.9 scale, never from nothing.
const VoteBar = ({
  score,
  name,
  onPick
}) => {
  const has = score !== undefined && score !== null;
  const prev = useRef({
    has,
    at: has ? score : 2
  });
  const at = has ? score : prev.current.at;
  const slide = has && prev.current.has && !REDUCED_MOTION;
  useEffect(() => {
    prev.current = {
      has,
      at
    };
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      padding: 2,
      marginTop: 10,
      borderRadius: 10,
      background: M.fill
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      top: 2,
      bottom: 2,
      left: 2,
      width: 'calc((100% - 4px) / 5)',
      transform: `translateX(${at * 100}%)`,
      transition: slide ? `transform 220ms ${EASE_OUT}` : 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      height: '100%',
      borderRadius: 8,
      background: VOTE_COLORS[at],
      boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
      opacity: has ? 1 : 0,
      transform: has || REDUCED_MOTION ? 'none' : 'scale(0.9)',
      transition: `opacity 150ms ease, transform 180ms ${EASE_OUT}, background-color 200ms ease`
    }
  })), [0, 1, 2, 3, 4].map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    onClick: () => onPick(s),
    "aria-label": `${s} votes for ${name}`,
    style: {
      position: 'relative',
      height: 40,
      borderRadius: 8,
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'transparent',
      color: has && score === s ? '#07101f' : 'rgba(255,255,255,0.7)',
      fontSize: 17,
      fontWeight: 600,
      transition: `color 150ms ease, transform 160ms ${EASE_OUT}`
    }
  }, s)));
};

// ---- Votes on the phone ----
const TEAM_SIZE = 23;
// Shown once every player in a round has a vote: says where the votes have got to
const doneText = sync => {
  const st = sync && sync.status;
  if (!st) return 'All voted';
  if (st.state === 'offline') return 'All voted · will send when you have signal';
  if (st.state === 'syncing') return 'All voted · sending…';
  if (st.state === 'error') return 'All voted · sync needs attention';
  return 'All voted · sent to your other devices';
};

// Squiggle games → { round: { for, against, result } }, matched to the fixture by opponent in
// date order
const parseSquiggleGames = games => {
  const merged = {};
  const taken = {};
  games.filter(g => g.complete === 100).sort((a, b) => (a.unixtime || 0) - (b.unixtime || 0)).forEach(g => {
    const carltonHome = g.hteam === 'Carlton';
    const oppRaw = carltonHome ? g.ateam : g.hteam;
    const opp = SQUIGGLE_NAMES[oppRaw] || oppRaw;
    const fx = S_FIXTURE.find(f => f.opponent === opp && !taken[f.round]);
    if (!fx) return;
    taken[fx.round] = true;
    const forScore = carltonHome ? g.hscore : g.ascore;
    const against = carltonHome ? g.ascore : g.hscore;
    merged[fx.round] = {
      for: forScore,
      against,
      result: forScore === against ? 'D' : g.winner === 'Carlton' ? 'W' : 'L'
    };
  });
  return merged;
};
const fetchSquiggleResults = async () => {
  const api = `https://api.squiggle.com.au/?q=games;year=${S_YEAR};team=3`;
  for (const url of [api, 'https://api.allorigins.win/raw?url=' + encodeURIComponent(api)]) {
    try {
      const resp = await fetch(url);
      if (!resp.ok) continue;
      const data = await resp.json();
      const merged = parseSquiggleGames(data.games || []);
      if (Object.keys(merged).length) return merged;
    } catch {}
  }
  return null;
};
// A game that finished (2.5 hours after the bounce) but has no score saved yet
const resultsDue = results => S_FIXTURE.some(g => g.start && !results[g.round] && Date.now() - new Date(g.start).getTime() > 2.5 * 3600 * 1000);
// Scores for the phone: the bundled ones plus any fetched from Squiggle, fetched by themselves
// once a game has finished
const useLiveResults = () => {
  const [results, setResults] = useState(() => ({
    ...S_RESULTS,
    ...loadJSON(`carlton-results-${S_YEAR}`)
  }));
  useEffect(() => {
    if (!resultsDue(results)) return;
    let off = false;
    fetchSquiggleResults().then(merged => {
      if (off || !merged) return;
      setResults(prev => {
        const next = {
          ...prev,
          ...merged
        };
        try {
          localStorage.setItem(`carlton-results-${S_YEAR}`, JSON.stringify(next));
        } catch {}
        return next;
      });
    });
    return () => {
      off = true;
    };
  }, []);
  return results;
};
const MobileVotes = ({
  votes,
  setVotes,
  ratings,
  results,
  board,
  sync,
  onSeason,
  setNavTitle,
  intro
}) => {
  const playable = S_FIXTURE.filter(g => g.opponent !== 'BYE');
  const playedIn = r => Object.entries(ratings[r] || {}).filter(([, d]) => d && d.rating !== null && d.rating !== undefined).map(([id, d]) => ({
    player: playerById(+id),
    rating: d.rating,
    tog: d.tog
  })).filter(x => x.player).sort((x, y) => y.rating - x.rating);
  const hasVote = (p, r) => votes[p.id]?.[r] !== undefined && votes[p.id]?.[r] !== null;
  const scoredIn = r => S_PLAYERS.filter(p => hasVote(p, r)).length;
  // Who played: Wheelo ratings when the round has them. Without (a new season, before stats are
  // loaded), it's whoever you've voted for plus last week's team, or your Best 23 in the first
  // game, so the likely 23 are already listed and you add or skip the changes.
  const likelyTeam = r => {
    const at = playable.findIndex(g => g.round === r);
    const earlier = playable.slice(0, Math.max(0, at)).reverse().find(g => scoredIn(g.round) > 0);
    const base = earlier ? S_PLAYERS.filter(p => hasVote(p, earlier.round)) : S_PLAYERS.filter(p => board && board[p.id]);
    const ids = new Set([...S_PLAYERS.filter(p => hasVote(p, r)), ...base].map(p => p.id));
    return S_PLAYERS.filter(p => ids.has(p.id)).sort((a, b) => (a.number ?? 99) - (b.number ?? 99)).map(p => ({
      player: p
    }));
  };
  const targetFor = r => playedIn(r).length || TEAM_SIZE;
  const started = g => !!g.start && new Date(g.start).getTime() <= Date.now();
  const inUse = g => playedIn(g.round).length > 0 || scoredIn(g.round) > 0;

  // Opens on the latest game that's been played (or has votes or ratings): the one you most
  // likely want to vote on, straight after the siren
  const [round, setRound] = useState(() => {
    const live = playable.filter(g => started(g) || inUse(g));
    return (live[live.length - 1] || playable[0] || {}).round;
  });
  const [view, setView] = useState('vote');
  const [showAll, setShowAll] = useState(false);
  const rowRefs = useRef({});
  const idx = playable.findIndex(g => g.round === round);
  const game = playable[idx];
  const rated = game ? playedIn(round) : [];
  const played = rated.length ? rated : game ? likelyTeam(round) : [];
  const scored = game ? scoredIn(round) : 0;
  const target = game ? targetFor(round) : null;
  useEffect(() => {
    setNavTitle(game ? `${game.round} v ${game.opponent} · ${scored}${target ? '/' + target : ''}` : 'B&F votes');
  }, [round, scored, target]);
  if (!playable.length) {
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(LargeTitle, {
      title: "B&F votes",
      subtitle: `${S_YEAR} season`,
      onSeason: onSeason
    }), /*#__PURE__*/React.createElement(EmptyState, {
      icon: "medal",
      title: `No ${S_YEAR} fixture yet`,
      text: `Voting opens once the ${S_YEAR} fixture is released. Your 2026 votes are under 2026.`
    }));
  }
  const res = (results || S_RESULTS)[round];
  const playedIds = new Set(played.map(x => x.player.id));
  const others = S_PLAYERS.filter(p => !playedIds.has(p.id)).sort((a, b) => (a.number ?? 99) - (b.number ?? 99)).map(p => ({
    player: p
  }));
  const list = played.length ? showAll ? [...played, ...others] : played : others;
  const ratedRounds = playable.filter(inUse);
  const doneRounds = ratedRounds.filter(g => scoredIn(g.round) >= targetFor(g.round)).length;
  const setScore = (pid, s) => {
    const off = votes[pid]?.[round] === s;
    setVotes(prev => ({
      ...prev,
      [pid]: {
        ...prev[pid],
        [round]: off ? undefined : s
      }
    }));
    if (navigator.vibrate) navigator.vibrate(8);
    if (off) return;
    const at = list.findIndex(x => x.player.id === pid);
    const next = list.slice(at + 1).find(x => votes[x.player.id]?.[round] === undefined || votes[x.player.id]?.[round] === null);
    // Scroll the tab's own list only. scrollIntoView also nudges the page on iPhones,
    // which leaves every later tap landing above the finger.
    if (next) setTimeout(() => {
      const el = rowRefs.current[next.player.id];
      const sc = el && el.closest('[data-scroller]');
      if (!sc) return;
      const r = el.getBoundingClientRect(),
        sr = sc.getBoundingClientRect();
      sc.scrollTo({
        top: sc.scrollTop + (r.top - sr.top) - (sc.clientHeight - r.height) / 2,
        behavior: REDUCED_MOTION ? 'auto' : 'smooth'
      });
    }, 140);
  };
  const roundStatus = r => {
    const n = targetFor(r),
      s = scoredIn(r);
    return !s && !playedIn(r).length ? '' : s >= n ? '  ✓' : s ? `  (${n - s} left)` : '';
  };
  const totals = S_PLAYERS.map(p => {
    const vs = Object.values(votes[p.id] || {}).filter(v => v !== undefined && v !== null);
    return {
      player: p,
      total: vs.reduce((s, v) => s + v, 0),
      games: vs.length
    };
  }).filter(x => x.games > 0).sort((a, b) => b.total - a.total);
  const rankOf = x => totals.findIndex(y => y.total === x.total) + 1;
  const teamSide = (name, score, align) => /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: align,
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(LogoDisc, {
    team: name,
    size: 48
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: M.text2,
      fontWeight: 500
    }
  }, name), score !== undefined && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: OSWALD,
      fontSize: 30,
      fontWeight: 600,
      lineHeight: 1
    }
  }, score));
  return /*#__PURE__*/React.createElement("div", {
    className: intro ? 'm-stagger' : undefined
  }, /*#__PURE__*/React.createElement(LargeTitle, {
    title: "B&F votes",
    onSeason: onSeason,
    subtitle: ratedRounds.length ? `${S_YEAR} season · ${doneRounds} of ${ratedRounds.length} rounds voted` : `${S_YEAR} season · first game ${[playable[0].date, playable[0].time].filter(Boolean).join(', ')}`
  }), /*#__PURE__*/React.createElement(Segmented, {
    options: [['vote', 'Vote'], ['board', 'Leaderboard']],
    value: view,
    onChange: setView,
    style: {
      marginTop: 16
    }
  }), view === 'board' ? totals.length === 0 ? /*#__PURE__*/React.createElement(EmptyState, {
    icon: "medal",
    title: "No votes yet",
    text: "Votes you give each round add up here."
  }) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "m-stagger",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
      gap: 8,
      marginTop: 16,
      alignItems: 'end'
    }
  }, [totals[1], totals[0], totals[2]].map((x, i) => x ? /*#__PURE__*/React.createElement(Card, {
    key: x.player.id,
    style: {
      padding: i === 1 ? '16px 8px 14px' : '12px 8px',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: i === 1 ? 62 : 52,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(PlayerPhoto, {
    player: x.player,
    size: i === 1 ? 62 : 52
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: -4,
      bottom: -4,
      width: 22,
      height: 22,
      borderRadius: 11,
      background: RANK_COLORS[rankOf(x)] || M.fill,
      color: '#1a1300',
      fontSize: 12,
      fontWeight: 800,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '2px solid #0b1424'
    }
  }, rankOf(x))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      marginTop: 10,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, surname(x.player)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: OSWALD,
      fontSize: i === 1 ? 30 : 24,
      fontWeight: 600,
      lineHeight: 1.1,
      marginTop: 2
    }
  }, x.total), /*#__PURE__*/React.createElement("div", {
    style: {
      color: M.text3,
      fontSize: 12
    }
  }, x.games, " gm")) : /*#__PURE__*/React.createElement("span", {
    key: i
  }))), totals.length > 3 && /*#__PURE__*/React.createElement(Card, {
    style: {
      marginTop: 12,
      padding: '2px 14px'
    }
  }, totals.slice(3).map((x, i) => /*#__PURE__*/React.createElement("div", {
    key: x.player.id,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '10px 0',
      borderTop: i ? `1px solid ${M.sep}` : 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      textAlign: 'center',
      color: M.text3,
      fontSize: 15,
      fontWeight: 600
    }
  }, rankOf(x)), /*#__PURE__*/React.createElement(PlayerPhoto, {
    player: x.player,
    size: 36
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 16,
      fontWeight: 600,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, x.player.name), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      color: M.text2,
      fontSize: 13
    }
  }, x.games, " gm \xB7 ", (x.total / x.games).toFixed(2), " avg")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: OSWALD,
      fontSize: 22,
      fontWeight: 600
    }
  }, x.total))))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Card, {
    style: {
      marginTop: 16,
      padding: '12px 12px 16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "chevL",
    label: "Previous round",
    size: 36,
    disabled: idx <= 0,
    onClick: () => idx > 0 && setRound(playable[idx - 1].round)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      flex: 1,
      minWidth: 0,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 17,
      fontWeight: 600
    }
  }, roundName(game), " ", /*#__PURE__*/React.createElement(Icon, {
    name: "chevD",
    size: 16,
    width: 2.2
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      color: M.text2,
      fontSize: 13,
      marginTop: 1,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, [game.date, game.venue].filter(Boolean).join(' · ')), /*#__PURE__*/React.createElement("select", {
    value: round,
    onChange: e => {
      setRound(e.target.value);
      e.target.blur();
    },
    onBlur: unshiftAfterKeyboard,
    "aria-label": "Round",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      opacity: 0,
      fontSize: 16,
      cursor: 'pointer'
    }
  }, playable.map(g => /*#__PURE__*/React.createElement("option", {
    key: g.round,
    value: g.round
  }, g.round, " ", g.home ? 'vs' : '@', " ", g.opponent, roundStatus(g.round))))), /*#__PURE__*/React.createElement(IconButton, {
    icon: "chevR",
    label: "Next round",
    size: 36,
    disabled: idx >= playable.length - 1,
    onClick: () => idx < playable.length - 1 && setRound(playable[idx + 1].round)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      marginTop: 16
    }
  }, teamSide('Carlton', res ? res.for : undefined, 'center'), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      minWidth: 64
    }
  }, res ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      padding: '4px 11px',
      borderRadius: 999,
      fontSize: 13,
      fontWeight: 700,
      background: res.result === 'W' ? 'rgba(52,199,89,0.18)' : res.result === 'D' ? 'rgba(255,207,102,0.18)' : 'rgba(255,69,58,0.18)',
      color: res.result === 'W' ? '#4cd964' : res.result === 'D' ? M.warn : '#ff6961'
    }
  }, res.result === 'W' ? 'Won' : res.result === 'D' ? 'Drew' : 'Lost') : /*#__PURE__*/React.createElement("span", {
    style: {
      color: M.text3,
      fontSize: 15,
      fontWeight: 600
    }
  }, game.home ? 'vs' : '@')), teamSide(game.opponent, res ? res.against : undefined, 'center')), target && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 13,
      color: M.text2,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", null, scored >= target ? doneText(sync) : `${scored} of ${target} voted`), /*#__PURE__*/React.createElement("span", null, Math.round(scored / target * 100), "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 6,
      borderRadius: 3,
      background: M.fill,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      width: '100%',
      borderRadius: 3,
      background: scored >= target ? M.green : '#fff',
      transform: `translateX(${Math.min(100, scored / target * 100) - 100}%)`,
      transition: `transform 300ms ${EASE_OUT}, background-color 200ms ease`
    }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      color: M.text3,
      fontSize: 13,
      textAlign: 'center',
      margin: '14px 0 4px'
    }
  }, "0 poor \xB7 1 OK \xB7 2 good \xB7 3 very good \xB7 4 best on ground"), !rated.length && /*#__PURE__*/React.createElement("div", {
    style: {
      color: M.text2,
      fontSize: 14,
      textAlign: 'center',
      padding: '6px 0 2px',
      lineHeight: 1.4
    },
    className: "m-balance"
  }, scoredIn(round) || playable.slice(0, idx).some(g => scoredIn(g.round)) ? 'Last week’s team is listed. Skip anyone who didn’t play and add the changes below.' : 'Your Best 23 is listed. Skip anyone who didn’t play and add the changes below.'), list.map(({
    player: p,
    rating,
    tog
  }) => {
    const score = votes[p.id]?.[round];
    return /*#__PURE__*/React.createElement("div", {
      key: p.id,
      ref: el => {
        rowRefs.current[p.id] = el;
      }
    }, /*#__PURE__*/React.createElement(Card, {
      style: {
        marginTop: 10,
        padding: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement(PlayerPhoto, {
      player: p,
      size: 40
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: OSWALD,
        fontSize: 20,
        fontWeight: 600,
        minWidth: 24,
        textAlign: 'center'
      }
    }, numLabel(p)), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        fontSize: 16,
        fontWeight: 600,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    }, p.name), rating !== undefined && /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        fontSize: 13,
        color: M.text2
      }
    }, "Rating ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: rating >= 15 ? '#4cd964' : rating >= 8 ? M.warn : M.text2,
        fontWeight: 600
      }
    }, rating.toFixed(1)), tog ? ` · ${Math.round(tog)}% game time` : ''))), /*#__PURE__*/React.createElement(VoteBar, {
      score: score,
      name: p.name,
      onPick: s => setScore(p.id, s)
    })));
  }), played.length > 0 && /*#__PURE__*/React.createElement(MButton, {
    onClick: () => setShowAll(!showAll),
    style: {
      width: '100%',
      marginTop: 16
    }
  }, showAll ? rated.length ? 'Hide players who didn’t play' : 'Hide the rest of the list' : `Show the other ${others.length} players`)));
};

// ---- App shell ----

const MenuRow = ({
  icon,
  label,
  sub,
  onClick,
  danger,
  first
}) => /*#__PURE__*/React.createElement("button", {
  onClick: onClick,
  className: "m-row",
  style: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '11px 14px',
    borderRadius: 0,
    background: 'transparent',
    border: 'none',
    borderTop: first ? 'none' : `1px solid ${M.sep}`,
    color: danger ? '#ff6961' : '#fff',
    textAlign: 'left',
    cursor: 'pointer',
    fontFamily: 'inherit'
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    width: 32,
    height: 32,
    borderRadius: 9,
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: danger ? 'rgba(255,69,58,0.16)' : 'rgba(255,255,255,0.1)'
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: icon,
  size: 18
})), /*#__PURE__*/React.createElement("span", {
  style: {
    flex: 1,
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    display: 'block',
    fontSize: 16,
    fontWeight: 500
  }
}, label), sub && /*#__PURE__*/React.createElement("span", {
  style: {
    display: 'block',
    fontSize: 13,
    color: M.text2,
    marginTop: 1
  }
}, sub)), /*#__PURE__*/React.createElement("span", {
  style: {
    color: M.text3
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "chevR",
  size: 16
})));
const MenuGroup = ({
  children
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    background: M.card,
    border: `1px solid ${M.sep}`,
    borderRadius: 14,
    overflow: 'hidden',
    marginTop: 14
  }
}, children);
function MobileApp({
  onSeason
}) {
  const [board, setBoard] = useState(loadBoard);
  const [votes, setVotes] = useState(() => loadJSON(`carlton-bf-${S_YEAR}`));
  // Straight after a game (up to two days on) with votes still to give, open on B&F votes
  const [tab, setTab] = useState(() => {
    const now = Date.now();
    const recent = S_FIXTURE.filter(g => g.start && now - new Date(g.start).getTime() > 2 * 3600 * 1000 && now - new Date(g.start).getTime() < 48 * 3600 * 1000);
    const due = recent.some(g => S_PLAYERS.filter(p => votes[p.id]?.[g.round] !== undefined && votes[p.id]?.[g.round] !== null).length < TEAM_SIZE);
    if (due) return 'bf';
    try {
      return localStorage.getItem('carlton-mobile-tab') || 'team';
    } catch {
      return 'team';
    }
  });
  const results = useLiveResults();
  const [ratings, setRatings] = useState(loadRatings);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState({
    team: false,
    bf: false
  });
  const [navTitles, setNavTitles] = useState({
    team: 'Best 23',
    bf: 'B&F votes'
  });
  const scrollRefs = useRef({});
  const fileRef = useRef(null);
  const {
    toast,
    showToast,
    runUndo,
    dismissToast
  } = useUndoToast();
  const sync = useVoteSync(votes, setVotes, n => showToast(`${n} vote${n === 1 ? '' : 's'} from your other device`));
  const [syncOpen, setSyncOpen] = useState(false);
  // The rise-in stagger plays once, when the app opens. Tabs are hidden with display:none, and
  // CSS animations restart when an element is shown again, so the class comes off after a second.
  const [intro, setIntro] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setIntro(false), 1000);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem('carlton-mobile-tab', tab);
    } catch {}
  }, [tab]);
  // iPhones shift the page to show a focused field or the round wheel and don't always shift
  // it back. Everything here scrolls inside its own panel, so any page offset left behind only
  // misaligns taps: undo it once no field is focused.
  useEffect(() => {
    const fieldFocused = () => {
      const el = document.activeElement;
      return !!el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName);
    };
    const reset = () => {
      if (fieldFocused()) return;
      const off = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || (window.visualViewport ? Math.round(window.visualViewport.offsetTop) : 0);
      if (off) {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
    };
    const later = () => setTimeout(reset, 80);
    const vv = window.visualViewport;
    window.addEventListener('scroll', later, {
      passive: true
    });
    document.addEventListener('focusout', later);
    document.addEventListener('visibilitychange', later);
    if (vv) vv.addEventListener('resize', later);
    return () => {
      window.removeEventListener('scroll', later);
      document.removeEventListener('focusout', later);
      document.removeEventListener('visibilitychange', later);
      if (vv) vv.removeEventListener('resize', later);
    };
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(`carlton-board-${S_YEAR}`, JSON.stringify(board));
    } catch {}
  }, [board]);
  useEffect(() => {
    try {
      localStorage.setItem(`carlton-bf-${S_YEAR}`, JSON.stringify(votes));
    } catch {}
  }, [votes]);
  useEffect(() => {
    try {
      localStorage.setItem(`carlton-wheelo-${S_YEAR}`, JSON.stringify(ratings));
    } catch {}
  }, [ratings]);
  const titleSetter = k => t => setNavTitles(prev => prev[k] === t ? prev : {
    ...prev,
    [k]: t
  });
  const onScroll = k => e => {
    const s = e.currentTarget.scrollTop > 44;
    setScrolled(prev => prev[k] === s ? prev : {
      ...prev,
      [k]: s
    });
  };
  // Tapping the tab you're already on scrolls it back to the top, as in iPhone apps
  const pickTab = k => {
    if (k === tab && scrollRefs.current[k]) scrollRefs.current[k].scrollTo({
      top: 0,
      behavior: REDUCED_MOTION ? 'auto' : 'smooth'
    });
    setTab(k);
  };
  const clearTeam = () => {
    const before = board;
    const n = Object.keys(before).length;
    if (!n) return;
    setBoard({});
    showToast(`Team cleared (${n} player${n === 1 ? '' : 's'})`, () => setBoard(before));
  };
  const copyText = async () => {
    const text = teamText(board);
    try {
      await navigator.clipboard.writeText(text);
      showToast('Team copied');
      return;
    } catch {}
    if (navigator.share) {
      try {
        await navigator.share({
          text
        });
        return;
      } catch {}
    }
    window.prompt('Copy your team:', text);
  };
  const menuDo = fn => () => {
    setMenu(false);
    setTimeout(fn, 220);
  };
  const isScrolled = scrolled[tab];
  const tabs = [['team', 'Best 23', 'shirt'], ['bf', 'B&F votes', 'medal']];
  const bar = {
    background: M.bar,
    backdropFilter: M.blur,
    WebkitBackdropFilter: M.blur
  };

  // The shell is exactly the viewport. Don't make it taller to cover iOS 26's home-screen strip:
  // iPhones then shift the page and taps land above the finger (28 Oct 2026). The strip shows
  // the page's navy base colour (see the HTML) instead.
  return /*#__PURE__*/React.createElement("div", {
    className: "m-shell",
    style: {
      position: 'fixed',
      inset: 0,
      fontFamily: M.font,
      color: '#fff',
      WebkitFontSmoothing: 'antialiased',
      fontVariantNumeric: 'tabular-nums'
    }
  }, [['team', /*#__PURE__*/React.createElement(MobileTeam, {
    board: board,
    setBoard: setBoard,
    votes: votes,
    showToast: showToast,
    onSeason: onSeason,
    setNavTitle: titleSetter('team'),
    intro: intro
  })], ['bf', /*#__PURE__*/React.createElement(MobileVotes, {
    votes: votes,
    setVotes: setVotes,
    ratings: ratings,
    results: results,
    board: board,
    sync: sync,
    onSeason: onSeason,
    setNavTitle: titleSetter('bf'),
    intro: intro
  })]].map(([k, el]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    "data-scroller": "",
    ref: node => {
      scrollRefs.current[k] = node;
    },
    onScroll: onScroll(k),
    style: {
      position: 'absolute',
      inset: 0,
      overflowY: 'auto',
      overscrollBehavior: 'contain',
      WebkitOverflowScrolling: 'touch',
      padding: `calc(${M.navH} + 4px) 16px calc(${M.tabH} + 28px)`,
      display: tab === k ? 'block' : 'none'
    }
  }, el)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 20,
      height: M.navH,
      paddingTop: 'env(safe-area-inset-top)',
      display: 'grid',
      gridTemplateColumns: '92px 1fr 92px',
      alignItems: 'center',
      paddingLeft: 12,
      paddingRight: 12,
      ...(isScrolled ? bar : {
        background: 'transparent'
      }),
      borderBottom: `0.5px solid ${isScrolled ? M.sep : 'transparent'}`,
      transition: 'background 0.2s ease, border-color 0.2s ease'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(LogoDisc, {
    team: "Carlton",
    size: 32
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      textAlign: 'center',
      fontSize: 16,
      fontWeight: 600,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      opacity: isScrolled ? 1 : 0,
      transform: isScrolled ? 'none' : 'translateY(4px)',
      filter: isScrolled ? 'blur(0)' : 'blur(3px)',
      transition: `opacity 200ms ease, transform 200ms ${EASE_OUT}, filter 200ms ease`
    }
  }, navTitles[tab]), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "cloud",
    label: syncLabel(sync.status),
    onClick: () => setSyncOpen(true),
    badge: sync.status ? syncColor(sync.status) : null,
    size: 36
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "more",
    label: "More",
    onClick: () => setMenu(true),
    size: 36
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 20,
      display: 'flex',
      paddingBottom: 'env(safe-area-inset-bottom)',
      borderTop: `0.5px solid ${M.sep}`,
      ...bar
    }
  }, tabs.map(([k, label, icon]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    onClick: () => pickTab(k),
    style: {
      flex: 1,
      height: 56,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 3,
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      color: tab === k ? '#fff' : 'rgba(235,241,255,0.45)',
      fontSize: 10.5,
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 25,
    width: tab === k ? 2.1 : 1.7
  }), label))), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      left: 12,
      right: 12,
      bottom: `calc(${M.tabH} + 12px)`,
      zIndex: 3500,
      display: 'flex',
      justifyContent: 'center',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement(ToastPill, {
    big: true,
    toast: toast,
    onUndo: runUndo,
    onDismiss: dismissToast
  })), menu && /*#__PURE__*/React.createElement(Sheet, {
    title: "More",
    onClose: () => setMenu(false)
  }, /*#__PURE__*/React.createElement(MenuGroup, null, /*#__PURE__*/React.createElement(MenuRow, {
    first: true,
    icon: "cloud",
    label: "Sync votes",
    onClick: menuDo(() => setSyncOpen(true)),
    sub: sync.status ? `${syncLabel(sync.status)} · ${ago(sync.status.last)}` : 'Same votes on your phone and computer'
  })), /*#__PURE__*/React.createElement(MenuGroup, null, /*#__PURE__*/React.createElement(MenuRow, {
    first: true,
    icon: "share",
    label: "Share team sheet",
    sub: "Image of your best 23",
    onClick: menuDo(() => saveTeamSheet(board, true))
  }), /*#__PURE__*/React.createElement(MenuRow, {
    icon: "copy",
    label: "Copy team as text",
    sub: "For pasting into a chat",
    onClick: menuDo(copyText)
  })), /*#__PURE__*/React.createElement(MenuGroup, null, /*#__PURE__*/React.createElement(MenuRow, {
    first: true,
    icon: "download",
    label: "Back up",
    sub: "All votes and teams, every season",
    onClick: menuDo(() => downloadBackup({
      votes,
      ratings,
      board
    }))
  }), /*#__PURE__*/React.createElement(MenuRow, {
    icon: "upload",
    label: "Restore from backup",
    sub: "Load a backup file",
    onClick: menuDo(() => fileRef.current && fileRef.current.click())
  }), /*#__PURE__*/React.createElement(MenuRow, {
    icon: "desktop",
    label: "Desktop view",
    sub: "Magnet board, stats, H2H and fixture",
    onClick: menuDo(() => {
      try {
        localStorage.setItem('carlton-view', 'desktop');
      } catch {}
      location.reload();
    })
  })), /*#__PURE__*/React.createElement(MenuGroup, null, /*#__PURE__*/React.createElement(MenuRow, {
    first: true,
    danger: true,
    icon: "trash",
    label: "Clear team",
    sub: "You can undo straight after",
    onClick: menuDo(clearTeam)
  }))), syncOpen && /*#__PURE__*/React.createElement(Sheet, {
    title: "Sync votes",
    onClose: () => setSyncOpen(false)
  }, /*#__PURE__*/React.createElement(SyncPanel, {
    sync: sync
  })), /*#__PURE__*/React.createElement("input", {
    ref: fileRef,
    type: "file",
    accept: ".json,application/json",
    style: {
      display: 'none'
    },
    onChange: e => restoreBackupFile(e, d => {
      if (d.votes) setVotes(d.votes);
      if (d.ratings) setRatings(d.ratings);
      if (d.board) setBoard(d.board);
    })
  }));
}
function Root() {
  const [year, setYear] = useState(() => {
    try {
      return localStorage.getItem('carlton-season') || '2027';
    } catch {
      return '2027';
    }
  });
  applySeason(year);
  const switchSeason = y => {
    try {
      localStorage.setItem('carlton-season', y);
    } catch {}
    setYear(y);
  };
  return window.CARLTON_MOBILE ? /*#__PURE__*/React.createElement(MobileApp, {
    key: year,
    onSeason: switchSeason
  }) : /*#__PURE__*/React.createElement(App, {
    key: year,
    onSeason: switchSeason
  });
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(Root, null));