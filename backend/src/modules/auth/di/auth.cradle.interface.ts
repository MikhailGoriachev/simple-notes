import { AuthLoginUseCase } from "../application/auth.login.use-case";
import { AuthLogoutUseCase } from "../application/auth.logout.use-case";
import { AuthRefreshTokenUseCase } from "../application/auth.refresh-token.use-case";
import { AuthRegistryUseCase } from "../application/auth.registry.use-case";
import { AuthUpdatePasswordUseCase } from "../application/auth.update-password.use-case";
import { IJwtService } from "../domain/interfaces/auth.jwt.service.interfaces";
import { AuthLoginController } from "../presentation/controllers/auth.login.controller";
import { AuthLogoutController } from "../presentation/controllers/auth.logout.controller";
import { AuthProfileController } from "../presentation/controllers/auth.profile.controller";
import { AuthRefreshTokenController } from "../presentation/controllers/auth.refresh-token.controller";
import { AuthRegistryController } from "../presentation/controllers/auth.registry.controller";
import { AuthUpdatePasswordController } from "../presentation/controllers/auth.update-password.controller";

export interface IAuthCradle {
  jwtService: IJwtService;

  authLoginUseCase: AuthLoginUseCase;
  authRegistryUseCase: AuthRegistryUseCase;
  authRefreshTokenUseCase: AuthRefreshTokenUseCase;
  authUpdatePasswordUseCase: AuthUpdatePasswordUseCase;
  authLogoutUseCase: AuthLogoutUseCase;

  authLoginController: AuthLoginController;
  authRegistryController: AuthRegistryController;
  authRefreshTokenController: AuthRefreshTokenController;
  authProfileController: AuthProfileController;
  authUpdatePasswordController: AuthUpdatePasswordController;
  authLogoutController: AuthLogoutController;
}
