const JSON_REGEX = "\\{.+}";
const KEY_REGEX = "[a-zA-Z0-9_]+";
const EVERYTHING_REGEX = "\\*";
const OR = "|";
const MULTIPLE_ARGS_REGEX = (regex, seperator, includeSpace) => {
  if (includeSpace == null) {
    throw {
      errCode: -9997,
      param: "OPTIONAL",
      description: "includeSpace is necessary",
    };
  }
  const spaces = includeSpace ? " *" : "";

  return `${regex}(${spaces}${seperator}${spaces}${regex})?`;
};
const OPTIONAL = (regex, includeSpace) => {
  if (includeSpace == null) {
    throw {
      errCode: -9997,
      param: "OPTIONAL",
      description: "includeSpace is necessary",
    };
  }
  const space = includeSpace ? " +" : "";
  return `(${space}${regex})?`;
};

const INSERT_COMMAND_REGEX = new RegExp(
  "^" +
    setCaptureGroup("primaryCommand", "INSERT") +
    " +" +
    setCaptureGroup("json", MULTIPLE_ARGS_REGEX(JSON_REGEX, ",", true)) +
    " +" +
    setCaptureGroup("secondaryCommand", "INTO") +
    " +" +
    setCaptureGroup("tables", MULTIPLE_ARGS_REGEX(KEY_REGEX, ",", true)),
  "g"
);

const DELETE_COMMAND_REGEX = new RegExp(
  "^" +
    setCaptureGroup("primaryCommand", "DELETE") +
    " +" +
    setCaptureGroup(
      "columns",
      MULTIPLE_ARGS_REGEX(KEY_REGEX, ",", true) + OR + EVERYTHING_REGEX
    ) +
    " +" +
    setCaptureGroup("secondaryCommand", "FROM") +
    " +" +
    setCaptureGroup("tables", MULTIPLE_ARGS_REGEX(KEY_REGEX, ",", true)) +
    `${OPTIONAL(whereClause() + OR + " +" + hasClause(), true)}`,
  "g"
);

const SELECT_COMMAND_REGEX = new RegExp(
  "^" +
    setCaptureGroup("primaryCommand", "SELECT") +
    " +" +
    setCaptureGroup(
      "columns",
      `${MULTIPLE_ARGS_REGEX(KEY_REGEX, ",", true)}|${EVERYTHING_REGEX}`
    ) +
    " +" +
    setCaptureGroup("secondaryCommand", "FROM") +
    " +" +
    setCaptureGroup("tables", MULTIPLE_ARGS_REGEX(KEY_REGEX, ",", true)) +
    `${OPTIONAL(whereClause() + OR + " +" + hasClause(), true)}`,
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
    `${OPTIONAL(whereClause() + OR + " +" + hasClause(), true)}`,
  "g"
);
const HAS_CLAUSE = hasClause();
const WHERE_CLAUSE = whereClause();

export default function getRegex(command) {
  const regex = Object.freeze({
    INSERT: INSERT_COMMAND_REGEX,
    DELETE: DELETE_COMMAND_REGEX,
    UPDATE: UPDATE_COMMAND_REGEX,
    SELECT: SELECT_COMMAND_REGEX,
    HASCLAUSE: HAS_CLAUSE,
    WHERECLAUSE: WHERE_CLAUSE,
  });

  return regex[/^[A-Z]+ /g.exec(command)?.[0].trim()];
}

function setCaptureGroup(groupName, pattern) {
  return `(?<${groupName}>${pattern})`;
}

function whereClause() {
  const where_clause_regex =
    setCaptureGroup("clause", "WHERE") +
    " +" +
    setCaptureGroup("jsonClause", MULTIPLE_ARGS_REGEX(JSON_REGEX, ",", false));
  return where_clause_regex;
}

function hasClause() {
  const has_clause_regex =
    setCaptureGroup("clause", "HAS") +
    " +" +
    setCaptureGroup("typeOfClause", "[a-z]+") +
    OPTIONAL(
      `${setCaptureGroup("methodsClause", `\\.${functionRegex()}`)}`,
      false
    );

  return has_clause_regex;
}

function functionRegex() {
  return `${MULTIPLE_ARGS_REGEX(`${KEY_REGEX}\\(.+\\)`, ".", false)}`;
}
