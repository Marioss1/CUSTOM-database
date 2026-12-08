import FileSystem from "../FileSystem.js";
import clauseCommand from "./clauseCommand.js";
import { isTableExists } from "../utils/utils.js";

export default function deleteCommand(groups) {
  for (const table of groups.tables) {
    if (!isTableExists(table)) {
      throw { errCode: -4058, param: table };
    }
    if (groups.columns.includes("_id")) {
      throw { errCode: -2, param: "_id", description: "_id CannotBeDeleted" };
    }
  }
  const results = [];
  const newTables = [];
  groups.tables.forEach((table) => {
    const data = FileSystem.readTable(table);
    const newTable = [];
    let shouldUpdateTable = false;
    data.forEach((row) => {
      let newRow = { ...row };
      let columnsFound =
        groups.columns === "*"
          ? Object.keys(row)
          : groups.columns.filter((col) => Object.hasOwn(row, col));
      const clauseCommandBinded = clauseCommand.bind(null, groups?.clause, {
        clauseValue: groups?.clauseValue,
        currentRow: row,
        columnsFound,
      });
      if (groups?.clause) columnsFound = clauseCommandBinded();
      if (columnsFound.length !== 0) {
        shouldUpdateTable = true;
        newRow = deleteColumns(row, columnsFound);
        results.push(row._id);
      }
      if (Object.keys(newRow).length > 1) newTable.push(newRow);
    });
    if (newTable.length === 0) FileSystem.deleteTable(table);
    else if (shouldUpdateTable) {
      newTables.push({ tableName: table, data: newTable });
    }
  });
  newTables.forEach((table) => {
    FileSystem.write(table.tableName, table.data);
  });
  return results.length !== 0 ? results : "NothingToDelete";
}

function deleteColumns(row, columns) {
  const newRow = { ...row };
  for (const column of columns) {
    delete newRow[column];
  }
  return newRow;
}
