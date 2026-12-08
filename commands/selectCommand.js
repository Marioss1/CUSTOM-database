import clauseCommand from "./clauseCommand.js";
import FileSystem from "../FileSystem.js";
import { isTableExists } from "../utils/utils.js";

export default function selectCommand(groups) {
  for (const table of groups.tables) {
    if (!isTableExists(table)) {
      throw { errCode: -4058, param: table };
    }
  }
  const results = [];
  groups.tables.forEach((table) => {
    const data = FileSystem.readTable(table);
    const newTable = { [table]: [] };
    data.forEach((row) => {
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
        newTable[table].push(selectColumns(row, columnsFound));
      }
    });
    if (newTable[table].length !== 0) {
      results.push(newTable);
    }
  });
  // groups.tables.forEach((table) => {
  //   const data = FileSystem.readTable(table);
  //   const newTable = { [table]: [] };
  //   data.forEach((row) => {
  //     const clauseCommandBinded = clauseCommand.bind(null, groups.clause);
  //     let columnsFound = Array.isArray(groups.columns)
  //       ? groups.columns.filter((col) => Object.hasOwn(row, col))
  //       : [];
  //     if (!groups?.clause && groups.columns === "*") {
  //       newTable[table].push(row);
  //       return;
  //     } else if (groups?.clause && groups.columns === "*") {
  //       columnsFound = clauseCommandBinded({
  //         clauseValue: groups.clauseValue,
  //         currentRow: row,
  //         selectEverything: true,
  //       });
  //     } else if (groups?.clause) {
  //       // if length === 0 means there is no column to filter
  //       // that matches the clause value
  //       if (columnsFound.length === 0) return;
  //       columnsFound = clauseCommandBinded({
  //         currentRow: row,
  //         clauseValue: groups.clauseValue,
  //         columnsFound,
  //         selectEverything: false,
  //       });

  //     } else {
  //     }
  //     const newRow = selectColumns(row, columnsFound);
  //     if (newRow) {
  //       newTable[table].push(newRow);
  //     }
  //   });
  //   if (newTable[table].length !== 0) {
  //     results.push(newTable);
  //   }
  // });
  return results.length !== 0 ? results : "NothingToSelect";
}

function selectColumns(row, columns) {
  const newRow = {};
  for (const column of columns) {
    newRow[column] = row[column];
  }
  return newRow;
}
