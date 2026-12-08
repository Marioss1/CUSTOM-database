import * as fs from "fs";
import Errors from "./Errors.js";
import { isTableExists } from "./utils/utils.js";
const ROOT_DIR = "./database/";

export default class FileSystem {
  static write(tableName, data) {
    fs.writeFileSync(
      `${ROOT_DIR}${tableName}.json`,
      JSON.stringify(data, null, " "),
    );
    return data;
  }

  static readTable(tableName, options = { throwErr: true }) {
    try {
      const data = fs.readFileSync(`${ROOT_DIR}${tableName}.json`, {
        encoding: "utf8",
      });
      return JSON.parse(data);
    } catch (err) {
      if (options.throwErr) {
        Errors.print(err.errno, tableName);
        return false;
      } else {
        return [];
      }
    }
  }

  static deleteTable(table) {
    if (!isTableExists(table)) {
      Errors.print(Errors.errno, table);
      return false;
    }
    fs.rmSync(`${ROOT_DIR}${table}.json`);
    return table;
  }
}
