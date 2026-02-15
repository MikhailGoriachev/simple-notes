import fastify from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from "fastify-type-provider-zod";

import { AppDataSource } from "./common/database/datasource";
import { setupContainer } from "./common/di/app.cradle.container";
import { applicationConfig } from "./common/config/config";
import { registerRoutes } from "./common/routes/routes";
import { globalErrorHandler } from "./common/middleware/error-handler";
import { setupSwagger } from "./common/swagger/swagger";

const server = fastify() //
  .withTypeProvider<ZodTypeProvider>();

server.setValidatorCompiler(validatorCompiler);
server.setSerializerCompiler(serializerCompiler);

server.setErrorHandler(globalErrorHandler);

async function start(): Promise<void> {
  try {
    await AppDataSource.initialize();

    setupContainer();

    await setupSwagger(server);

    await registerRoutes(server);

    const { port } = applicationConfig.application;

    await server.listen({ port });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

start();
