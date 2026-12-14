import findJson from "./findJson.js";
import { isDataEqual } from "./utils.js";

export default function transformGroups(groups) {
  const transformMap = Object.freeze({
    json: transformJsonString,
    key: transformKey,
    string: ({ v }) => v,
    method: transformMethods,
  });

  const newGroups = {};
  for (const [k, v] of Object.entries(groups)) {
    const [howToTransform, howToBeReffered, cleanSpaces] = k.split("_");
    const results = transformMap?.[howToTransform]({ k, v });
    if (!results) {
      throw { errCode: -9998, param: howToTransform + " " + howToBeReffered };
    }
    newGroups[howToBeReffered] = results;
  }
  return newGroups;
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

function transformMethods({ v }) {
  const regex = new RegExp(
    `.[a-zA-Z_][a-zA-Z0-9_]*\\([a-zA-Z_][a-zA-Z0-9_]*\\s*,\\s*\\S.*?\\)`,
    "g"
  );
  const matches = setGroups(v.match(regex));

  return matches;

  function setGroups(matches) {
    const regex = new RegExp(
      `.(?<method>[a-zA-Z_][a-zA-Z0-9_]*)\\((?<key>[a-zA-Z_][a-zA-Z0-9_]*)\\s*,\\s*(?<value>\\S.*)\\)`
    );
    const newMatches = [];
    for (const match of matches) {
      const groups = regex.exec(match).groups;
      newMatches.push({
        method: groups.method,
        key: groups.key,
        values: JSON.parse(groups.value),
      });
    }
    return newMatches;
  }
}

export const transformGroupsFunctionsForTesting = { transformJsonString };
