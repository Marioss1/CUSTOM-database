import findJson from "./findJson.js";
import { isDataEqual } from "./utils.js";

export default function transformGroups(groups) {
  const transformMap = Object.freeze({
    json: transformJsonString,
    key: transformKey,
    Clause: transformClauseValue,
  });

  const newGroups = {};
  for (const [k, v] of Object.entries(groups)) {
    if (k.includes("Clause")) {
      // anything that includes Clause means
      // that is the argument of the clause
      newGroups.clauseValue = transformClauseValue({ k, v });
    } else if (k.includes("columns") || k.includes("tables")) {
      newGroups[k] = transformKey({ v });
    } else if (k.includes("json")) {
      newGroups[k] = transformJsonString({ v });
    } else {
      newGroups[k] = v;
    }
  }
  return newGroups;
}

function transformClauseValue({ k, v }) {
  if (k.includes("json")) {
    let result = transformJsonString({ v });
    return result;
  } else return v;
}

function transformJsonString({ v }) {
  if (v.match(/{/g).length !== v.match(/}/g).length) {
    throw { errCode: -1, param: v };
  }

  const result = findJson(v);
  let unCheckedIndices = Array.from({ length: result.length }, (_, i) => i);
  const matches = [];
  // removes duplicate values
  for (let i = 0; unCheckedIndices.length !== 0; i = 0) {
    const target = result[unCheckedIndices[i]];
    matches.push(unCheckedIndices[i]);
    const duplicateIndices = [unCheckedIndices[i]];
    for (let j = i + 1; j < unCheckedIndices.length; j++) {
      if (isDataEqual(target, result[unCheckedIndices[j]])) {
        duplicateIndices.push(unCheckedIndices[j]);
      }
    }
    unCheckedIndices = unCheckedIndices.filter(
      (i) => !duplicateIndices.includes(i)
    );
  }
  return result.filter((_, i) => matches.includes(i));
}

function transformKey({ v }) {
  if (v === "*") return "*";
  const result = [];
  // removes duplicate values
  for (const element of new Set(
    v.split(/ *?, *?/g).map((v) => v.trim())
  ).values()) {
    result.push(element);
  }
  return result;
}

export const transformGroupsFunctionsForTesting = { transformJsonString };
