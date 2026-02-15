import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import { FastifyInstance } from "fastify";
import { jsonSchemaTransform } from "fastify-type-provider-zod";

export const setupSwagger = async (server: FastifyInstance) => {
  await server.register(fastifySwagger, {
    openapi: {
      info: {
        title: "Notes API",
        version: "1.0.0",
      },
    },
    transform: jsonSchemaTransform,
  });

  await server.register(fastifySwaggerUi, {
    routePrefix: "/docs",
  });
};
