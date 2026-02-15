import { RouteGenericInterface } from "fastify";

import { ApiReply, ApiRequest } from "../../../../common/types/fastify.api";
import { AuthProfileResponseDto } from "../schemas/auth.profile.schema";

export interface AuthProfileRoute extends RouteGenericInterface {
  Body: void;
  Reply: AuthProfileResponseDto;
}

export class AuthProfileController {
  public async profile(
    request: ApiRequest<AuthProfileRoute>,
    reply: ApiReply<AuthProfileRoute>
  ) {
    return reply.status(200).send(request.user!);
  }
}
