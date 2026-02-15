import { FastifyInstance } from "fastify";

import { container } from "../../../../common/di/app.cradle.container";
import { authGuard } from "../../infrastructure/guards/auth.guard";
import { AuthLoginRequestSchema } from "../schemas/auth.login.schema";
import { AuthUserDataResponseSchema } from "../schemas/auth.schema";
import { AuthRegistryRequestSchema } from "../schemas/auth.registry.schema";
import { AuthRefreshTokenRequestSchema } from "../schemas/auth.refresh-token.schema";
import { AuthProfileResponseSchema } from "../schemas/auth.profile.schema";
import { AuthUpdatePasswordRequestSchema } from "../schemas/auth.update-password.schema";
import { UserResponseSchema } from "../../../user/presentation/schemas/user.schema";

export async function authRoutes(fastify: FastifyInstance) {
  const {
    authLoginController, //
    authRegistryController,
    authRefreshTokenController,
    authProfileController,
    authUpdatePasswordController,
    authLogoutController,
  } = container.cradle;

  fastify.post(
    "/login",
    {
      schema: {
        body: AuthLoginRequestSchema,
        response: {
          200: AuthUserDataResponseSchema,
        },
      },
    },
    authLoginController.login.bind(authLoginController),
  );

  fastify.post(
    "/registry",
    {
      schema: {
        body: AuthRegistryRequestSchema,
        response: {
          201: AuthUserDataResponseSchema,
        },
      },
    },
    authRegistryController.registry.bind(authRegistryController),
  );

  fastify.post(
    "/refresh-token",
    {
      schema: {
        body: AuthRefreshTokenRequestSchema,
        response: {
          200: AuthUserDataResponseSchema,
        },
      },
    },
    authRefreshTokenController.refresh.bind(authRefreshTokenController),
  );

  fastify.get(
    "/profile",
    {
      preHandler: [authGuard],
      schema: {
        response: {
          200: AuthProfileResponseSchema,
        },
      },
    },
    authProfileController.profile.bind(authProfileController),
  );

  fastify.patch(
    "/update-password",
    {
      preHandler: [authGuard],
      schema: {
        body: AuthUpdatePasswordRequestSchema,
        response: {
          200: UserResponseSchema,
        },
      },
    },
    authUpdatePasswordController.updatePassword.bind(
      authUpdatePasswordController,
    ),
  );

  fastify.get(
    "/logout",
    {
      preHandler: [authGuard],
    },
    authLogoutController.updatePassword.bind(authLogoutController),
  );
}
