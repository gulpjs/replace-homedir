import os from "node:os";
import path from "node:path";

/**
 * Replace user home in a string with another string.
 *
 * @param {string} filepath The user-provided filepath.
 * @param {string | ((match: string, offset: number, input: string) => string)} replacement String to use as the replacement or function to run to produce a replacement string.
 * @returns {string} The updated filepath.
 */
export default function replaceHomedir(filepath, replacement) {
  if (typeof filepath !== "string") {
    throw new Error("Path for replace-homedir must be a string.");
  }

  if (!path.isAbsolute(filepath)) {
    return filepath;
  }

  const home = os.homedir();

  if (!path.isAbsolute(home)) {
    return filepath;
  }

  const lookupHome = path.normalize(`${home}${path.sep}`);
  const lookupPath = path.normalize(`${filepath}${path.sep}`);

  if (!lookupPath.startsWith(lookupHome)) {
    return filepath;
  }

  const output = filepath.replace(lookupHome, (match, offset, input) => {
    let result = replacement;

    if (typeof replacement === "function") {
      result = replacement(match, offset, input);
    }

    return `${result}${path.sep}`;
  });

  return path.normalize(output);
}
