export default function transformArg(string) {
  // transforms columns & tables
  if (string === "*") return "*";
  const result = [];
  // removes duplicate values
  for (const element of new Set(
    string.split(/ *?, *?/g).map((v) => v.trim())
  ).values()) {
    result.push(element);
  }
  return result;
}
