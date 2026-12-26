# Dicewood

[Enter the woods](https://short-matthew-f.github.io/dicewood/)

Guide Pip through five duels in each wood. Beat the crowned opponent to unlock the next wood. The eight woods repeat at increasing difficulty.

Tap a die to keep it, then reroll the rest. All five dice count. Once per battle, use Trick to raise one die by one. Six wraps to one. The Hands book shows multipliers. Red dice deal extra damage, blue dice block, and green heals before the enemy hits.

- Strike deals full damage. Guard trades some damage for extra block. Both buttons show the outcome including armor and lethal hits. A defeated opponent cannot retaliate.
- Defeat enemies to draft up to four relics or rest. Pick gear in the outfitter. Gold and gear survive a lost run. Relics last for the current wood.
- Pay attention to the boss condition above the battlefield. Equip a trophy in Relics to carry one boss power into future runs.

The tests check every hand, held dice, tricks, previews, rewards and a simulated campaign across all eight woods.

## Install and develop

On iPhone, open the game in Safari and use Share → Add to Home Screen. Launch once online for offline play. Saves live on the current device in the browser or installed app. Clearing site data erases them. Updates download automatically and wait for a break in play before reloading.

Open index.html directly to play from source. No package installation is required.

- `node test.mjs` runs the game logic tests.
- `node pack.mjs` builds a portable HTML file in the parent directory.
- `node pack.mjs --pages` builds the PWA in _site. Serve that directory on localhost for offline testing.

GitHub Actions tests and publishes main to Pages. The art is drawn in Canvas and SVG. Audio cues use Web Audio. Font licenses are in fonts/.
