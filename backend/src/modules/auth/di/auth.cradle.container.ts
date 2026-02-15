import { asClass } from "awilix";

import { JwtService } from "../infrastructure/services/auth.jwt.service";
import { AuthLoginUseCase } from "../application/auth.login.use-case";
import { AuthRegistryUseCase } from "../application/auth.registry.use-case";
import { AuthRefreshTokenUseCase } from "../application/auth.refresh-token.use-case";
import { AuthLoginController } from "../presentation/controllers/auth.login.controller";
import { AuthRegistryController } from "../presentation/controllers/auth.registry.controller";
import { AuthRefreshTokenController } from "../presentation/controllers/auth.refresh-token.controller";
import { AuthProfileController } from "../presentation/controllers/auth.profile.controller";
import { AuthUpdatePasswordUseCase } from "../application/auth.update-password.use-case";
import { AuthLogoutUseCase } from "../application/auth.logout.use-case";
import { AuthUpdatePasswordController } from "../presentation/controllers/auth.update-password.controller";
import { AuthLogoutController } from "../presentation/controllers/auth.logout.controller";

export const authModuleContainer = {
  jwtService: asClass(JwtService).singleton(),

  authLoginUseCase: asClass(AuthLoginUseCase).singleton(),
  authRegistryUseCase: asClass(AuthRegistryUseCase).singleton(),
  authRefreshTokenUseCase: asClass(AuthRefreshTokenUseCase).singleton(),
  authUpdatePasswordUseCase: asClass(AuthUpdatePasswordUseCase).singleton(),
  authLogoutUseCase: asClass(AuthLogoutUseCase).singleton(),

  authLoginController: asClass(AuthLoginController).singleton(),
  authRegistryController: asClass(AuthRegistryController).singleton(),
  authRefreshTokenController: asClass(AuthRefreshTokenController).singleton(),
  authProfileController: asClass(AuthProfileController).singleton(),
  authUpdatePasswordController: asClass(
    AuthUpdatePasswordController,
  ).singleton(),
  authLogoutController: asClass(AuthLogoutController).singleton(),
};
