import stdio from "stdio";
import execCommand from "./execCommand.js";
import Errors from "./Errors.js";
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
execCommand(
  "DELETE columnOne, columnsTwo FROM tableOne,tableTwo HAS string.method(a, 4).method(c, 2)"
);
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
