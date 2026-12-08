export default function findJson(str) {
  const result = [];
  let stack = 0;
  let firstOccurence = undefined;
  [...str].forEach((char, i) => {
    if (char === "{") {
      stack++;
      if (firstOccurence == undefined) firstOccurence = i;
    }
    if (char === "}") {
      stack--;
      if (stack === 0) {
        try {
          const match = JSON.parse(str.slice(firstOccurence, i + 1));
          if (Object.keys(match).length === 0)
            throw { errCode: -1, param: match, description: "EmptyObject" };
          result.push(match);
          firstOccurence = undefined;
        } catch (error) {
          throw { errCode: -1, param: str.slice(firstOccurence, i + 1) };
        }
      }
    }
  });
  return result;
}
