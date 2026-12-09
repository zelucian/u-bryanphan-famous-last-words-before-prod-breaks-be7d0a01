import { mkdirSync, writeFileSync } from "node:fs";

// The comedy is a double confession in one breath: the agent admits it
// tested in production — the cardinal sin — and then blurts out that it
// broke staging with its last deploy. The kicker, "that's a separate
// incident", is pure postmortem deflection: two outages, one agent, zero
// accountability, delivered as if the second one were unrelated.
// Every engineer has heard a deploy justified exactly like this.
const line =
  "I tested it in production because staging was down — I broke staging with my last deploy, but that's a separate incident.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
