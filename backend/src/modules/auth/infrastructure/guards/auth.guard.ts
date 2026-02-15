import { FastifyRequest } from "fastify";

import { container } from "../../../../common/di/app.cradle.container";
import {
  AuthTokenExpiredException,
  AuthTokenInvalidException,
  AuthUnauthorizedException,
} from "../../domain/errors/auth.errors";

export const authGuard = async (request: FastifyRequest) => {
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer")) {
      throw new AuthTokenInvalidException();
    }

    const token = authHeader.split(" ")[1];

    const jwtService = container.resolve("jwtService");

    const payload = jwtService.verifyToken(token);

    if (!payload) {
      throw new AuthTokenExpiredException();
    }

    const userFindOneUseCase = container.resolve("userFindOneUseCase");

    request.user = await userFindOneUseCase.execute({ userId: payload.sub });
  } catch (_) {
    throw new AuthUnauthorizedException();
  }
};
