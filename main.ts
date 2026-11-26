import { mkdirSync, writeFileSync } from "node:fs";

// A fortune cookie for a software engineer: the late-night code you wrote
// comes back to be reviewed by your own morning self — and reads like a
// stranger wrote it. Fresh angle (no "works on my machine", no "it's not a
// bug, it's a feature"), declarative fortune-cookie shape, punchline ("the
// author") at the very end.
const FORTUNE =
  "The code you wrote at 2 a.m. will be reviewed at 9 a.m. by you, and you will not recognise the author.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORTUNE, "utf8");
