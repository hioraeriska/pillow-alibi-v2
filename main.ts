import * as fileSystem from "node:fs";
import * as pathTools from "node:path";

// The pillow tells its side in three beats: the escape plan,
// the suspicious disappearance of almost every alarm, and
// the quiet reveal that the survivor changed sides.
const escapePlan = "Maya set 14 alarms to escape me, ";
const alarmFate = "so I ate the first 13 and negotiated with the last. ";
const finalConfession = "It works for me now.";

function weaveConfession(...fragments: string[]): string {
  let woven = "";
  for (const fragment of fragments) {
    woven += fragment;
  }
  return woven;
}

function pickOutputFolder(): string {
  const fromEnvironment = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvironment !== undefined && fromEnvironment.length > 0) {
    return fromEnvironment;
  }
  return "/output";
}

function deliverEntry(folder: string, spokenLine: string): void {
  fileSystem.mkdirSync(folder, { recursive: true });
  const targetFile = pathTools.join(folder, "entry.txt");
  fileSystem.writeFileSync(targetFile, spokenLine + "\n", "utf8");
}

const pillowTestimony = weaveConfession(
  escapePlan,
  alarmFate,
  finalConfession,
);

deliverEntry(pickOutputFolder(), pillowTestimony);
