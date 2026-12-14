const JSON_REGEX = "\\{.+}";
const KEY_REGEX = "[a-zA-Z_][a-zA-Z0-9_]*";
const EVERYTHING_REGEX = "\\*";
const OR = "|";
const spaces = "\\s*";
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

export default function getRegex(command) {
  const INSERT_COMMAND_REGEX = new RegExp(
    "^" +
      setCaptureGroup("string_primaryCommand", "INSERT") +
      spaces +
      setCaptureGroup("json_json", MULTIPLE_ARGS_REGEX(JSON_REGEX, ",", true)) +
      spaces +
      setCaptureGroup("string_secondaryCommand", "INTO") +
      spaces +
      setCaptureGroup("key_tables", MULTIPLE_ARGS_REGEX(KEY_REGEX, ",", true)),
    "g"
  );

  const DELETE_COMMAND_REGEX = new RegExp(
    "^" +
      setCaptureGroup("string_primaryCommand", "DELETE") +
      spaces +
      setCaptureGroup(
        "key_columns",
        MULTIPLE_ARGS_REGEX(KEY_REGEX, ",", true) + OR + EVERYTHING_REGEX
      ) +
      spaces +
      setCaptureGroup("string_secondaryCommand", "FROM") +
      spaces +
      setCaptureGroup("key_tables", MULTIPLE_ARGS_REGEX(KEY_REGEX, ",", true)) +
      `${OPTIONAL(whereClause() + OR + spaces + hasClause(), true)}`,
    "g"
  );

  const SELECT_COMMAND_REGEX = new RegExp(
    "^" +
      setCaptureGroup("string_primaryCommand", "SELECT") +
      spaces +
      setCaptureGroup(
        "key_columns",
        `${MULTIPLE_ARGS_REGEX(KEY_REGEX, ",", true)}|${EVERYTHING_REGEX}`
      ) +
      spaces +
      setCaptureGroup("string_secondaryCommand", "FROM") +
      spaces +
      setCaptureGroup("key_tables", MULTIPLE_ARGS_REGEX(KEY_REGEX, ",", true)) +
      `${OPTIONAL(whereClause() + OR + spaces + hasClause(), true)}`,
    "g"
  );

  const UPDATE_COMMAND_REGEX = new RegExp(
    "^" +
      setCaptureGroup("string_primaryCommand", "UPDATE") +
      spaces +
      setCaptureGroup("json_json", JSON_REGEX) +
      spaces +
      setCaptureGroup("string_secondaryCommand", "IN") +
      spaces +
      setCaptureGroup("key_tables", KEY_REGEX) +
      `${OPTIONAL(whereClause() + OR + spaces + hasClause(), true)}`,
    "g"
  );
  const HAS_CLAUSE = hasClause();
  const WHERE_CLAUSE = whereClause();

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
    setCaptureGroup("string_clause", "WHERE") +
    spaces +
    setCaptureGroup(
      "json_clauseValue",
      MULTIPLE_ARGS_REGEX(JSON_REGEX, ",", false)
    );
  return where_clause_regex;
}

function hasClause() {
  const has_clause_regex =
    setCaptureGroup("string_clause", "HAS") +
    spaces +
    setCaptureGroup("string_clauseValue", KEY_REGEX) +
    OPTIONAL(
      `${setCaptureGroup("method_methods", `${MULTIPLE_ARGS_REGEX(functionRegex(), "", false)}`)}`,
      false
    );
  return has_clause_regex;
}

export function functionRegex() {
  return `.${KEY_REGEX}\\(${KEY_REGEX}\\s*,\\s*\\S.*\\)`;
}
