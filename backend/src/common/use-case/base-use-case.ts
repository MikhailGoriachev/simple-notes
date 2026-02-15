export abstract class BaseUseCase<TRequest, TResponse> {
  public abstract execute(params: TRequest): Promise<TResponse>;
}
