export class Command {

  execute() {
    throw new Error("execute() required");
  }

  undo() {
    throw new Error("undo() required");
  }
}