import jwt from "jsonwebtoken";

import { applicationConfig } from "../../../../common/config/config";
import {
  IJwtService,
  TokenPayload,
  TokenResult,
} from "../../domain/interfaces/auth.jwt.service.interfaces";
export class JwtService implements IJwtService {
  private readonly secret = applicationConfig.auth.jwtSecret;

  generateTokens(payload: TokenPayload): TokenResult {
    const accessToken = jwt.sign({ ...payload }, this.secret!, {
      expiresIn: applicationConfig.auth.jwtAccessExpired as any,
    });

    const refreshToken = jwt.sign({ ...payload }, this.secret!, {
      expiresIn: applicationConfig.auth.jwtRefreshExpired as any,
    });

    return { accessToken, refreshToken };
  }

  verifyToken(token: string): TokenPayload | null {
    try {
      return jwt.verify(token, this.secret!) as TokenPayload;
    } catch {
      return null;
    }
  }
}
