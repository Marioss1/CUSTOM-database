import stdio from "stdio";
import execCommand from "./execCommand.js";
import Errors from "./Errors.js";
import getRegex from "./regexp.js";
console.log("UPDATE", getRegex("UPDATE "));
console.log();
console.log("SELECT", getRegex("SELECT "));
console.log();
console.log("INSERT", getRegex("INSERT "));
console.log();
console.log("DELETE", getRegex("DELETE "));
console.log();
// console.log("HASCLAUSE", getRegex("HASCLAUSE "));
// console.log();
// console.log("WHERECLAUSE", getRegex("WHERECLAUSE "));


// do {
//   const command = await getCommand("type exit to exit the program");
//   if (command.trim().toLowerCase() === "exit") break;
//   if (isPrimaryCommandValid(command)) {
//     const result = execCommand(command);
//     if (result) console.log(JSON.stringify(result, null, " "));
//   } else {
//     Errors.print(-4, {
//       param: primaryCommand,
//       description: "Available commnads: INSERT | DELETE | UPDATE | SELECT",
//     });
//   }
// } while (true);
execCommand('DELETE b FROM test WHERE {"b": [1,2,3]}');
async function getCommand(message) {
  const command = stdio.ask(message ?? "");
  return await command;
}

export function isPrimaryCommandValid(command) {
  const primaryCommand = /^[A-Z]+ /g.exec(command)[0].trim();
  if (
    primaryCommand === "INSERT" ||
    primaryCommand === "DELETE" ||
    primaryCommand === "UPDATE" ||
    primaryCommand === "SELECT"
  ) {
    return true;
  }

  return false;
}
