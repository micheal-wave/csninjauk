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
    role: 'In-Game Leader (IGL)',
    currentTeam: 'Team Falcons (April 2026–Present)',
    stats: [
      { label: 'Major Championships', value: '2x' },
      { label: 'Intel Grand Slam', value: 'Season 4' },
      { label: 'S-Tier Titles', value: '20+' },
      { label: 'Tier-1 Longevity', value: '16+ Yrs' }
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
        team: 'FaZe Clan (First Stint)',
        badge: 'Superteam',
        summary: 'Transformed FaZe Clan into Counter-Strike\'s first true international superstar powerhouse—lifting ELEAGUE Premier 2017, ECS Season 4, IEM Sydney, and ESL One Belo Horizonte while revolutionizing mixed-nationality calling.'
      },
      {
        era: 'Revival',
        years: '2019 – 2021',
        team: 'mousesports',
        badge: 'Builder',
        summary: 'Rebuilt a young mousesports squad from the ground up with rising stars like ropz and frozen, proving his system could elevate unheralded rookies into consistent S-tier trophy contenders.'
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
