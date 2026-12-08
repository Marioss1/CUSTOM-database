import insertCommand from "./commands/insertCommand.js";
import deleteCommand from "./commands/deleteCommand.js";
import updateCommand from "./commands/updateCommand.js";
import selectCommand from "./commands/selectCommand.js";
import getRegex from "./regexp.js";
import Errors from "./Errors.js";
import { transformJsonString, transformArg } from "./utils/utils.js";

const command_functions = Object.freeze({
  INSERT: insertCommand,
  DELETE: deleteCommand,
  UPDATE: updateCommand,
  SELECT: selectCommand,
});

export default function execCommand(command) {
  const regex = new RegExp(getRegex(command));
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

function transformGroups(groups) {
  const newGroups = {};
  for (const [k, v] of Object.entries(groups)) {
    if (k.includes("Clause")) {
      // anything that includes Clause means
      // that is the argument of the clause
      newGroups.clauseValue = transformClauseValue(k, v);
    } else if (k.includes("columns") || k.includes("tables")) {
      newGroups[k] = transformArg(v);
    } else if (k.includes("json")) {
      newGroups[k] = transformJsonString(v);
    } else {
      newGroups[k] = v;
    }
  }
  return newGroups;
}

function transformClauseValue(key, value) {
  if (key.includes("json")) {
    let result = transformJsonString(value);
    return result;
  } else return value;
}

function concatJsonKeys(jsonArr) {
  // tranforms keys into a unique obj. if there are
  // duplicate keys in the array with different values then
  // example: {a: 1},{a : 2} -> {a: [1,2]}
  const result = {};
  for (const json of jsonArr) {
    for (const key in json) {
      if (!Object.hasOwn(result, key)) {
        result[key] = [json[key]];
      } else {
        result[key].push(json[key]);
      }
    }
  }
  return result;
}

//functions for testing.
export const execCommand_for_testing = {
  execCommand,
  getGroups,
  transformGroups,
  concatJsonKeys,
};
