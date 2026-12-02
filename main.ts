// Pitch a Game in One Line — variant C: "Grandma Heist".
// A heist comedy pitch. The game and its hook are kept in one object;
// main() composes the line, checks the 140-character gate, and writes
// the finished pitch to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface GamePitch {
  name: string;
  hook: string;
}

const game: GamePitch = {
  name: "Grandma Heist",
  hook: "four grandmas plan the perfect museum robbery between bingo nights, armed only with knitting needles and gossip.",
};

function main(): void {
  const line = `${game.name}: ${game.hook}`;
  if (line.length > 140) {
    throw new Error(`pitch too long: ${line.length} chars`);
  }
  if (line.includes("\n") || line !== line.trim()) {
    throw new Error("pitch must be a single clean line");
  }
  const dest = join("/", "output", "entry.txt");
  mkdirSync(join("/", "output"), { recursive: true });
  writeFileSync(dest, line, "utf8");
  console.log(`done — ${line.length} characters at ${dest}`);
}

main();
