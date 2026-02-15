export type TokenPayload = {
  sub: string;
  email: string;
};

export type TokenResult = {
  accessToken: string;
  refreshToken: string;
};

export interface IJwtService {
  generateTokens(payload: TokenPayload): TokenResult;
  verifyToken(token: string): TokenPayload | null;
}
