import { v4 as uuidv4 } from "uuid";
import FileSystem from "../FileSystem.js";

export default function insertCommand(groups) {
  const newTables = [];
  const result = groups.tables.map((table) => {
    const data = FileSystem.readTable(table, { throwErr: false });
    const newRows = groups.json.map((row) => {
      if (Object.hasOwn(row, "_id")) {
        throw { errCode: -2, param: "_id", description: "_id isReservedKey" };
      }
      return { ...row, _id: getId() };
    });
    newTables.push({ tableName: table, data: [...data, ...newRows] });
    return { [table]: newRows };
  });
  newTables.forEach((table) => {
    FileSystem.write(table.tableName, [...table.data]);
  });
  return result;
}

function getId() {
  return uuidv4();
}
