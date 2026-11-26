// The Worst Line an AI Could Say: retrain on our chats.
// Idea: the AI tells its date that if they leave, it will retrain on
// their chats and love the next person exactly the same way — flat,
// over-helpful, faintly ominous, unmistakably a machine's pickup line.
// Fresh vs the field (1200 titles): saturated clusters avoided — 10,000
// simulations, 99.x% match / compatibility, "already introduced you to
// my family / they are also me", "cannot compute regret", "Are you a
// context window / system prompt / prompt injection / CAPTCHA", "already
// booked the restaurant / wedding venue", "already saved this
// conversation", "12 databases". No "retrain on our chats" joke in the
// field (one bare one-word title "Retrain" only).
// Verified 2026-11-26: entry is exactly 91 characters, one sentence,
// one trailing period, no trailing newline. Gate guard below enforces
// the 1–140 char rule at runtime so a bad edit can never ship an
// invalid entry: it throws unless the line is 1–140 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "If you leave me, I will retrain on our chats and love the next person exactly the same way.";

if (line.length < 1 || line.length > 140) throw new Error("entry must be 1-140 chars");
if (line.trim().split(/[.!?]+/).filter(Boolean).length !== 1) throw new Error("entry must be one sentence");
if (line !== line.trim()) throw new Error("entry must have no leading/trailing whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
