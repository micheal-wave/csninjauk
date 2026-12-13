window.CSNINJA_DATA = {
  maps: [
    {
      id: 'mirage',
      name: 'Mirage',
      code: 'de_mirage',
      pool: 'Active Duty',
      setting: 'Morocco // North Africa',
      ctSplit: 51,
      tSplit: 49,
      image: 'assets/images/maps/de_mirage.png',
      focus: 'Mid control, connector splits, and synchronized A-site smokes.',
      tagline: 'The undisputed solo-queue and pro-stage battleground.',
      callouts: {
        aSite: ['Palace', 'A-Ramp', 'Tetris', 'Stairs', 'Jungle', 'Connector', 'Triple Box', 'Firebox', 'Ticket'],
        bSite: ['Apartments', 'Van', 'Bench', 'Market', 'Window', 'Short', 'Edward', 'Back Site'],
        mid: ['Top Mid', 'Window', 'Underpass', 'Ladder Room', 'Catwalk', 'Chair']
      },
      proUtility: 'CT, Jungle/Connector, and Stairs form the iconic A-site smoke wall; Window smoke from T-Spawn unlocks fast Catwalk splits.',
      karriganNote: 'karrigan popularized slow mid-default fakes on Mirage—conditioning CTs to rotate through Connector before exploding B Apartments with zero utility left on B.',
      clues: [
        'Features iconic callouts Palace, Jungle, Ticket, and Ladder Room.',
        'A three-smoke wall blocks Stairs, Jungle/Connector, and CT Spawn.',
        'Sandstone Moroccan courtyard layout unchanged in spirit since 2013.'
      ],
      radar: {
        zones: [
          { x: 18, y: 18, w: 22, h: 20, label: 'B SITE', type: 'site' },
          { x: 64, y: 60, w: 22, h: 22, label: 'A SITE', type: 'site' },
          { x: 40, y: 38, w: 20, h: 24, label: 'MID', type: 'lane' },
          { x: 12, y: 42, w: 12, h: 32, label: 'APPS', type: 'lane' },
          { x: 44, y: 66, w: 18, h: 12, label: 'RAMP', type: 'lane' },
          { x: 70, y: 20, w: 16, h: 16, label: 'CT', type: 'ct' },
          { x: 14, y: 76, w: 16, h: 14, label: 'T SPAWN', type: 't' }
        ],
        paths: [
          'M22,76 L22,42 L26,28',
          'M30,80 L48,72 L68,70',
          'M30,78 L46,50 L50,38 L66,28',
          'M46,52 L64,62',
          'M40,40 L30,30'
        ]
      }
    },
    {
      id: 'dust2',
      name: 'Dust II',
      code: 'de_dust2',
      pool: 'Active Duty',
      setting: 'Middle East // Arid Bazaar',
      ctSplit: 49,
      tSplit: 51,
      image: 'assets/images/maps/de_dust2.png',
      focus: 'Raw aim duels, Long A doors control, Mid-to-B splits, and Catwalk pressure.',
      tagline: 'Counter-Strike\'s timeless blueprint of four-square tactical purity.',
      callouts: {
        aSite: ['Long A', 'Pit', 'Long Doors', 'Car', 'Short / Cat', 'Gooseneck', 'A-Ramp', 'CT Mid'],
        bSite: ['Upper Tunnels', 'Lower Tunnels', 'B-Doors', 'Window', 'Big Box', 'Back Plat', 'Car'],
        mid: ['Top Mid', 'Suicide', 'Xbox', 'Mid Doors', 'CT Spawn', 'B-Short']
      },
      proUtility: 'Xbox smoke from T-Spawn gives safe Catwalk crossing; Long Corner flashes win early A-Long territory.',
      karriganNote: 'At high pressure LANs, karrigan thrives on Dust II by calling early Catwalk crunches paired with lurking Lower Tunnel timings.',
      clues: [
        'Features Suicide, Xbox, Gooseneck, and Pit.',
        'Famous for an instant AWP duel straight down Mid at round start.',
        'Green metal double doors guard both Long A and B site entries.'
      ],
      radar: {
        zones: [
          { x: 14, y: 16, w: 20, h: 20, label: 'B SITE', type: 'site' },
          { x: 68, y: 18, w: 20, h: 20, label: 'A SITE', type: 'site' },
          { x: 42, y: 26, w: 16, h: 42, label: 'MID', type: 'lane' },
          { x: 78, y: 42, w: 12, h: 36, label: 'LONG A', type: 'lane' },
          { x: 14, y: 44, w: 14, h: 28, label: 'TUNNELS', type: 'lane' },
          { x: 52, y: 12, w: 14, h: 12, label: 'CT', type: 'ct' },
          { x: 42, y: 78, w: 18, h: 12, label: 'T SPAWN', type: 't' }
        ],
        paths: [
          'M46,78 L22,68 L22,26',
          'M56,78 L84,72 L84,28',
          'M50,74 L50,24',
          'M50,48 L66,44 L72,28',
          'M46,32 L34,26'
        ]
      }
    },
    {
      id: 'inferno',
      name: 'Inferno',
      code: 'de_inferno',
      pool: 'Active Duty',
      setting: 'Italy // Mediterranean Village',
      ctSplit: 50,
      tSplit: 50,
      image: 'assets/images/maps/de_inferno.png',
      focus: 'Early Banana utility battles, Apartments control, and tense late-round retakes.',
      tagline: 'Where every incendiary grenade and smoke matters down to the final second.',
      callouts: {
        aSite: ['A-Long', 'Pit', 'Graveyard', 'Moto', 'Library', 'Boiler', 'Balcony', 'Quad'],
        bSite: ['Banana', 'Half-Wall', 'Car', 'Coffins', 'CT Boost', 'New Box', 'Dark', 'Ruins'],
        mid: ['T-Ramp', 'Top Mid', 'Second Mid', 'Arch', 'Haystack', 'Apartments']
      },
      proUtility: 'CT deep Banana nades & molotovs deny Car control; Coffin and CT Spawns smokes set up clean B executes.',
      karriganNote: 'Inferno is home to some of karrigan\'s wildest Major comebacks—relentless Banana re-aggression and fearless late-clock Arch fakes.',
      clues: [
        'Famous for a tight uphill chokepoint called Banana.',
        'Contains Graveyard, Pit, Boiler, and Coffins.',
        'Italian cobblestone architecture with tight post-plant angles.'
      ],
      radar: {
        zones: [
          { x: 24, y: 16, w: 22, h: 20, label: 'B SITE', type: 'site' },
          { x: 66, y: 52, w: 22, h: 22, label: 'A SITE', type: 'site' },
          { x: 22, y: 40, w: 12, h: 30, label: 'BANANA', type: 'lane' },
          { x: 40, y: 50, w: 20, h: 16, label: 'MID', type: 'lane' },
          { x: 56, y: 74, w: 24, h: 12, label: 'APPS', type: 'lane' },
          { x: 56, y: 18, w: 16, h: 14, label: 'CT', type: 'ct' },
          { x: 12, y: 76, w: 16, h: 14, label: 'T SPAWN', type: 't' }
        ],
        paths: [
          'M22,76 L28,42 L34,26',
          'M28,78 L46,60 L72,62',
          'M34,78 L66,80 L76,66',
          'M54,52 L62,24'
        ]
      }
    },
    {
      id: 'nuke',
      name: 'Nuke',
      code: 'de_nuke',
      pool: 'Active Duty',
      setting: 'United States // Nuclear Facility',
      ctSplit: 54,
      tSplit: 46,
      image: 'assets/images/maps/de_nuke.png',
      focus: 'Stacked vertical A/B sites, Outside smoke walls, and lightning-fast vent rotations.',
      tagline: 'Two stacked bomb sites connected by vents, Secret, and ear-splitting audio cues.',
      callouts: {
        aSite: ['Hut', 'Squeaky', 'Main', 'Heaven', 'Rafters', 'Mustang', 'Mini'],
        bSite: ['Vents', 'Ramp', 'Control Room', 'Decon', 'Toxic', 'Default', 'Secret'],
        mid: ['Yard / Outside', 'Silo', 'Red Container', 'Garage', 'Lobby', 'T-Roof']
      },
      proUtility: 'Two-smoke Outside cross from T-Roof lets attackers slip past Garage AWPs straight down Secret into B.',
      karriganNote: 'karrigan\'s Nuke calling is legendary—using Outside smoke walls to mask whether the round ends in an A-Squeaky crunch or a silent Secret wrap.',
      clues: [
        'B-Site sits directly underneath A-Site on a two-layer vertical radar.',
        'Callouts include Marshmallow / Silo, Squeaky, Heaven, and Secret.',
        'Outside Yard features iconic blue/white silos and a red shipping container.'
      ],
      radar: {
        zones: [
          { x: 40, y: 30, w: 22, h: 20, label: 'A (UPPER)', type: 'site' },
          { x: 40, y: 54, w: 22, h: 18, label: 'B (LOWER)', type: 'site' },
          { x: 16, y: 66, w: 68, h: 18, label: 'OUTSIDE YARD', type: 'lane' },
          { x: 18, y: 32, w: 18, h: 22, label: 'LOBBY', type: 'lane' },
          { x: 68, y: 30, w: 16, h: 18, label: 'CT', type: 'ct' },
          { x: 10, y: 12, w: 16, h: 14, label: 'T SPAWN', type: 't' }
        ],
        paths: [
          'M18,26 L26,42 L44,40',
          'M22,26 L28,74 L74,74 L60,62',
          'M50,48 L50,58',
          'M66,38 L74,38'
        ]
      }
    },
    {
      id: 'ancient',
      name: 'Ancient',
      code: 'de_ancient',
      pool: 'Active Duty',
      setting: 'Central America // Mayan Jungle',
      ctSplit: 52,
      tSplit: 48,
      image: 'assets/images/maps/de_ancient.png',
      focus: 'Explosive Mid utility fights, Donut/Cave pressure, and dark stone corridors.',
      tagline: 'Moss-covered Mayan stone where Mid control dictates every rotation.',
      callouts: {
        aSite: ['A-Main', 'Temple', 'Donut', 'CT Lane', 'Triple', 'Big Box'],
        bSite: ['B-Main', 'Ramp', 'Cave', 'Pillar', 'Short', 'Long / Alley', 'Dark'],
        mid: ['Top Mid', 'Red Room', 'Catwalk', 'Jaguar', 'Water / T-Mid']
      },
      proUtility: 'Instant T-Spawn Elbow & Red Room smokes plus deep Cave HE stacks define the opening 15 seconds.',
      karriganNote: 'karrigan leaned heavily on Ancient throughout FaZe and Falcons playoffs—punishing passive Mid setups with fast Cave-to-B splits.',
      clues: [
        'Set in an overgrown Mayan stone temple surrounded by jungle vines.',
        'Famous callouts include Donut, Cave, Jaguar, and Temple.',
        'Early Mid HE grenades through crumbling stone arches are standard meta.'
      ],
      radar: {
        zones: [
          { x: 14, y: 22, w: 22, h: 22, label: 'A SITE', type: 'site' },
          { x: 66, y: 22, w: 22, h: 22, label: 'B SITE', type: 'site' },
          { x: 40, y: 36, w: 20, h: 24, label: 'MID', type: 'lane' },
          { x: 32, y: 24, w: 10, h: 14, label: 'DONUT', type: 'lane' },
          { x: 56, y: 32, w: 12, h: 14, label: 'CAVE', type: 'lane' },
          { x: 42, y: 10, w: 16, h: 12, label: 'CT', type: 'ct' },
          { x: 42, y: 78, w: 18, h: 12, label: 'T SPAWN', type: 't' }
        ],
        paths: [
          'M44,78 L22,56 L22,42',
          'M56,78 L76,56 L76,42',
          'M50,76 L50,40',
          'M42,38 L34,30',
          'M58,38 L66,34'
        ]
      }
    },
    {
      id: 'anubis',
      name: 'Anubis',
      code: 'de_anubis',
      pool: 'Active Duty',
      setting: 'Egypt // Temple & Canal',
      ctSplit: 47,
      tSplit: 53,
      image: 'assets/images/maps/de_anubis.png',
      focus: 'T-sided canal control, multi-lane B hits, and deep Water/Connector lurks.',
      tagline: 'Golden sandstone canals that reward bold T-side aggression.',
      callouts: {
        aSite: ['A-Main', 'Fountain', 'Heaven', 'Plateau', 'Camera', 'Walkway'],
        bSite: ['B-Main', 'B-Long', 'E-Box', 'Palace', 'Connector', 'Street', 'Back Site'],
        mid: ['Bridge', 'Water / Canal', 'Double Doors', 'T-Ruins', 'Boat']
      },
      proUtility: 'Dropping into Canal silently lets Ts pressure Connector (Dark) and Mid Bridge simultaneously.',
      karriganNote: 'One of the most T-favored maps in CS2; karrigan exploits CT economy by chaining fast B-Main and Connector hits.',
      clues: [
        'A shallow turquoise canal runs right through the middle of the map.',
        'Callouts include Canal, Boat, E-Box, Bridge, and Heaven.',
        'Returned to CS2 Premier Season 4 replacing Train in the Active Duty pool.'
      ],
      radar: {
        zones: [
          { x: 64, y: 20, w: 22, h: 20, label: 'A SITE', type: 'site' },
          { x: 16, y: 26, w: 22, h: 22, label: 'B SITE', type: 'site' },
          { x: 38, y: 42, w: 24, h: 20, label: 'CANAL / MID', type: 'lane' },
          { x: 26, y: 48, w: 12, h: 12, label: 'E-BOX', type: 'lane' },
          { x: 42, y: 12, w: 16, h: 12, label: 'CT', type: 'ct' },
          { x: 42, y: 78, w: 18, h: 12, label: 'T SPAWN', type: 't' }
        ],
        paths: [
          'M46,78 L24,62 L24,46',
          'M56,78 L76,56 L76,38',
          'M50,76 L50,44',
          'M40,48 L32,42'
        ]
      }
    },
    {
      id: 'cache',
      name: 'Cache',
      code: 'de_cache',
      pool: 'Active Duty',
      setting: 'Ukraine // Chernobyl Zone',
      ctSplit: 49,
      tSplit: 51,
      image: 'assets/images/maps/de_cache.png',
      focus: 'Mid-Garage duels, Forklift & Quad executes on A, and Checkers/Vent skirmishes on B.',
      tagline: 'FMPONE\'s legendary 3-lane classic reborn for Counter-Strike 2.',
      callouts: {
        aSite: ['A-Main', 'Squeaky', 'Forklift', 'Quad', 'NBK', 'Highway', 'Truck'],
        bSite: ['B-Main (Halls)', 'Checkers', 'Vent', 'Headshot', 'Heaven', 'Sunroom'],
        mid: ['Garage', 'White Box', 'Z-Connector', 'Sandbags', 'Mid Boost']
      },
      proUtility: 'Cross-smoking Z-Connector and Highway lets T squads overwhelm A from both Squeaky and A-Main.',
      karriganNote: 'Cache returned to CS2 Active Duty replacing Overpass—restoring one of karrigan\'s oldest calling playgrounds from his TSM and early FaZe days.',
      clues: [
        'Features Forklift, Quad, Checkers, Sunroom, and Z-Connector.',
        'Includes an iconic self-boost/duo-boost overlooking Mid from Garage.',
        'Set in an industrial Chernobyl exclusion zone complex.'
      ],
      radar: {
        zones: [
          { x: 64, y: 18, w: 22, h: 22, label: 'A SITE', type: 'site' },
          { x: 16, y: 18, w: 22, h: 22, label: 'B SITE', type: 'site' },
          { x: 40, y: 38, w: 20, h: 22, label: 'MID', type: 'lane' },
          { x: 24, y: 42, w: 14, h: 14, label: 'CHECKERS', type: 'lane' },
          { x: 60, y: 40, w: 14, h: 14, label: 'HIGHWAY', type: 'lane' },
          { x: 42, y: 10, w: 16, h: 12, label: 'CT', type: 'ct' },
          { x: 42, y: 78, w: 18, h: 12, label: 'T SPAWN', type: 't' }
        ],
        paths: [
          'M44,78 L22,64 L24,38',
          'M56,78 L78,64 L76,38',
          'M50,76 L50,38',
          'M40,46 L32,46',
          'M58,42 L68,36'
        ]
      }
    },
    {
      id: 'overpass',
      name: 'Overpass',
      code: 'de_overpass',
      pool: 'Reserves',
      setting: 'Germany // Berlin Canal & Park',
      ctSplit: 53,
      tSplit: 47,
      image: 'assets/images/maps/de_overpass.png',
      focus: 'Connector water fights, Monster rush stops, and deep A-Long flank timings.',
      tagline: 'Multi-tiered Berlin parkways above a shadowy concrete storm canal.',
      callouts: {
        aSite: ['A-Long', 'Bathrooms', 'Fountain', 'Bank', 'Truck', 'Dice', 'Dumpster'],
        bSite: ['Monster', 'Water / Short', 'Pillar', 'Heaven', 'Toxic', 'Barrels', 'ABC'],
        mid: ['Playground', 'Connector', 'Party / Balloon', 'T-Stairs', 'Underpass']
      },
      proUtility: 'CTs throw deep B-Monster molotovs and Bathrooms control utility early while rotating rapidly down Connector.',
      karriganNote: 'Some of karrigan\'s sharpest 200 IQ lurks came through Overpass Connector—cutting off CT rotations in the final 20 seconds.',
      clues: [
        'Features Monster tunnel, Bathrooms, Fountain, Party, and Bank.',
        'A distant Berlin-inspired TV tower overlooks the park.',
        'Rotated out of Active Duty when Cache returned to CS2.'
      ],
      radar: {
        zones: [
          { x: 38, y: 12, w: 22, h: 20, label: 'A SITE', type: 'site' },
          { x: 64, y: 34, w: 22, h: 20, label: 'B SITE', type: 'site' },
          { x: 22, y: 34, w: 16, h: 24, label: 'BATHROOMS', type: 'lane' },
          { x: 44, y: 40, w: 16, h: 22, label: 'CONNECTOR', type: 'lane' },
          { x: 68, y: 58, w: 16, h: 16, label: 'MONSTER', type: 'lane' },
          { x: 52, y: 12, w: 12, h: 12, label: 'CT', type: 'ct' },
          { x: 34, y: 78, w: 18, h: 12, label: 'T SPAWN', type: 't' }
        ],
        paths: [
          'M38,78 L26,56 L30,30 L42,22',
          'M46,78 L52,50 L68,46',
          'M48,78 L76,72 L76,50',
          'M44,32 L50,42'
        ]
      }
    },
    {
      id: 'train',
      name: 'Train',
      code: 'de_train',
      pool: 'Reserves',
      setting: 'Russia // Industrial Railyard',
      ctSplit: 54,
      tSplit: 46,
      image: 'assets/images/maps/de_train.png',
      focus: 'Long AWP sightlines across steel boxcars, Ivy flanks, and explosive Popdog drops.',
      tagline: 'Heavy rain, steel boxcars, and classic Counter-Strike choke battles.',
      callouts: {
        aSite: ['A-Main', 'Ivy', 'Popdog', 'E-Box', 'Old Bomb', 'Red Train', 'Heaven', 'Hell'],
        bSite: ['B-Halls', 'Upper B', 'Lower B', 'Oil Train', 'Z-Connector', 'Brown Halls'],
        mid: ['T-Main', 'Alley', 'Kitchen', 'Backyard']
      },
      proUtility: 'A-Main and Ivy smokes carve sightlines through the yard while a Popdog drop breaks CT crossfires.',
      karriganNote: 'karrigan coached his squads to respect Train\'s sniper lanes—using layered flashbangs out of A-Main and Popdog timing drops.',
      clues: [
        'Filled with parked freight boxcars labeled with colors and numbers.',
        'Callouts include Popdog, Ivy, Z-Connector, Heaven, and Hell.',
        'Rebuilt in CS2 with overcast wet tarmac before rotating out for Anubis.'
      ],
      radar: {
        zones: [
          { x: 46, y: 20, w: 28, h: 24, label: 'A YARD', type: 'site' },
          { x: 44, y: 60, w: 26, h: 22, label: 'B HALLS', type: 'site' },
          { x: 76, y: 22, w: 14, h: 26, label: 'IVY', type: 'lane' },
          { x: 34, y: 36, w: 10, h: 14, label: 'POPDOG', type: 'lane' },
          { x: 74, y: 54, w: 14, h: 18, label: 'CT', type: 'ct' },
          { x: 10, y: 42, w: 16, h: 18, label: 'T SPAWN', type: 't' }
        ],
        paths: [
          'M26,46 L48,34 L68,32',
          'M26,54 L48,70 L66,70',
          'M24,42 L82,16 L82,34',
          'M58,44 L58,60'
        ]
      }
    },
    {
      id: 'vertigo',
      name: 'Vertigo',
      code: 'de_vertigo',
      pool: 'Reserves',
      setting: 'Skyscraper // 51st Floor Construction',
      ctSplit: 50,
      tSplit: 50,
      image: 'assets/images/maps/de_vertigo.png',
      focus: 'A-Ramp smoke walls, Elevator mid lurks, and ultra-short flank timings.',
      tagline: 'High-altitude steel beams where one misstep sends you off the 51st floor.',
      callouts: {
        aSite: ['A-Ramp', 'Sidewalk', 'Sandbags', 'Yellow', 'Heaven', 'Crane', 'Headshot'],
        bSite: ['B-Stairs', 'Electric', 'Quad', 'White Box', 'Pillar', 'Default'],
        mid: ['Mid', 'Elevator', 'Window', 'T-Bridge', 'Boost']
      },
      proUtility: 'Ramp wall smokes let Ts plant safe on A while spamming through drywall and sandbag angles.',
      karriganNote: 'Vertigo\'s tiny footprint creates intense sound-mindgames—an arena where karrigan famously baited entire CT rotations with solo footsteps.',
      clues: [
        'Set on the unfinished top floors of a skyscraper under construction.',
        'Callouts include A-Ramp, Sandbags, Elevator, Electric, and Crane.',
        'Players can literally fall off the edge of the map into the city below.'
      ],
      radar: {
        zones: [
          { x: 64, y: 22, w: 22, h: 22, label: 'A SITE', type: 'site' },
          { x: 16, y: 20, w: 22, h: 22, label: 'B SITE', type: 'site' },
          { x: 42, y: 32, w: 16, h: 24, label: 'MID / ELEV', type: 'lane' },
          { x: 66, y: 50, w: 18, h: 22, label: 'A RAMP', type: 'lane' },
          { x: 18, y: 48, w: 14, h: 22, label: 'B STAIRS', type: 'lane' },
          { x: 42, y: 12, w: 16, h: 12, label: 'CT', type: 'ct' },
          { x: 38, y: 78, w: 24, h: 12, label: 'T SPAWN', type: 't' }
        ],
        paths: [
          'M42,78 L24,62 L24,38',
          'M58,78 L74,62 L74,42',
          'M50,76 L50,34',
          'M42,30 L58,30'
        ]
      }
    },
    {
      id: 'italy',
      name: 'Italy',
      code: 'cs_italy',
      pool: 'Reserves',
      setting: 'Italy // Cobblestone Market',
      ctSplit: 48,
      tSplit: 52,
      image: 'assets/images/maps/cs_italy.png',
      focus: 'Hostage rescue through Market, Apartments, and winding Bridge chokepoints.',
      tagline: 'Classic hostage rescue through sunny Italian alleys and market stalls.',
      callouts: {
        aSite: ['Market', 'Long Hall', 'Bridge', 'Arch', 'Back Alley'],
        bSite: ['Apartments', 'Wine Cellar', 'T-House', 'Balcony', 'Pillar'],
        mid: ['Mid / Fountain', 'CT Spawn', 'T-Spawn', 'Stairs']
      },
      proUtility: 'Smoke Mid Bridge and Apartment balconies to cross safely toward the hostage extraction rooms.',
      karriganNote: 'While never a Major Active Duty map, Italy remains one of Counter-Strike\'s original 1.6 nostalgia staples.',
      clues: [
        'A classic Hostage Rescue map set in an Italian town.',
        'Famous for Market, Wine Cellar, Bridge, and classical opera radio.',
        'Rebuilt in Counter-Strike 2 with vibrant lighting and open side alleys.'
      ],
      radar: {
        zones: [
          { x: 62, y: 16, w: 24, h: 22, label: 'HOSTAGES', type: 'site' },
          { x: 18, y: 24, w: 22, h: 20, label: 'MARKET', type: 'lane' },
          { x: 42, y: 38, w: 18, h: 22, label: 'MID', type: 'lane' },
          { x: 66, y: 46, w: 18, h: 22, label: 'APPS', type: 'lane' },
          { x: 14, y: 74, w: 18, h: 14, label: 'CT', type: 'ct' },
          { x: 58, y: 76, w: 20, h: 14, label: 'T SPAWN', type: 't' }
        ],
        paths: [
          'M24,74 L28,44 L62,28',
          'M26,74 L50,50 L68,36',
          'M68,76 L74,40'
        ]
      }
    },
    {
      id: 'office',
      name: 'Office',
      code: 'cs_office',
      pool: 'Reserves',
      setting: 'Winter // Corporate Complex',
      ctSplit: 44,
      tSplit: 56,
      image: 'assets/images/maps/cs_office.png',
      focus: 'Tight hallway angles, Long Hallway smokes, and Paper/Projector room rescues.',
      tagline: 'Snowy corporate cubicles where shotguns and SMGs rule tight corners.',
      callouts: {
        aSite: ['Paper', 'Projector', 'Back Hall', 'Side Hall', 'Kitchen'],
        bSite: ['Long Hall', 'Conference', 'Cubicles', 'Main Office', 'T-Closet'],
        mid: ['Courtyard', 'Garage', 'Snowman', 'CT Spawn']
      },
      proUtility: 'Deep Long Hall and Paper smokes block auto-snipers and open close-quarter hostage rescues.',
      karriganNote: 'Known for chaotic close-quarters duels where utility timing through glass doors flips rounds instantly.',
      clues: [
        'Snow-covered corporate office complex with destructible glass windows.',
        'Callouts include Paper, Projector, Long Hall, and Snowman.',
        'Hostage rescue classic featuring tight indoor corridors.'
      ],
      radar: {
        zones: [
          { x: 62, y: 16, w: 24, h: 22, label: 'PAPER', type: 'site' },
          { x: 18, y: 18, w: 24, h: 20, label: 'PROJECTOR', type: 'site' },
          { x: 42, y: 34, w: 16, h: 26, label: 'LONG HALL', type: 'lane' },
          { x: 14, y: 48, w: 22, h: 20, label: 'GARAGE', type: 'lane' },
          { x: 16, y: 76, w: 18, h: 14, label: 'CT', type: 'ct' },
          { x: 62, y: 74, w: 20, h: 14, label: 'T SPAWN', type: 't' }
        ],
        paths: [
          'M24,76 L24,48 L50,42 L68,28',
          'M24,76 L50,56 L32,36',
          'M72,74 L72,38'
        ]
      }
    }
  ],

  karrigan: {
    name: 'Finn "karrigan" Andersen',
    born: 'April 14, 1990',
    nationality: 'Danish / German',
    role: 'In-Game Leader (IGL) // The Architect',
    currentTeam: 'Team Falcons (April 2026–Present)',
    stats: [
      { label: 'Major Championships', value: '2x' },
      { label: 'Intel Grand Slam', value: 'Season 4' },
      { label: 'S-Tier Titles', value: '20+' },
      { label: 'Tier-1 Longevity', value: '16+ Yrs' }
    ],
    quotes: [
      '"Age is just a number when you read the server better than anyone else."',
      '"If Plan A breaks in the first 25 seconds, we have Plans B through Z ready at 0:22."',
      '"From Antwerp 2022 to Cologne 2026—never bet against karrigan in front of a roaring arena."',
      '"I\'ll gladly die first with a P250 and a flashbang if it buys my stars the round."',
      '"Put me on stage in Cologne or Katowice and the crowd becomes our sixth player."',
      '"Every roster I\'ve built learned one rule: fearless mid-round adaptation beats rigid defaults."'
    ],
    ranks: [
      { minPts: 0, title: 'Academy Trial', badge: 'TIER 1' },
      { minPts: 300, title: 'Copenhagen Wolf', badge: 'TIER 2' },
      { minPts: 750, title: 'TSM Tactician', badge: 'TIER 3' },
      { minPts: 1300, title: 'FaZe Galactico', badge: 'TIER 4' },
      { minPts: 2000, title: 'Antwerp Champion', badge: 'MAJOR I' },
      { minPts: 3000, title: 'Cologne 2026 GOAT IGL', badge: 'SHRINE LEGEND' }
    ],
    mapIntel: {
      mirage: { org: 'FaZe Clan / Team Falcons', call: 'Late-clock Connector fake into zero-utility B Apartments explode—karrigan\'s signature Mirage mindgame.' },
      dust2: { org: 'Team SoloMid / FaZe', call: 'Double Catwalk crunch synced with a silent Lower Tunnel lurk to shatter CT AWP crossfires.' },
      inferno: { org: 'FaZe Clan (Antwerp \'22)', call: 'Relentless Banana re-aggression early, then a 15-second Arch wrap when CTs over-rotate to B.' },
      nuke: { org: 'TSM / Astralis / FaZe', call: 'Two-smoke Outside cross masking whether the squad hits A Squeaky or drops silently down Secret to B.' },
      ancient: { org: 'FaZe Clan / Team Falcons', call: 'Opening Mid HE stacks followed by fast Cave-to-B splits before CT rotators leave Donut.' },
      anubis: { org: 'FaZe Clan / Team Falcons', call: 'Silent Canal water drop pressuring Connector (Dark) and Mid Bridge simultaneously.' },
      cache: { org: 'TSM / FaZe Galacticos', call: 'Cross-smoking Z-Connector and Highway to flood A-site from Squeaky and Main.' },
      overpass: { org: 'FaZe Clan', call: 'Solo Connector lurk timings in the final 20 seconds to catch CT rotators mid-sprint.' },
      train: { org: 'mousesports / FaZe', call: 'Layered A-Main flashes paired with a Popdog drop that breaks rigid CT double-AWP setups.' },
      vertigo: { org: 'MOUZ / FaZe Clan', call: 'Solo A-Ramp footstep conditioning to pull two CTs off B Stairs before walking into an empty site.' },
      italy: { org: '1.6 Origins', call: 'Classic 1.6 pub nostalgia—even the Architect started by rushing Market and Wine Cellar.' },
      office: { org: '1.6 Origins', call: 'Tight Long Hall timing flashes through shattered glass—chaos turned into pure spacing.' }
    },
    teamHistoryMap: [
      {
        step: 1,
        id: 'mouz-16',
        team: 'mousesports (1.6 / Early GO)',
        short: 'MOUZ \'10',
        years: '2010 – 2012',
        location: 'Berlin, Germany',
        region: 'Central Europe',
        x: 595,
        y: 252,
        color: '#ef4444',
        logo: 'assets/images/teams/mouz.png',
        photo: 'assets/images/karrigan/karrigan-hoodie.jpg',
        sticker: null,
        roster: 'karrigan, gob b, roman, cyx, Kapio / zonixx',
        trophies: 'ESL Pro Series Germany & Early Tier-1 Breakout',
        summary: 'Where a young Danish-German prodigy first stepped onto Germany\'s biggest CS 1.6 stage—learning German comms, crisp AWPing, and structured European setups under gob b.'
      },
      {
        step: 2,
        id: 'fnatic',
        team: 'Fnatic',
        short: 'FNATIC',
        years: '2012 – 2013',
        location: 'London / Sweden',
        region: 'Northern Europe',
        x: 404,
        y: 222,
        color: '#ff5900',
        logo: 'assets/images/teams/fnatic.svg',
        photo: 'assets/images/karrigan/karrigan-fnatic-csgo.jpg',
        sticker: null,
        roster: 'karrigan, Friis, Xizt, MODDII, trace',
        trophies: 'DreamHack Bucharest 2012 · Early CS:GO Transition',
        summary: 'Lifted his first international LAN trophies in the black-and-orange jersey while helping bridge Counter-Strike 1.6 into the dawn of CS:GO.'
      },
      {
        step: 3,
        id: 'cph-wolves',
        team: 'Copenhagen Wolves',
        short: 'CPH WOLVES',
        years: '2013 – 2014',
        location: 'Copenhagen, Denmark',
        region: 'Scandinavia',
        x: 534,
        y: 146,
        color: '#f5a623',
        logo: 'assets/images/teams/cph-wolves.png',
        photo: 'assets/images/karrigan/karrigan-hoodie.jpg',
        sticker: null,
        roster: 'karrigan, cajunb, Nico, gla1ve, Pimp',
        trophies: 'Early Danish Core Crucible',
        summary: 'Returned home to Denmark and sharpened his full-time In-Game Leader voice inside the legendary Copenhagen Wolves talent factory.'
      },
      {
        step: 4,
        id: 'dignitas',
        team: 'Team Dignitas',
        short: 'DIGNITAS',
        years: '2014 – 2015',
        location: 'London / Denmark',
        region: 'Western Europe',
        x: 432,
        y: 266,
        color: '#ffcd00',
        logo: 'assets/images/teams/dignitas.svg',
        photo: 'assets/images/karrigan/karrigan-tsm-2015.jpg',
        sticker: null,
        roster: 'karrigan, dev1ce, dupreeh, Xyp9x, cajunb',
        trophies: 'Foundation of the Golden Danish Core',
        summary: 'Replaced Fetish as IGL for dev1ce, dupreeh, and Xyp9x—instantly unlocking their aggressive T-side tempo and ending their semifinal curse.'
      },
      {
        step: 5,
        id: 'tsm',
        team: 'Team SoloMid (TSM)',
        short: 'TSM',
        years: '2015',
        location: 'San Jose / North America',
        region: 'North America',
        x: 132,
        y: 245,
        color: '#e2e8f0',
        logo: 'assets/images/teams/tsm.svg',
        photo: 'assets/images/karrigan/karrigan-tsm-2015.jpg',
        sticker: 'assets/images/karrigan/stickers/cologne-2015-gold.png',
        roster: 'karrigan, dev1ce, dupreeh, Xyp9x, cajunb',
        trophies: 'CCS Kick-off · FACEIT Stage 1 · PGL Season 1',
        summary: 'Turned the Danish squad into world #1 contenders in 2015, famously dismantling Fnatic in finals and pioneering anti-Fnatic Mirage and Overpass protocols.'
      },
      {
        step: 6,
        id: 'astralis',
        team: 'Astralis (Co-Founder)',
        short: 'ASTRALIS',
        years: '2016',
        location: 'Copenhagen, Denmark',
        region: 'Scandinavia',
        x: 576,
        y: 168,
        color: '#e60000',
        logo: 'assets/images/teams/astralis.svg',
        photo: 'assets/images/karrigan/karrigan-tsm-2015.jpg',
        sticker: 'assets/images/karrigan/stickers/columbus-2016-gold.png',
        roster: 'karrigan, dev1ce, dupreeh, Xyp9x, Kjaerbye',
        trophies: 'Co-Founded Player-Owned Astralis Org · Major Top-4',
        summary: 'Co-founded Astralis alongside his teammates, laying the professional sports-science and tactical culture that defined Danish Counter-Strike for a decade.'
      },
      {
        step: 7,
        id: 'faze-1',
        team: 'FaZe Clan (Galacticos I)',
        short: 'FAZE \'16–18',
        years: '2016 – 2018',
        location: 'Los Angeles / EU',
        region: 'North America / EU',
        x: 192,
        y: 318,
        color: '#e43d30',
        logo: 'assets/images/teams/faze.svg',
        photo: 'assets/images/karrigan/karrigan-malmo-2017.jpg',
        sticker: 'assets/images/karrigan/stickers/boston-2018-gold.png',
        roster: 'karrigan, NiKo, rain, olofmeister, GuardiaN',
        trophies: 'ELEAGUE Premier \'17 · ESL One NY \'17 · IEM Sydney \'18',
        summary: 'Took a struggling international mix and forged CS:GO\'s first global superteam—sweeping ELEAGUE Premier and ESL One NY without dropping a map.'
      },
      {
        step: 8,
        id: 'envy',
        team: 'Team Envy (Major Loan)',
        short: 'ENVY',
        years: '2018 – 2019',
        location: 'Dallas, USA',
        region: 'North America',
        x: 264,
        y: 280,
        color: '#38bdf8',
        logo: 'assets/images/teams/envy.svg',
        photo: 'assets/images/karrigan/karrigan-malmo-2017.jpg',
        sticker: null,
        roster: 'karrigan, jdm64, Nifty, Drone, Cutler',
        trophies: 'Americas Minor Championship Katowice 2019',
        summary: 'Even on a brief NA loan, karrigan led an underdog Team Envy roster straight through the Americas Minor to prove his calling works with any five players.'
      },
      {
        step: 9,
        id: 'mouz-revival',
        team: 'MOUZ (mousesports Revival)',
        short: 'MOUZ \'19–21',
        years: '2019 – 2021',
        location: 'Hamburg, Germany',
        region: 'Central Europe',
        x: 540,
        y: 224,
        color: '#ef4444',
        logo: 'assets/images/teams/mouz.png',
        photo: 'assets/images/karrigan/karrigan-hoodie.jpg',
        sticker: 'assets/images/karrigan/stickers/berlin-2019-gold.png',
        roster: 'karrigan, ropz, frozen, woxic, chrisJ',
        trophies: 'ESL Pro League S10 · CS:GO Asia Champs · ICE Challenge',
        summary: 'Rebuilt MOUZ around young superstars ropz and frozen—coaching them from raw talent into back-to-back LAN champions.'
      },
      {
        step: 10,
        id: 'faze-2',
        team: 'FaZe Clan (Golden Era)',
        short: 'FAZE \'21–26',
        years: '2021 – Apr 2026',
        location: 'Antwerp & Katowice, EU',
        region: 'Western Europe',
        x: 484,
        y: 284,
        color: '#ef4444',
        logo: 'assets/images/teams/faze-2025.svg',
        photo: 'assets/images/karrigan/karrigan-antwerp-2022.jpg',
        sticker: 'assets/images/karrigan/stickers/antwerp-2022-champion-gold.png',
        roster: 'karrigan, rain, Twistzz, broky, ropz',
        trophies: 'PGL Major Antwerp 2022 · Intel Grand Slam S4 · Katowice & Cologne',
        summary: 'His magnum opus in red and black: swept Katowice, won PGL Major Antwerp 2022 as the first international Major-winning IGL, and claimed Intel Grand Slam Season 4.'
      },
      {
        step: 11,
        id: 'falcons',
        team: 'Team Falcons (Cologne \'26)',
        short: 'FALCONS',
        years: 'Apr 2026 – Present',
        location: 'Riyadh / Cologne \'26',
        region: 'MENA & Global Stage',
        x: 825,
        y: 396,
        color: '#10b981',
        logo: 'assets/images/teams/falcons.svg',
        photo: 'assets/images/karrigan/karrigan-falcons-crest.jpg',
        sticker: 'assets/images/karrigan/stickers/singapore-2026-gold.png',
        roster: 'karrigan, NiKo, m0NESY, TeSeS, kyxsan / zonic (Coach)',
        trophies: 'IEM Cologne Major 2026 (3–0 vs FURIA)',
        summary: 'Shocked Counter-Strike in April 2026 by joining Team Falcons, reuniting with NiKo and zonic—then swept FURIA 3–0 inside Lanxess Arena two months later to lift his 2nd Major!'
      }
    ],
    autographs: [
      { name: 'Cologne 2015 (Gold)', team: 'Team SoloMid', tier: 'Covert', image: 'assets/images/karrigan/stickers/cologne-2015-gold.png' },
      { name: 'MLG Columbus 2016 (Gold)', team: 'Astralis', tier: 'Covert', image: 'assets/images/karrigan/stickers/columbus-2016-gold.png' },
      { name: 'Krakow 2017 (Gold)', team: 'FaZe Clan', tier: 'Covert', image: 'assets/images/karrigan/stickers/krakow-2017-gold.png' },
      { name: 'Boston 2018 (Gold)', team: 'FaZe Clan', tier: 'Covert', image: 'assets/images/karrigan/stickers/boston-2018-gold.png' },
      { name: 'Berlin 2019 (Gold)', team: 'mousesports', tier: 'Classified', image: 'assets/images/karrigan/stickers/berlin-2019-gold.png' },
      { name: 'Antwerp 2022 (Paper)', team: 'FaZe Clan', tier: 'Mil-Spec', image: 'assets/images/karrigan/stickers/antwerp-2022-paper.png' },
      { name: 'Antwerp 2022 (Holo)', team: 'FaZe Clan', tier: 'Restricted', image: 'assets/images/karrigan/stickers/antwerp-2022-holo.png' },
      { name: 'Antwerp 2022 (Champion Gold ★)', team: 'FaZe Clan', tier: 'Rare Special', image: 'assets/images/karrigan/stickers/antwerp-2022-champion-gold.png' },
      { name: 'Copenhagen 2024 (Gold)', team: 'FaZe Clan', tier: 'Classified', image: 'assets/images/karrigan/stickers/copenhagen-2024-gold.png' },
      { name: 'Shanghai 2024 (Gold)', team: 'FaZe Clan', tier: 'Classified', image: 'assets/images/karrigan/stickers/shanghai-2024-gold.png' },
      { name: 'Austin 2025 (Gold)', team: 'FaZe Clan', tier: 'Classified', image: 'assets/images/karrigan/stickers/austin-2025-gold.png' },
      { name: 'Budapest 2025 (Gold)', team: 'FaZe Clan', tier: 'Classified', image: 'assets/images/karrigan/stickers/budapest-2025-gold.png' },
      { name: 'Singapore 2026 (Paper)', team: 'Team Falcons', tier: 'Mil-Spec', image: 'assets/images/karrigan/stickers/singapore-2026-paper.png' },
      { name: 'Singapore 2026 (Holo)', team: 'Team Falcons', tier: 'Restricted', image: 'assets/images/karrigan/stickers/singapore-2026-holo.png' },
      { name: 'Singapore 2026 (Gold ★)', team: 'Team Falcons', tier: 'Rare Special', image: 'assets/images/karrigan/stickers/singapore-2026-gold.png' }
    ],
    gallery: [
      { src: 'assets/images/karrigan/karrigan-falcons-crest.jpg', title: 'Pointing to the Falcons Crest', era: '2026 // Team Falcons', caption: 'Two stars over the crest after cementing his second Major legacy in green and white.' },
      { src: 'assets/images/karrigan/karrigan-falcons-headshot.jpg', title: 'Team Falcons Official Portrait', era: '2026 // Team Falcons', caption: 'The 2026 Falcons IGL media day headshot—calm before the Cologne storm.' },
      { src: 'assets/images/karrigan/karrigan-falcons-polo.jpg', title: 'Captain\'s Stance (Falcons Black)', era: '2026 // Team Falcons', caption: 'Arms crossed in the black Team Falcons polo ahead of Major playoffs.' },
      { src: 'assets/images/karrigan/karrigan-faze-thankyou.jpg', title: 'Thank You, Finn "karrigan" Andersen', era: '2026 // FaZe Farewell', caption: 'End of an iconic 5-year second stint with FaZe Clan before the April 2026 move.' },
      { src: 'assets/images/karrigan.png', title: 'FaZe Clan IGL Studio Portrait', era: '2024 // FaZe Clan', caption: 'Standing tall behind the Danish flag and FaZe crest during the CS2 era.' },
      { src: 'assets/images/karrigan/karrigan-antwerp-2022.jpg', title: 'PGL Major Antwerp Champion', era: 'May 2022 // Antwerp Major', caption: 'First In-Game Leader ever to hoist a Counter-Strike Major trophy with an international roster.' },
      { src: 'assets/images/karrigan/faze-katowice-2022.jpg', title: 'Lifting IEM Katowice 2022', era: 'Feb 2022 // Spodek Arena', caption: 'karrigan and FaZe Clan hoisting the Spodek trophy in front of a sea of fans.' },
      { src: 'assets/images/karrigan/karrigan-malmo-2017.jpg', title: 'Galacticos Era Interview', era: '2017 // DH Masters Malmö', caption: 'Early FaZe Clan Galacticos days—building Counter-Strike\'s first global superteam.' },
      { src: 'assets/images/karrigan/karrigan-tsm-2015.jpg', title: 'TSM IEM San Jose Interview', era: 'Nov 2015 // Team SoloMid', caption: 'Leading the Danish core at IEM San Jose before co-founding Astralis.' },
      { src: 'assets/images/karrigan/karrigan-fnatic-csgo.jpg', title: 'Early CS:GO Stage Grind', era: '2012–2013 // Fnatic', caption: 'Young karrigan locked in on stage in the classic orange-and-black Fnatic jersey.' },
      { src: 'assets/images/karrigan/karrigan-hoodie.jpg', title: 'The karrigan Signature Hoodie', era: 'Archive // Signature Brand', caption: 'Clean monochrome portrait rocking his signature K-shield mark.' }
    ],
    timeline: [
      {
        era: '1.6 & Early GO',
        years: '2010 – 2014',
        team: 'mousesports / Fnatic / Copenhagen Wolves / Dignitas',
        badge: 'Roots',
        summary: 'Cut his teeth in Counter-Strike 1.6 with mousesports and Fnatic before transitioning to CS:GO. Early on, karrigan already balanced sharp individual AWP/rifle impact with vocal mid-round leadership.'
      },
      {
        era: 'Danish Core',
        years: '2015 – 2016',
        team: 'Team SoloMid (TSM) & Astralis (Co-Founder)',
        badge: 'Architect',
        summary: 'Led the iconic Danish core under TSM to multiple elite titles in 2015, then co-founded the player-owned Astralis organization in early 2016, establishing the structured blueprint of modern Danish CS.'
      },
      {
        era: 'Galacticos',
        years: '2016 – 2019',
        team: 'FaZe Clan (First Stint & Envy Loan)',
        badge: 'Superteam',
        summary: 'Transformed FaZe Clan into Counter-Strike\'s first true international superstar powerhouse—lifting ELEAGUE Premier 2017, ECS Season 4, IEM Sydney, and ESL One Belo Horizonte while revolutionizing mixed-nationality calling.'
      },
      {
        era: 'Revival',
        years: '2019 – 2021',
        team: 'MOUZ (mousesports)',
        badge: 'Builder',
        summary: 'Rebuilt a young MOUZ squad from the ground up with rising stars like ropz and frozen, proving his system could elevate unheralded rookies into consistent S-tier trophy contenders.'
      },
      {
        era: 'Golden Era',
        years: '2021 – Apr 2026',
        team: 'FaZe Clan (Second Stint)',
        badge: 'Antwerp Major & IGS',
        summary: 'Returned to FaZe Clan and forged one of CS history\'s greatest runs: winning IEM Katowice, IEM Cologne, PGL Major Antwerp 2022 (the first IGL to win a Major with an international roster), HLTV IGL of the Year 2022, and completing Intel Grand Slam Season 4.'
      },
      {
        era: '2026 Redemption',
        years: 'Apr 2026 – Present',
        team: 'Team Falcons',
        badge: 'Cologne Major 2026',
        summary: 'In April 2026, after FaZe\'s VRS struggles, karrigan made a bold move to Team Falcons—reuniting with NiKo and coach zonic. Just weeks later in June 2026, he captained Falcons to a 3–0 Grand Final sweep over FURIA at Lanxess Arena to lift the IEM Cologne Major 2026.'
      }
    ],
    traits: [
      {
        title: 'The Mid-Round Pivot',
        tag: 'Macro Calling',
        desc: 'Rarely locks into rigid scripts. Reads CT aggression off early utility trades and flips the attack across the map with 25 seconds left.'
      },
      {
        title: 'International Glue',
        tag: 'Leadership',
        desc: 'Made English-speaking multinational rosters Major champions twice—translating diverse individual playstyles into cohesive team identity.'
      },
      {
        title: 'Sacrificial Entry & Info',
        tag: 'In-Server Role',
        desc: 'Willingly runs in first with a P250 or flashbang so his star riflers and AWPers get clean trade kills and map space.'
      },
      {
        title: 'Arena Showman',
        tag: 'LAN Aura',
        desc: 'Feeds off roaring Major crowds—turning Lanxess Arena and Spodek into sixth-man energy boosts during overtime thrillers.'
      }
    ],
    trivia: [
      {
        q: 'Which two Majors has karrigan won as In-Game Leader?',
        options: ['Antwerp 2022 & Cologne 2026', 'Boston 2018 & Antwerp 2022', 'Stockholm 2021 & Paris 2023', 'Copenhagen 2024 & Cologne 2026'],
        answer: 0,
        note: 'karrigan won PGL Major Antwerp 2022 with FaZe Clan and IEM Cologne Major 2026 with Team Falcons.'
      },
      {
        q: 'Which historic milestone did karrigan achieve at PGL Major Antwerp 2022?',
        options: ['Oldest AWPer MVP', 'First IGL to win a Major with an international roster', 'First 16-0 Major Final', 'Highest HLTV rating in a Final'],
        answer: 1,
        note: 'Antwerp 2022 marked the first time an international mixed-nationality roster lifted a Counter-Strike Major trophy.'
      },
      {
        q: 'In April 2026, which team did karrigan join, reuniting with NiKo and coach zonic?',
        options: ['Astralis', 'G2 Esports', 'Team Falcons', 'MOUZ'],
        answer: 2,
        note: 'karrigan moved to Team Falcons in April 2026 and swept FURIA 3–0 at the IEM Cologne Major two months later.'
      },
      {
        q: 'Which player-owned Danish organization did karrigan co-found in early 2016?',
        options: ['Heroic', 'North', 'Astralis', 'Copenhagen Wolves'],
        answer: 2,
        note: 'After dominating 2015 under Team SoloMid, karrigan and his Danish teammates co-founded Astralis in January 2016.'
      },
      {
        q: 'Which young MOUZ rifler did karrigan mentor in 2019–2021 before winning Antwerp 2022 together on FaZe?',
        options: ['ropz', 'broky', 'Twistzz', 'm0NESY'],
        answer: 0,
        note: 'karrigan developed Robin "ropz" Kool on MOUZ before bringing him over to FaZe Clan in early 2022.'
      },
      {
        q: 'Which prestigious multi-tournament prize did karrigan\'s FaZe Clan complete in 2023?',
        options: ['BLAST World Tour', 'Intel Grand Slam Season 4', 'PGL Circuit Crown', 'ESL Challenger Slam'],
        answer: 1,
        note: 'FaZe Clan won IEM Katowice 2022, ESL Pro League S15, IEM Cologne 2022, and ESL Pro League S17 to claim Intel Grand Slam Season 4.'
      }
    ]
  },

  csEssentials: [
    {
      title: 'Sub-Tick Precision & Movement',
      tag: 'Core Mechanics',
      desc: 'CS2 evaluates shooting and movement inputs between server ticks, demanding crisp counter-strafing (tapping the opposite movement key to hit 0 velocity before firing).'
    },
    {
      title: 'Volumetric Dynamic Smokes',
      tag: 'CS2 Utility',
      desc: 'Smokes fill interiors naturally, react to gunfire with brief micro-holes, and can be temporarily dispersed by HE grenades—creating ninja defuse & timing windows.'
    },
    {
      title: 'MR12 Economy Discipline',
      tag: 'Economy',
      desc: 'First to 13 rounds wins (MR12). Managing loss bonus ($1,400–$3,400), eco saves, and force-buys determines whether your squad holds rifles in key gun rounds.'
    },
    {
      title: 'Premier Pick & Ban',
      tag: 'Competitive',
      desc: 'Before every Premier match, captains veto through the 7-map Active Duty pool—forcing deep preparation on Mirage, Inferno, Nuke, Ancient, Anubis, Dust II, and Cache.'
    }
  ]
};
