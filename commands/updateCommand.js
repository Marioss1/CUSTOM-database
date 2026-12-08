import clauseCommand from "./clauseCommand.js";
import FileSystem from "../FileSystem.js";
import { isTableExists } from "../utils/utils.js";

export default function updateCommand(groups) {
  for (const table of groups.tables) {
    if (!isTableExists(table)) {
      throw { errCode: -4058, param: table };
    }
    if (Object.hasOwn(groups.json, "_id")) {
      throw { errCode: -2, param: "_id", description: "_id CannotBeUpdated" };
    }
  }
  const results = [];
  const tablesToUpdate = [];

  groups.tables.forEach((table) => {
    const data = FileSystem.readTable(table);
    const newTable = { tableName: table, data: [], shouldUpdate: false };
    data.forEach((row) => {
      let newRow = { ...row };
      let shouldUpdate = true;
      const clauseCommandBinded = clauseCommand.bind(null, groups?.clause, {
        clauseValue: groups?.clauseValue,
        currentRow: row,
      });
      if (groups?.clause) shouldUpdate = clauseCommandBinded();
      if (shouldUpdate) {
        newRow = updateRow(row, groups.json[0]);
        if (!newTable.shouldUpdate) {
          // means that is the first time that a row
          // is going to be updated
          results.push({ [table]: [newRow] });
        } else {
          results.at(-1)[table].push(newRow);
        }
        newTable.shouldUpdate = true;
      }
      newTable.data.push(newRow);
    });
    if (newTable.shouldUpdate) {
      tablesToUpdate.push(newTable);
    }
  });
  tablesToUpdate.forEach((table) => {
    FileSystem.write(table.tableName, table.data);
  });
  return results.length !== 0 ? results : "NothingToUpdate";
}

function updateRow(row, json) {
  return { ...row, ...json };
}
