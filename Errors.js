import * as errCode from "./constants.js";

export default class Errors {
  #ErrorsMap = new Map([
    [errCode.INVALID_JSON_ERROR_CODE, this.invalidJsonObj],
    [errCode.INVALID_IDENTIFIER_ERROR_CODE, this.invalidIdentifier],
    // deprecated [-3, this.invalidSubCommand],
    [errCode.INVALID_COMMAND_ERROR_CODE, this.invalidCommand],
    [errCode.INVALID_CLAUSE_ERROR_CODE, this.InvalidClause],
    [errCode.INVALID_TABLE_DOES_NOT_EXISTS_ERROR_CODE, this.tableDoesNotExist],
    [errCode.INVALID_GROUP_NAME_ERROR_CODE, this.invalidGroupName],
    [errCode.UNDEFINED_ERROR_CODE, this.undefinedErrorsCode],
    [errCode.INVALID_METHOD_SYNTAX, this.invalidMethodSyntax],
  ]);

  constructor(errCode) {
    this.fn = this.#ErrorsMap.get(errCode);
    if (!this.fn) {
      throw this.#ErrorsMap.get(-9999);
    }
    return this.fn;
  }

  static print(errCode, { param, description }) {
    const error = new Errors(errCode);
    error(param, description);
    return param;
  }

  tableDoesNotExist(table) {
    console.error(`TableDoesNotExist: '${table}'`);
    return table;
  }

  invalidJsonObj(obj, description) {
    console.error(`InvalidJsonObj: ${obj} ${description ?? ""}`);
    return obj;
  }

  invalidIdentifier(identifier, description) {
    console.error(`invalidIdentifier: '${identifier}' ${description ?? ""}`);
    return tableName;
  }

  invalidSubCommand(subCommand, description) {
    console.error(`InvalidSubCommand: '${subCommand}' ${description ?? ""}`);
    return subCommand;
  }

  undefinedErrorsCode(errCode) {
    console.error(`undefinedErrorsCode: '${errCode}`);
    return errCode;
  }

  invalidCommand(command, description) {
    console.error(`InvalidCommand: '${command}' ${description ?? ""}`);
    return command;
  }

  invalidGroupName(groupName) {
    console.error(`invalidGroupName: ${groupName}`);
    return groupName;
  }
  InvalidClause(arg, description) {
    console.error(`InvalidClauseCommand: '${arg}' ${description ?? ""}`);
  }
  invalidMethodSyntax(arg, description) {
    console.error(`invalidMethodSyntax: '${arg}' ${description ?? ""}`);
  }
}
