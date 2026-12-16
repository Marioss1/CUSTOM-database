import * as constants from "../constants.js";

export default function findMethods(string) {
  const methodsRegex = new RegExp(
    `.[a-zA-Z_][a-zA-Z0-9_]*\\([a-zA-Z_][a-zA-Z0-9_]*\\s*,\\s*\\S.*\\)`,
    "g"
  );
  if (methodsRegex.exec(string)?.[0] !== string) {
    throw { errCode: constants.INVALID_METHOD_SYNTAX, param: string };
  }
  const matches = [];
  let match = [];
  let stack = 0;
  [...string].forEach((char) => {
    match.push(char);
    if (char === "(") {
      stack++;
    }
    if (char === ")") {
      stack--;
      if (stack === 0) {
        matches.push(match.join(""));
        match = [];
      }
    }
  });
  return matches;
}
