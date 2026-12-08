export default class Errors {
  #ErrorsMap = new Map([
    [-1, this.invalidJsonObj],
    [-2, this.invalidIdentifier],
// deprecated [-3, this.invalidSubCommand],
    [-4, this.invalidCommand],
    [-5, this.InvalidClause],
    [-4058, this.tableDoesNotExist],
    [9998, this.invalidGroupName],
    [-9999, this.undefinedErrorsCode],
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
}
