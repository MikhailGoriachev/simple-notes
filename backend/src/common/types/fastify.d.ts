import { IUserResponse } from "../../modules/user/domain/interfaces/user.interface";

declare module "fastify" {
  interface FastifyRequest {
    user?: IUserResponse;
  }
}
