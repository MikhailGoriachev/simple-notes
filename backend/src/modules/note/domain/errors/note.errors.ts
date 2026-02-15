import { BaseException } from "../../../../common/errors/base.error";

export class NoteNotFoundException extends BaseException {
  constructor() {
    super({
      statusCode: 404,
      code: NoteNotFoundException.name,
      message: "Note not found",
    });
  }
}
