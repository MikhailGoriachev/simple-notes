import { IUserResponse } from "@/modules/user/domain/interfaces/user.interface";

export const authUserMock: IUserResponse = {
  id: "user-1",
  name: "John Doe",
  email: "john@example.com",
  createdAt: new Date(),
};

export const accessTokenMock = "access_token_mock";
export const refreshTokenMock = "refresh_token_mock";

export const authUserInfoResponseMock = {
  user: authUserMock,
  accessToken: accessTokenMock,
  refreshToken: refreshTokenMock,
};
