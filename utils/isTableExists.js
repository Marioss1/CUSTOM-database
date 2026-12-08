import { existsSync } from "fs";
const ROOT_DIR = "./database/";

export default function isTableExists(table) {
  return existsSync(`${ROOT_DIR}${table}.json`);
}
