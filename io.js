import fs from "fs/promises";

export async function readJson(filePath) {
  const data = await fs.readFile(filePath, "utf-8");
  return JSON.parse(data);
}

export async function writeJson(filePath, content) {
  const contentString = JSON.stringify(content);
  await fs.writeFile(filePath, contentString);
}
