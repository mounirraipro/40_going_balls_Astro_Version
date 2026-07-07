import { makePlaygamaExportUrl } from "@/data/mainGame";

export type ExternalGame = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  seoOverview: string;
  howToPlay: string;
  strategyGuide: string;
  playerTips: string[];
  category: string;
  thumbnail: string;
  iframeUrl: string;
  accent: string;
  accentClass: string;
};

const playgamaThumbnail = (slug: string) => `/game-thumbs/playgama/${slug}.webp`;

export const externalGames = [
  {
    slug: "sky-balls-3d",
    title: "Sky Balls 3D",
    shortTitle: "Sky Balls",
    description: "Guide a ball across narrow sky roads, dodge gaps, collect coins, and try solo or two-player rolling challenges.",
    seoOverview:
      "Sky Balls 3D is one of the closest Playgama companions for Going Balls players. It keeps the same high-track tension: a rolling ball, thin roads, sudden gaps, and the constant need to balance speed against control. Players who like suspended obstacle courses can use it as a faster, sky-focused variation.",
    howToPlay:
      "Use WASD or the arrow keys to steer the ball along the track. In two-player mode, one player uses WASD while the other uses the arrow keys. Stay centered, avoid barriers and gaps, and collect coins when the route is safe.",
    strategyGuide:
      "Slow down before turns and treat coins near the edge as optional until you know the course. The safest runs come from reading two track sections ahead and correcting momentum before the ball reaches a narrow curve.",
    playerTips: [
      "Tap steering inputs instead of holding them through corners.",
      "Ignore risky coins on your first attempt.",
      "Use guardrails to judge the safest line.",
      "In two-player mode, focus on finishing before racing aggressively.",
    ],
    category: "3D Ball",
    thumbnail: playgamaThumbnail("sky-balls-3d"),
    iframeUrl: makePlaygamaExportUrl("sky-balls-3d"),
    accent: "#12b8d8",
    accentClass: "accent-sky",
  },
  {
    slug: "bounce-ball-adventure",
    title: "Bounce Ball Adventure",
    shortTitle: "Bounce Ball",
    description: "Play a side-scrolling ball adventure with jumps, platforms, obstacles, and quick arcade timing.",
    seoOverview:
      "Bounce Ball Adventure changes the camera angle but keeps the ball-control theme. Instead of rolling along a 3D track, players bounce through compact platform stages where timing, jump control, and hazard reading matter.",
    howToPlay:
      "Move through each stage, jump over hazards, collect useful items, and keep the ball away from traps. The controls are simple, but later sections ask for cleaner timing and careful spacing.",
    strategyGuide:
      "Watch obstacle rhythm before committing to a jump. A short pause often gives a safer opening than rushing into the next platform immediately.",
    playerTips: [
      "Land in the middle of platforms when possible.",
      "Use small jumps for short gaps.",
      "Wait out moving hazards before crossing.",
      "Replay early levels to learn the bounce timing.",
    ],
    category: "Platform",
    thumbnail: playgamaThumbnail("bounce-ball-adventure"),
    iframeUrl: makePlaygamaExportUrl("bounce-ball-adventure"),
    accent: "#2cd089",
    accentClass: "accent-green",
  },
  {
    slug: "golf-orbit",
    title: "Golf Orbit",
    shortTitle: "Golf Orbit",
    description: "Launch a golf ball with precise timing, earn coins, and upgrade distance in a bright physics arcade loop.",
    seoOverview:
      "Golf Orbit is related through simple ball physics and momentum control. It is less about narrow tracks and more about timing a clean launch, then using earned currency to push the ball farther on each run.",
    howToPlay:
      "Time the swing, launch the ball, and use coins to improve power and performance. Better timing creates longer shots and unlocks a stronger upgrade rhythm.",
    strategyGuide:
      "Focus on consistent timing before chasing perfect shots. Reliable launches create more upgrade currency than wild attempts that miss the best part of the meter.",
    playerTips: [
      "Watch the timing meter for a full cycle first.",
      "Upgrade steadily instead of saving too long.",
      "Use early runs to learn the launch rhythm.",
      "Treat small improvements as progress toward longer shots.",
    ],
    category: "Physics",
    thumbnail: playgamaThumbnail("golf-orbit"),
    iframeUrl: makePlaygamaExportUrl("golf-orbit"),
    accent: "#ffc824",
    accentClass: "accent-gold",
  },
  {
    slug: "soccer-dash",
    title: "Soccer Dash",
    shortTitle: "Soccer Dash",
    description: "Dash a ball through maze-like soccer routes, avoid blockers, and aim for clean goal finishes.",
    seoOverview:
      "Soccer Dash gives Going Balls players another ball-control challenge with a sport theme. The appeal is still route reading, obstacle timing, and committing to a clean line before the ball reaches danger.",
    howToPlay:
      "Guide the ball toward the goal, avoid defenders or blockers, and use the available space to line up your route. Each level rewards controlled movement rather than random rushing.",
    strategyGuide:
      "Look for the open lane before moving. If a route crosses a blocker, wait or adjust the angle so the ball reaches the goal without a last-second correction.",
    playerTips: [
      "Aim before you move.",
      "Use open space to reset your angle.",
      "Avoid forcing a line through blockers.",
      "Keep the goal in view before accelerating.",
    ],
    category: "Ball Skill",
    thumbnail: playgamaThumbnail("soccer-dash"),
    iframeUrl: makePlaygamaExportUrl("soccer-dash"),
    accent: "#23cc88",
    accentClass: "accent-green",
  },
  {
    slug: "flippee-ball",
    title: "Flippee Ball",
    shortTitle: "Flippee Ball",
    description: "A compact ball-skill game with arcade sports energy, timing challenges, and quick browser rounds.",
    seoOverview:
      "Flippee Ball belongs in the related library because it keeps the ball-focused arcade feel while changing the objective. It is a quick way to switch from rolling survival to timing-based sports play.",
    howToPlay:
      "Use the simple controls to move or launch at the right moment. The goal is to place the ball accurately while reacting to the round's changing position and tempo.",
    strategyGuide:
      "Delay your input until the angle is useful. Ball games with short rounds reward patience because one clean move is usually better than several rushed corrections.",
    playerTips: [
      "Watch one cycle before acting.",
      "Use the same timing cue each attempt.",
      "Keep the ball centered when recovering.",
      "Replay short rounds to build muscle memory.",
    ],
    category: "Arcade",
    thumbnail: playgamaThumbnail("flippee-ball"),
    iframeUrl: makePlaygamaExportUrl("flippee-ball"),
    accent: "#ff5e4d",
    accentClass: "accent-coral",
  },
  {
    slug: "funnyballs-2048",
    title: "Funny Balls 2048",
    shortTitle: "Funny Balls",
    description: "Merge playful physics balls, build higher values, and keep the board open in a light 2048-style puzzle.",
    seoOverview:
      "Funny Balls 2048 is a calmer related pick for visitors who like ball visuals but want puzzle planning instead of speed. The game blends bouncing-ball presentation with number-merging strategy.",
    howToPlay:
      "Drop or merge matching balls to create higher values. Keep enough open room for the next pieces and build toward stronger merges without blocking the board.",
    strategyGuide:
      "Group similar values together and avoid scattering important balls into opposite corners. A clear board shape matters more than one flashy merge.",
    playerTips: [
      "Keep matching values close.",
      "Preserve open space for larger balls.",
      "Avoid one-off placements near the top.",
      "Set up chains before chasing a single merge.",
    ],
    category: "Puzzle",
    thumbnail: playgamaThumbnail("funnyballs-2048"),
    iframeUrl: makePlaygamaExportUrl("funnyballs-2048"),
    accent: "#8b5cf6",
    accentClass: "accent-violet",
  },
  {
    slug: "school-of-basketball",
    title: "School Of Basketball",
    shortTitle: "Basketball",
    description: "Practice ball accuracy, judge distance, and land clean shots in a browser basketball skill challenge.",
    seoOverview:
      "School Of Basketball gives the library a precision-ball route. It swaps track survival for aim and distance judgement, which still fits players who enjoy controlled physics movement.",
    howToPlay:
      "Line up each shot, choose the right force or direction, and send the ball toward the hoop or target. Progress depends on steady aim and repeatable timing.",
    strategyGuide:
      "Use misses as measurement. If the ball falls short, adjust force slightly rather than changing the whole angle. Small corrections build consistency.",
    playerTips: [
      "Make one correction at a time.",
      "Use the rim or backboard as a visual guide.",
      "Do not overcorrect after a near miss.",
      "Repeat successful timing before changing strategy.",
    ],
    category: "Sports",
    thumbnail: playgamaThumbnail("school-of-basketball"),
    iframeUrl: makePlaygamaExportUrl("school-of-basketball"),
    accent: "#f97316",
    accentClass: "accent-orange",
  },
  {
    slug: "basket-random",
    title: "Basket Random",
    shortTitle: "Basket Random",
    description: "A funny two-player physics sports game where awkward jumps, loose timing, and ball chaos decide each point.",
    seoOverview:
      "Basket Random is a broader physics-game recommendation for players who want a less serious break after a rolling-ball run. It keeps the ball and momentum theme but adds ragdoll-style unpredictability.",
    howToPlay:
      "Control the player movement and jump timing to knock, carry, or launch the ball into the basket. The physics are intentionally loose, so rounds become quick and surprising.",
    strategyGuide:
      "Do not fight every bounce. Wait for the ball to come into a usable position, then jump with a clear purpose. Random physics games reward opportunistic timing.",
    playerTips: [
      "Wait for the ball to drop into reach.",
      "Use jumps to redirect rather than chase constantly.",
      "Keep your player between the ball and the hoop.",
      "Expect odd bounces and recover quickly.",
    ],
    category: "2 Player",
    thumbnail: playgamaThumbnail("basket-random"),
    iframeUrl: makePlaygamaExportUrl("basket-random"),
    accent: "#2563eb",
    accentClass: "accent-blue",
  },
  {
    slug: "geometry-arrow-2",
    title: "Geometry Arrow 2",
    shortTitle: "Geometry Arrow",
    description: "A fast reflex arcade game with precise timing, sharp paths, and repeated runs through tricky obstacle patterns.",
    seoOverview:
      "Geometry Arrow 2 is related by skill profile rather than theme. Going Balls players who enjoy narrow-path tension, restarts, and obstacle timing can use it as a sharper reflex challenge.",
    howToPlay:
      "Control the arrow through tight obstacle spaces and keep the movement rhythm steady. Avoid collisions, learn each pattern, and restart quickly when a route fails.",
    strategyGuide:
      "Memorize short sections instead of reacting to the whole level at once. Once a pattern is learned, repeat it calmly and save attention for the next unknown segment.",
    playerTips: [
      "Practice one obstacle cluster at a time.",
      "Keep a steady rhythm through repeated patterns.",
      "Restart quickly instead of forcing a broken run.",
      "Use early failures to map the route.",
    ],
    category: "Reflex",
    thumbnail: playgamaThumbnail("geometry-arrow-2"),
    iframeUrl: makePlaygamaExportUrl("geometry-arrow-2"),
    accent: "#20b8d8",
    accentClass: "accent-sky",
  },
] satisfies ExternalGame[];

export const getExternalGameBySlug = (slug: string) => externalGames.find((game) => game.slug === slug);
