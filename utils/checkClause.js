export default function checkClause(params) {
  const clauseMap = { HAS: checkHasClause };
  const fn = clauseMap[params.clause];
  fn(params);
}

function checkHasClause({clauseValue}) {
  const args = ["number", "string", "object", "array"];
  if (!args.includes(clauseValue)) {
    throw {
      errCode: -5,
      param: clauseValue,
      description: "string|object|array|number",
    };
  }
  return true;
}
