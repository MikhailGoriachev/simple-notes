import { FastifyError, FastifyReply, FastifyRequest } from "fastify";

import { BaseException } from "../errors/base.error";
import { applicationConfig } from "../config/config";

export const globalErrorHandler = (
  error: FastifyError,
  request: FastifyRequest,
  reply: FastifyReply
) => {
  request.log.error(error);

  if (error instanceof BaseException) {
    return reply.status(error.params.statusCode).send({
      statusCode: error.params.statusCode,
      code: error.params.code,
      message: error.params.message,
    });
  }

  if (error.validation) {
    return reply.status(400).send({
      statusCode: 400,
      code: "BadRequest",
      message: "Validation failed",
      details: error.validation,
    });
  }

  return reply.status(500).send({
    statusCode: 500,
    code: "InternalServerError",
    message:
      applicationConfig.environment === "production"
        ? "As unexpected error occurred"
        : error.message,
  });
};
