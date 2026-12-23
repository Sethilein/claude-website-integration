/* =====================================================================
   GAME_DATA: pure data, no DOM, no functions.
   Maps 1-to-1 to Unity: each array is a List<T> of a [Serializable] class,
   or one ScriptableObject per entry (VideoNode, Clue, TriangulationRule, Effect).
   Times are seconds in the clip. Hotspots are normalised to the video frame (0.0 to 1.0).

   DROP YOUR CLIPS HERE: videos/torus.mp4, videos/fractal.mp4, videos/monad.mp4, videos/coins.mp4
   (or press "Load clips" in the game and pick the four files; they are matched by duration).
   ===================================================================== */
var GAME_DATA = {
  version: 2,
  startNode: 'torus',
  /* ---------- clips: one per .mp4 file ---------- */
  clips: [{
    id: 'torus',
    src: 'videos/torus.mp4',
    duration: 131.54,
    credit: 'The Secret Pattern of Music, Áureo Puerta Carreño (2017), as shown in the clip'
  }, {
    id: 'fractal',
    src: 'videos/fractal.mp4',
    duration: 64.60,
    credit: 'Fractal zoom; the creator is not named in the clip'
  }, {
    id: 'monad',
    src: 'videos/monad.mp4',
    duration: 53.93,
    credit: '@revivalofwisdom3 on TikTok, as shown in the clip'
  }, {
    id: 'coins',
    src: 'videos/coins.mp4',
    duration: 54.07,
    credit: '@revivalofwisdom3 on TikTok, as shown in the clip'
  }],
  /* ---------- video nodes: a clip segment plus where it can branch ---------- */
  nodes: [{
    id: 'torus',
    clip: 'torus',
    start: 0,
    end: 108,
    title: 'Music is shaped like a torus',
    room: 'Sound',
    hidden: false,
    next: ['fractal', 'monad']
  }, {
    id: 'fractal',
    clip: 'fractal',
    start: 0,
    end: 64,
    title: 'How small is an atom?',
    room: 'Scale',
    hidden: false,
    next: ['coins', 'torus']
  }, {
    id: 'monad',
    clip: 'monad',
    start: 0,
    end: 49,
    title: 'The Monad',
    room: 'Mind',
    hidden: false,
    next: ['coins', 'fractal']
  }, {
    id: 'coins',
    clip: 'coins',
    start: 0,
    end: 49,
    title: 'The outward gaze',
    room: 'Mind',
    hidden: false,
    next: ['monad', 'torus']
  }, {
    id: 'aum',
    clip: 'torus',
    start: 108,
    end: 131,
    title: 'AUM: every scale from its centre',
    room: 'Sound',
    hidden: true,
    next: ['torus', 'fractal']
  }],
  /* ---------- clues ----------
     modality: visual | audio | context
     visual: window [t0, t1] + hotspot {x, y, w, h} (normalised) + zoom (freeze-frame scale)
     audio:  window [t0, t1] + filter {type, freq} the player must tune to (within half an octave)
     context: granted by effects (node completed, synthesis, mini-game), never found in the frame */
  clues: [{
    id: 'v_fifths',
    modality: 'visual',
    node: 'torus',
    window: [13.5, 21.5],
    hotspot: {
      x: 0.10,
      y: 0.80,
      w: 0.80,
      h: 0.14
    },
    zoom: 2.2,
    title: 'Line of fifths',
    text: 'From the empty centre to the tip, the notes climb in fifths: D A E B F♯ C♯ G♯ D♯ A♯ F C G D.'
  }, {
    id: 'v_flats',
    modality: 'visual',
    node: 'torus',
    window: [23, 27.5],
    hotspot: {
      x: 0.05,
      y: 0.14,
      w: 0.90,
      h: 0.12
    },
    zoom: 2.2,
    title: 'Order of flats',
    text: 'B♭ E♭ A♭ D♭ G♭ C♭ F♭: the order of flats is the same line read in fourths, its mirror image.'
  }, {
    id: 'v_thirds',
    modality: 'visual',
    node: 'torus',
    window: [67.5, 72.5],
    hotspot: {
      x: 0.48,
      y: 0.45,
      w: 0.52,
      h: 0.12
    },
    zoom: 2,
    title: 'Minor thirds',
    text: 'Stacking minor thirds (+3 semitones) gives D F A♭ B and back to D: four steps cut the octave into equal parts.'
  }, {
    id: 'v_aum',
    modality: 'visual',
    node: 'aum',
    window: [109.5, 121],
    hotspot: {
      x: 0.22,
      y: 0.79,
      w: 0.56,
      h: 0.10
    },
    zoom: 2.4,
    title: 'AUM',
    text: 'The last frame of the torus: every scale, sounding from its centre.'
  }, {
    id: 'v_human',
    modality: 'visual',
    node: 'fractal',
    window: [0, 5.5],
    hotspot: {
      x: 0.60,
      y: 0.44,
      w: 0.36,
      h: 0.38
    },
    zoom: 2,
    title: 'Human scale',
    text: 'The zoom starts beside a 1.80 m figure.'
  }, {
    id: 'v_spirals',
    modality: 'visual',
    node: 'fractal',
    window: [31, 37.5],
    hotspot: {
      x: 0.00,
      y: 0.10,
      w: 0.62,
      h: 0.80
    },
    zoom: 1.8,
    title: 'Same spirals, deeper',
    text: 'Thirty seconds in, the same spiral motifs return at a smaller scale: self-similarity.'
  }, {
    id: 'v_target',
    modality: 'visual',
    node: 'fractal',
    window: [47.5, 53],
    hotspot: {
      x: 0.42,
      y: 0.34,
      w: 0.34,
      h: 0.26
    },
    zoom: 2.4,
    title: 'There it is',
    text: 'The red dot marks the end of the zoom. An atom is about 0.1 nm (10⁻¹⁰ m) across, so 1.80 m to an atom is a zoom of about 18 billion.'
  }, {
    id: 'v_eye',
    modality: 'visual',
    node: 'monad',
    window: [0, 12.5],
    hotspot: {
      x: 0.30,
      y: 0.01,
      w: 0.40,
      h: 0.17
    },
    zoom: 2.6,
    title: 'Eye in a radiant sun',
    text: 'An eye inside rays of light: the Eye of Providence motif, familiar from European church art and from the reverse of the US Great Seal, adopted in 1782.'
  }, {
    id: 'v_monad',
    modality: 'visual',
    node: 'monad',
    window: [17, 27],
    hotspot: {
      x: 0.25,
      y: 0.37,
      w: 0.52,
      h: 0.15
    },
    zoom: 2.4,
    title: 'Monad, unity, ego, mind',
    text: 'The book page labels a diagram MONAD, UNITY, EGO, MIND. Monad comes from the Greek monas, "unit".'
  }, {
    id: 'v_bag',
    modality: 'visual',
    node: 'coins',
    window: [0, 30],
    hotspot: {
      x: 0.08,
      y: 0.33,
      w: 0.28,
      h: 0.18
    },
    zoom: 2.4,
    title: 'The money bag',
    text: 'A beam runs from the eye to a bag of coins: the picture puts satisfaction outside the person.'
  }, {
    id: 'v_faces',
    modality: 'visual',
    node: 'coins',
    window: [30.5, 35.5],
    hotspot: {
      x: 0.08,
      y: 0.30,
      w: 0.48,
      h: 0.24
    },
    zoom: 2.2,
    title: 'Three faces',
    text: 'The book draws three layers as three faces: physical body, ego, true self.'
  }, {
    id: 'a_drone',
    modality: 'audio',
    node: 'fractal',
    window: [0, 40],
    filter: {
      type: 'lowpass',
      freq: 110
    },
    title: 'The drone',
    text: 'Under the zoom, a low drone sits near 78 Hz, close to D♯2 (77.8 Hz), for the first 40 seconds.'
  }, {
    id: 'a_drop',
    modality: 'audio',
    node: 'fractal',
    window: [44, 53],
    filter: {
      type: 'lowpass',
      freq: 90
    },
    title: 'Bass drop',
    text: 'At 0:45 the bass drops to about 69 Hz, close to C♯2, and doubles in strength (about +6 dB), right before the reveal.'
  }, {
    id: 'a_aum',
    modality: 'audio',
    node: 'aum',
    window: [109, 121],
    filter: {
      type: 'lowpass',
      freq: 220
    },
    title: 'It sinks',
    text: 'From 1:50 nearly all of the sound sits below 250 Hz: the music goes down to the root.'
  }, {
    id: 'a_voice1',
    modality: 'audio',
    node: 'monad',
    window: [8, 30],
    filter: {
      type: 'bandpass',
      freq: 270
    },
    title: 'Voice fingerprint, Monad',
    text: 'The narration centres near 260 to 270 Hz. Most common pitch classes: C, B, F♯, C♯.'
  }, {
    id: 'a_voice2',
    modality: 'audio',
    node: 'coins',
    window: [0, 20],
    filter: {
      type: 'bandpass',
      freq: 270
    },
    title: 'Voice fingerprint, gaze',
    text: 'The narration sits between about 230 and 330 Hz. Most common pitch classes: C, B, F♯, C♯.'
  }, {
    id: 'a_tonic',
    modality: 'audio',
    node: 'torus',
    window: [44, 60],
    filter: {
      type: 'bandpass',
      freq: 147
    },
    title: 'The axis note',
    text: 'Two of the loudest pitch classes in the soundtrack are D and B♭. D is also the mirror axis of the star.'
  }, {
    id: 'c_comma',
    modality: 'context',
    title: 'Pythagorean comma',
    text: 'Twelve pure fifths overshoot seven octaves: (3/2)¹² ≈ 129.75 against 2⁷ = 128. The circle almost closes.'
  }, {
    id: 'c_golden',
    modality: 'context',
    title: 'Golden angle',
    text: '137.5° ≈ 360° ÷ φ², with φ ≈ 1.618. Sunflowers turn each new seed by about this angle, so the seeds never settle into straight spokes.'
  }, {
    id: 'c_powers',
    modality: 'context',
    title: 'Powers of ten',
    text: 'Each step of ten is one order of magnitude. Human to atom is about 10 orders.'
  }, {
    id: 'c_treadmill',
    modality: 'context',
    title: 'Hedonic treadmill',
    text: 'Brickman and Campbell (1971): after gains, people tend to drift back to their usual level of happiness.'
  }, {
    id: 'c_source',
    modality: 'context',
    title: 'Check the source',
    text: 'A matching fingerprint tells you who made two clips. It does not tell you whether they are true.'
  }, {
    id: 'c_tonnetz',
    modality: 'context',
    title: 'Tonnetz',
    text: 'Euler’s Tonnetz (1739) is a grid of notes in fifths and thirds. In 12-tone equal temperament each walk comes home (12 fifths, 3 major thirds, 4 minor thirds), so the grid wraps onto a torus.'
  }, {
    id: 'c_dimension',
    modality: 'context',
    title: 'Fractal dimension',
    text: 'Cut a shape into N copies, each scaled by 1/s: its dimension is log N ÷ log s. A Koch curve gives 4 copies at 1/3, so D = log 4 ÷ log 3 ≈ 1.26: more than a line, less than a plane.'
  }, {
    id: 'c_leibniz',
    modality: 'context',
    title: 'Leibniz’s monads',
    text: 'Leibniz, Monadology (1714): a monad is a simple substance, without parts. Monads “have no windows”: nothing goes in or out, and each mirrors the whole universe from its own point of view.'
  }, {
    id: 'c_fallacy',
    modality: 'context',
    title: 'A coin has no memory',
    text: 'Each toss of a fair coin is ½, whatever came before. Ten heads in a row has a chance of (½)¹⁰ = 1/1024, yet the eleventh toss is still ½. Expecting a “due” tail is the gambler’s fallacy.'
  }],
  /* ---------- shared state the rules change (Unity: a Dictionary<string,int>) ---------- */
  state: [{
    id: 'harmony',
    label: 'Harmony',
    start: 0
  }, {
    id: 'depth',
    label: 'Depth',
    start: 0
  }, {
    id: 'insight',
    label: 'Insight',
    start: 0
  }, {
    id: 'doubt',
    label: 'Doubt',
    start: 0
  }],
  /* ---------- triangulation rules: an exact set of 2 or 3 clues ---------- */
  rules: [{
    id: 'r_circle',
    clues: ['v_fifths', 'v_flats', 'c_comma'],
    title: 'The circle closes',
    insight: 'Up a fifth is down a fourth, so the line of fifths and the order of flats are one loop. Twelve steps bring you home, short by a comma.',
    effects: [{
      type: 'addState',
      key: 'harmony',
      value: 2
    }, {
      type: 'grantClue',
      clue: 'c_golden'
    }, {
      type: 'launchGame',
      game: 'bloom',
      label: 'Play the circle of fifths in Golden Bloom'
    }]
  }, {
    id: 'r_centre',
    clues: ['v_fifths', 'v_thirds'],
    title: 'One centre, many scales',
    insight: 'Fifths and minor thirds are different walks through the same star. Fold it and both meet at the centre.',
    effects: [{
      type: 'addState',
      key: 'harmony',
      value: 1
    }, {
      type: 'unlockNode',
      node: 'aum'
    }, {
      type: 'grantClue',
      clue: 'c_tonnetz'
    }]
  }, {
    id: 'r_torus',
    clues: ['c_tonnetz', 'v_fifths', 'v_thirds'],
    title: 'Why a torus',
    insight: 'Walk in fifths and you are home after 12 steps. Walk in minor thirds and you are home after 4. Two loops that both close, crossing each other, fit on the surface of a doughnut, a torus. It has two independent loops, around the ring and through the hole, and neither can be shrunk to a point.',
    effects: [{
      type: 'addState',
      key: 'harmony',
      value: 1
    }, {
      type: 'addState',
      key: 'insight',
      value: 1
    }]
  }, {
    id: 'r_root',
    clues: ['v_aum', 'a_aum', 'a_tonic'],
    title: 'Down to the root',
    insight: 'What you see (every scale from one centre) and what you hear (the sound sinking to the bass) say the same thing: return to the root.',
    effects: [{
      type: 'addState',
      key: 'harmony',
      value: 2
    }, {
      type: 'addState',
      key: 'insight',
      value: 1
    }]
  }, {
    id: 'r_zoom',
    clues: ['v_human', 'v_target', 'c_powers'],
    title: 'Ten orders of magnitude',
    insight: 'From 1.80 m to about 10⁻¹⁰ m in under a minute: roughly ten powers of ten, about one every five seconds.',
    effects: [{
      type: 'addState',
      key: 'depth',
      value: 2
    }]
  }, {
    id: 'r_reveal',
    clues: ['v_target', 'a_drop'],
    title: 'The sound tells you first',
    insight: 'The bass drops at 0:45 and the target appears at 0:48. The soundtrack announces the reveal before the picture does.',
    effects: [{
      type: 'addState',
      key: 'depth',
      value: 1
    }, {
      type: 'addState',
      key: 'insight',
      value: 1
    }]
  }, {
    id: 'r_recursion',
    clues: ['v_spirals', 'c_golden'],
    title: 'One rule at every scale',
    insight: 'A fractal repeats one rule at every depth. A sunflower repeats one angle at every seed. Both build complexity from repetition.',
    effects: [{
      type: 'addState',
      key: 'depth',
      value: 1
    }, {
      type: 'grantClue',
      clue: 'c_dimension'
    }, {
      type: 'launchGame',
      game: 'bloom',
      label: 'Grow a golden-angle sunflower'
    }]
  }, {
    id: 'r_measure',
    clues: ['v_spirals', 'c_dimension', 'c_powers'],
    title: 'Measured, not mystical',
    insight: 'Self-similarity can be counted. Magnify a Koch curve 3× and you find 4 copies of it, so its dimension is about 1.26. The boundary of the Mandelbrot set has dimension exactly 2 (Shishikura, 1998).',
    effects: [{
      type: 'addState',
      key: 'depth',
      value: 2
    }]
  }, {
    id: 'r_source',
    clues: ['a_voice1', 'a_voice2'],
    title: 'Same voice, same maker',
    insight: 'Both clips share one sound fingerprint, and the same handle is on screen. One source, two clips.',
    effects: [{
      type: 'addState',
      key: 'doubt',
      value: 1
    }, {
      type: 'grantClue',
      clue: 'c_source'
    }]
  }, {
    id: 'r_gaze',
    clues: ['v_bag', 'c_treadmill', 'c_source'],
    title: 'Claim meets evidence',
    insight: 'The clip says satisfaction is not outside you. Research on the hedonic treadmill points the same way, and you checked who said it.',
    effects: [{
      type: 'addState',
      key: 'insight',
      value: 2
    }, {
      type: 'addState',
      key: 'doubt',
      value: 1
    }]
  }, {
    id: 'r_unity',
    clues: ['v_eye', 'v_monad', 'v_faces'],
    title: 'A map of layers',
    insight: 'Eye, monad, three faces: these pictures sort a person into layers. They are symbols of a tradition, not measurements.',
    effects: [{
      type: 'addState',
      key: 'insight',
      value: 1
    }, {
      type: 'addState',
      key: 'doubt',
      value: 1
    }]
  }, {
    id: 'r_leibniz',
    clues: ['v_monad', 'c_leibniz'],
    title: 'Same word, two claims',
    insight: 'The book’s MONAD is a symbol of unity. Leibniz’s monad is a technical term: an indivisible centre of perception. Same word, different claims. Ask which one a clip means before you agree with it.',
    effects: [{
      type: 'addState',
      key: 'insight',
      value: 1
    }, {
      type: 'addState',
      key: 'doubt',
      value: 1
    }]
  }, {
    id: 'r_chance',
    clues: ['v_bag', 'c_fallacy'],
    title: 'The bag has no memory',
    insight: 'A bag of coins looks like a sure thing. A coin is pure chance: a fair even-money bet has an expected value of 0, and over many tosses the share of heads drifts towards ½ (the law of large numbers) while streaks keep happening.',
    effects: [{
      type: 'addState',
      key: 'insight',
      value: 1
    }, {
      type: 'addState',
      key: 'doubt',
      value: 1
    }]
  }],
  /* ---------- cases: rules grouped into three files (progress per room) ---------- */
  cases: [{
    id: 'sound',
    title: 'I · The circle',
    room: 'Sound',
    rules: ['r_circle', 'r_centre', 'r_root', 'r_torus']
  }, {
    id: 'scale',
    title: 'II · The zoom',
    room: 'Scale',
    rules: ['r_zoom', 'r_reveal', 'r_recursion', 'r_measure']
  }, {
    id: 'mind',
    title: 'III · The source',
    room: 'Mind',
    rules: ['r_source', 'r_gaze', 'r_unity', 'r_leibniz', 'r_chance']
  }],
  /* ---------- ranks: by syntheses found ---------- */
  ranks: [{
    min: 0,
    title: 'Visitor'
  }, {
    min: 1,
    title: 'Listener'
  }, {
    min: 3,
    title: 'Witness'
  }, {
    min: 5,
    title: 'Analyst'
  }, {
    min: 7,
    title: 'Detective'
  }, {
    min: 9,
    title: 'Cartographer'
  }, {
    min: 11,
    title: 'Navigator'
  }, {
    min: 13,
    title: 'Triangulator'
  }],
  /* ---------- modes: chosen when a case starts ---------- */
  modes: [{
    id: 'guided',
    label: 'Guided',
    mult: 1,
    note: 'Hotspots glow, the target band shows on the spectrum, gold dots show which clues agree. Best for a first case.'
  }, {
    id: 'standard',
    label: 'Standard',
    mult: 1,
    note: 'See and Hear lights, timeline marks, gold bearings between clues that agree.'
  }, {
    id: 'night',
    label: 'Night',
    mult: 2,
    note: 'No lights, no marks, no bearings, no hints from the filter. Double points.'
  }],
  /* ---------- harmony: every synthesis plays the next major triad around the circle of fifths ---------- */
  harmony: {
    keys: [{
      name: 'C',
      triad: 'C E G',
      pc: 0
    }, {
      name: 'G',
      triad: 'G B D',
      pc: 7
    }, {
      name: 'D',
      triad: 'D F♯ A',
      pc: 2
    }, {
      name: 'A',
      triad: 'A C♯ E',
      pc: 9
    }, {
      name: 'E',
      triad: 'E G♯ B',
      pc: 4
    }, {
      name: 'B',
      triad: 'B D♯ F♯',
      pc: 11
    }, {
      name: 'F♯',
      triad: 'F♯ A♯ C♯',
      pc: 6
    }, {
      name: 'D♭',
      triad: 'D♭ F A♭',
      pc: 1
    }, {
      name: 'A♭',
      triad: 'A♭ C E♭',
      pc: 8
    }, {
      name: 'E♭',
      triad: 'E♭ G B♭',
      pc: 3
    }, {
      name: 'B♭',
      triad: 'B♭ D F',
      pc: 10
    }, {
      name: 'F',
      triad: 'F A C',
      pc: 5
    }],
    note: 'A major triad is a root, a major third (4 semitones) and a perfect fifth (7 semitones), close to the ratios 4:5:6.'
  },
  /* ---------- the guide: the Night Clerk, dry ---------- */
  guide: {
    name: 'Night Clerk',
    intro: 'Evening. Clips on the left, evidence on the right. Nothing here is true until two senses agree.',
    standIn: 'No clips on this machine. I redrew them in code: same moments, same frequencies.',
    nodes: {
      torus: 'A torus. Watch the centre of the star. Listen for D.',
      fractal: 'One zoom, ten powers of ten. The bass knows the ending.',
      monad: 'A book, a symbol, a voice. Look up first.',
      coins: 'Same voice as before? Check. Then look left.',
      aum: 'The hidden end of the torus. Everything sinks.'
    },
    firstClue: 'First clue. When two of them rhyme, the triangle up top glows: join them there.',
    missed: 'Something passed you around {t}. Rewind 5 seconds.',
    wrong: ['No. Try another angle.', 'Those two have never met.', 'A coincidence is not a clue.', 'Closer to noise than to signal.'],
    near: 'Warm. One clue short.',
    synth: ['Filed.', 'That one holds.', 'Two senses agree. Noted.', 'Precision. Next.'],
    caseDone: 'Case closed: {c}.',
    allDone: 'Every synthesis found. The circle came home to C.'
  },
  /* ---------- triggers: fire effects on engine events ---------- */
  triggers: [{
    on: 'nodeComplete',
    node: 'torus',
    effects: [{
      type: 'grantClue',
      clue: 'c_comma'
    }]
  }, {
    on: 'nodeComplete',
    node: 'fractal',
    effects: [{
      type: 'grantClue',
      clue: 'c_powers'
    }]
  }, {
    on: 'nodeComplete',
    node: 'coins',
    effects: [{
      type: 'grantClue',
      clue: 'c_treadmill'
    }, {
      type: 'grantClue',
      clue: 'c_fallacy'
    }]
  }, {
    on: 'nodeComplete',
    node: 'monad',
    effects: [{
      type: 'grantClue',
      clue: 'c_leibniz'
    }]
  }, {
    on: 'gameEnd',
    game: 'bloom',
    effects: [{
      type: 'addState',
      key: 'harmony',
      value: 1
    }]
  }],
  /* ---------- base games the engine can launch (adapter: iframe bridge) ---------- */
  games: [{
    id: 'bloom',
    title: 'Golden Bloom',
    src: 'games/bloom/index.html#embed',
    endMessage: 'bloom:end'
  }],
  scoring: {
    visual: 100,
    audio: 150,
    context: 50,
    synthesis: 500,
    wrongCombo: -25
  }
};
