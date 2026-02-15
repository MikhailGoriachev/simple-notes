import {
  ContextConfigDefault,
  FastifyReply,
  FastifyRequest,
  FastifySchema,
  RawReplyDefaultExpression,
  RawRequestDefaultExpression,
  RawServerDefault,
  RouteGenericInterface,
} from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";

export type ApiRequest<
  T extends RouteGenericInterface = RouteGenericInterface,
> = FastifyRequest<T, RawServerDefault, any, FastifySchema, ZodTypeProvider>;

export type ApiReply<T extends RouteGenericInterface = RouteGenericInterface> =
  FastifyReply<
    T,
    RawServerDefault,
    RawRequestDefaultExpression<RawServerDefault>,
    RawReplyDefaultExpression<RawServerDefault>,
    ContextConfigDefault,
    FastifySchema,
    ZodTypeProvider
  >;
