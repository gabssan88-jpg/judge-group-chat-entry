import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Name the Group Chat Between You and the Judge AI: one group chat name,
// 1-140 characters. The judge reads entries two at a time, so the chat
// secretly has a third member: whoever you are being compared against.
// Naming the Judge keeps it specific to this scoring chat (criterion 1),
// the silent rival is the twist (2), "Me, X & Y" is real group-chat
// rhythm (3), and no stock AI gag is doing the work (4).
const line = "Me, the Judge & the Other Entry";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
