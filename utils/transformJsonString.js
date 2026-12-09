import findJson from "./findJson.js";
import { isDataEqual } from "./utils.js";

export default function transformJsonString(string) {
  if (string.match(/{/g).length !== string.match(/}/g).length) {
    throw { errCode: -1, param: string };
  }

  const result = findJson(string);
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
