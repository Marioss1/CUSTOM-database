import { isDataEqual, isDataSubset, checkClause } from "../utils/utils.js";
const clauseMap = Object.freeze({ WHERE: where, HAS: has });

export default function clauseCommand(clauseCommand, params) {
  const clause = clauseMap[clauseCommand];
  const results = clause(params);
  return results;
}

function where(params) {
  for (const obj of params.clauseValue) {
    if (
      isDataSubset(obj, params.currentRow) ||
      isDataEqual(params.currentRow, obj)
    ) {
      return params?.columnsFound || true;
    }
  }
  return params?.columnsFound ? [] : false;
}

function has(params) {
  checkClause({ clauseValue: params.clauseValue, clause: "HAS" });
  const keysFound = [];
  for (const k of Object.keys(params.currentRow)) {
    if (
      k !== "_id" &&
      ((params.clauseValue === "array" &&
        Array.isArray(params.currentRow[k])) ||
        (!Array.isArray(params.currentRow[k]) &&
          typeof params.currentRow[k] === params.clauseValue))
    ) {
      if (params?.columnsFound.includes(k)) keysFound.push(k);
    }
  }
  return params?.columnsFound ? keysFound : false;
}
