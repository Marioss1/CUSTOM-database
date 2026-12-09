import insertCommand from "./commands/insertCommand.js";
import deleteCommand from "./commands/deleteCommand.js";
import updateCommand from "./commands/updateCommand.js";
import selectCommand from "./commands/selectCommand.js";
import getRegex from "./regexp.js";
import Errors from "./Errors.js";
import { transformGroups } from "./utils/utils.js";

const command_functions = Object.freeze({
  INSERT: insertCommand,
  DELETE: deleteCommand,
  UPDATE: updateCommand,
  SELECT: selectCommand,
});

export default function execCommand(command) {
  const regex = getRegex(command);
  if (!regex || new RegExp(regex).exec(command)?.[0] !== command) {
    Errors.print(-4, { param: command });
    return false;
  }
  try {
    const groups = transformGroups(cleanUpGroups(getGroups(regex, command)));
    const fn = command_functions[groups.primaryCommand];
    return fn?.(groups);
  } catch (error) {
    Errors.print(error.errCode, {
      param: error.param,
      description: error.description,
    });
    return false;
  }
}

function getGroups(regex, command) {
  return regex?.exec(command)?.groups;
}

function cleanUpGroups(groups) {
  const newGroups = {};
  for (const key of Object.keys(groups).filter(
    (key) => groups[key] != undefined
  )) {
    newGroups[key] = groups[key];
  }
  return newGroups;
}

//functions for testing.
export const execCommand_for_testing = {
  execCommand,
  getGroups,
  cleanUpGroups,
};
