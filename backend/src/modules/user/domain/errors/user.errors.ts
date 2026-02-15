import { BaseException } from "../../../../common/errors/base.error";

export class UserNotFoundException extends BaseException {
  constructor() {
    super({
      statusCode: 404,
      code: UserNotFoundException.name,
      message: "User not found",
    });
  }
}

export class UserAlreadyExistsException extends BaseException {
  constructor() {
    super({
      statusCode: 409,
      code: UserAlreadyExistsException.name,
      message: "User already exists",
    });
  }
}
