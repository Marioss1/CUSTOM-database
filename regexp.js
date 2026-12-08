const JSON_REGEX = "\\{.+}";
const KEY_REGEX = "[a-zA-Z0-9_]*";
const EVERYTHING_REGEX = "\\*";
const MULTIPLE_ARGS_REGEX = (regex, seperator) => {
  return `${regex}( *${seperator} *${regex})?`;
};
const INSERT_COMMAND_REGEX = new RegExp(
  "^" +
    setCaptureGroup("primaryCommand", "INSERT") +
    " +" +
    setCaptureGroup("json", MULTIPLE_ARGS_REGEX(JSON_REGEX, ",")) +
    " +" +
    setCaptureGroup("secondaryCommand", "INTO") +
    " +" +
    setCaptureGroup("tables", MULTIPLE_ARGS_REGEX(KEY_REGEX, ",")),
  "g"
);

const DELETE_COMMAND_REGEX = new RegExp(
  "^" +
    setCaptureGroup("primaryCommand", "DELETE") +
    " +" +
    setCaptureGroup(
      "columns",
      `${MULTIPLE_ARGS_REGEX(KEY_REGEX, ",")}|${EVERYTHING_REGEX}`
    ) +
    " +" +
    setCaptureGroup("secondaryCommand", "FROM") +
    " +" +
    setCaptureGroup("tables", MULTIPLE_ARGS_REGEX(KEY_REGEX, ",")) +
    `( +${setCaptureGroup("clause", `WHERE|HAS`)} +(${whereClause()}|${hasClause()}))?`,
  "g"
);

const SELECT_COMMAND_REGEX = new RegExp(
  "^" +
    setCaptureGroup("primaryCommand", "SELECT") +
    " +" +
    setCaptureGroup(
      "columns",
      `${MULTIPLE_ARGS_REGEX(KEY_REGEX, ",")}|${EVERYTHING_REGEX}`
    ) +
    " +" +
    setCaptureGroup("secondaryCommand", "FROM") +
    " +" +
    setCaptureGroup("tables", MULTIPLE_ARGS_REGEX(KEY_REGEX, ",")) +
    `( +${setCaptureGroup("clause", `WHERE|HAS`)} +(${whereClause()}|${hasClause()}))?`,
  "g"
);

const UPDATE_COMMAND_REGEX = new RegExp(
  "^" +
    setCaptureGroup("primaryCommand", "UPDATE") +
    " +" +
    setCaptureGroup("json", JSON_REGEX) +
    " +" +
    setCaptureGroup("secondaryCommand", "IN") +
    " +" +
    setCaptureGroup("tables", KEY_REGEX) +
    `( +${setCaptureGroup("clause", `WHERE`)} +(${whereClause()}))?`,
  "g"
);

const regex = Object.freeze({
  INSERT: INSERT_COMMAND_REGEX,
  DELETE: DELETE_COMMAND_REGEX,
  UPDATE: UPDATE_COMMAND_REGEX,
  SELECT: SELECT_COMMAND_REGEX,
});

export default function getRegex(command) {
  return regex[/^[A-Z]+ /g.exec(command)?.[0].trim()];
}

function setCaptureGroup(groupName, pattern) {
  return `(?<${groupName}>${pattern})`;
}

function whereClause() {
  return `${setCaptureGroup("jsonClause", MULTIPLE_ARGS_REGEX(JSON_REGEX, ","))}`;
}

function hasClause() {
  return `${setCaptureGroup("typeOfClause", "[a-z]+")}`;
}
