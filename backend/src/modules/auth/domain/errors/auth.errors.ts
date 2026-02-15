import { BaseException } from "../../../../common/errors/base.error";

export class AuthUnauthorizedException extends BaseException {
  constructor() {
    super({
      statusCode: 401,
      code: AuthUnauthorizedException.name,
      message: "Unauthorized user",
    });
  }
}

export class AuthTokenExpiredException extends BaseException {
  constructor() {
    super({
      statusCode: 401,
      code: AuthTokenExpiredException.name,
      message: "Token expired or reused",
    });
  }
}

export class AuthTokenInvalidException extends BaseException {
  constructor() {
    super({
      statusCode: 401,
      code: AuthTokenInvalidException.name,
      message: "Missing or invalid token",
    });
  }
}

export class AuthInvalidLoginOrPasswordException extends BaseException {
  constructor() {
    super({
      statusCode: 401,
      code: AuthInvalidLoginOrPasswordException.name,
      message: "Invalid email or password",
    });
  }
}
