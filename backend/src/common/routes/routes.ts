import { FastifyInstance } from "fastify";

import { authRoutes } from "../../modules/auth/presentation/routes/auth.routes";
import { noteRoutes } from "../../modules/note/presentation/routes/note.routes";

export async function registerRoutes(server: FastifyInstance): Promise<void> {
  await server.register(
    async (api) => {
      await api.register(authRoutes, { prefix: "/v1/auth" });
      await api.register(noteRoutes, { prefix: "/v1/note" });
    },
    { prefix: "/api/" }
  );
}
