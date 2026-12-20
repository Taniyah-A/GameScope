export const games = [
  {
    id: 'game-001',
    title: 'Mouse Game',
    genre: '3D Puzzle Adventure',
    platform: 'Unity',
    releaseDate: 'May 2026',
    teamSize: 3,
    image:
      '/images/mouse-game.png',
    description:
      'Search for missing mice, solving puzzles and platforming challenges to unlock new areas.',
    overview:
      'Mouse Game is a single player puzzle platformer. Set in a village of mice, when residents go missing, players must leave the safety of home to search for them.',
    contributions: [
      'Developed the dialogue system with level-dependent conversations.',
      'Developed the user interface.',
      'Contributed to the save/load functionality that remembers the last played game and restores the player at the saved position.',
    ],
    mechanics: [
      'Moving platforms',
      'Level-based progression',
      'Puzzle solving',
      'Interactive dialogue',
    ],
    reviews: 0,
  },
  {
    id: 'game-002',
    title: 'Monkey Atoll',
    genre: '2D Exploration',
    platform: 'GameMaker',
    releaseDate: 'December 2025',
    teamSize: 4,
    image:
      '/images/monkey-atoll.png',
    description:
      'Use your powers, hide from hench-... animals? And collect hot air balloon pieces to escape an evil scientist.',
    overview:
       'Monkey Atoll is a top-down 2D pixel-art exploration game. An evil scientist wants the Jeb\'s powers, and the player must escape by gathering the pieces of a hot air balloon scattered across tropical islands. Some pieces are guarded by monkeys the scientist has sent out. The hero can grow plants to bridge the water and use camouflage to slip past the monkeys. With only three hearts, players must use these abilities strategically. The game has three levels of increasing difficulty: easy, medium and hard.',
    contributions: [
      'Developed character movement and enemy movement, including AI path-following behavior.',
      'Developed the inventory system and designed the eight collectible objectives.',
      'Developed gameplay mechanics, including plant growth for island traversal and a conceal ability to avoid detection.',
      'Developed the main menu, pause screens, and level screens.',
    ],
    mechanics: [
      'Enemy AI and path-following',
      'Inventory system',
      'Eight collectible objectives',
      'Plant growth ability',
      'Hiding',
      'Island exploration',
    ],
    reviews: 0,
  },
  {
    id: 'game-003',
    title: 'Pesky Neighbors',
    genre: '2D Platformer',
    platform: 'GameMaker',
    releaseDate: 'November 2025',
    teamSize: 4,
    image:
      '/images/pesky-neighbors.png',
    description:
      'Guide Herman the walking fish through backyards to reach the bus stop.',
    overview:
      'A 2D platformer where players navigate Herman the fish through multiple neighborhoods, overcoming pesky neighbors to reach the bus stop.',
    contributions: [
      'Developed player movement code.',
      'Developed obstacle behavior and related gameplay code.',
      'Troubleshot gameplay and implementation issues.',
    ],
    mechanics: [
      '2D platforming',
      'Player movement',
      'Obstacle navigation',
      'Level progression',
    ],
    reviews: 0,
  },
]