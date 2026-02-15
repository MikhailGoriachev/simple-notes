export abstract class BaseMapper<TEntity, TDatabaseEntity, TResponse> {
  public abstract toPersistence(params?: TEntity): TDatabaseEntity | undefined;

  public toPersistenceMany(params?: TEntity[]): TDatabaseEntity[] | undefined {
    return params
      ? (params
          .map((item) => this.toPersistence(item))
          .filter(Boolean) as TDatabaseEntity[])
      : undefined;
  }

  public abstract toEntity(params?: TDatabaseEntity): TEntity | undefined;

  public toEntityMany(
    params?: TDatabaseEntity[] | undefined,
  ): TEntity[] | undefined {
    return params
      ? (params.map((item) => this.toEntity(item)).filter(Boolean) as TEntity[])
      : undefined;
  }

  public abstract toResponse(params?: TEntity): TResponse | undefined;

  public toResponseMany(params?: TEntity[]): TResponse[] | undefined {
    return params
      ? (params
          .map((item) => this.toResponse(item))
          .filter(Boolean) as TResponse[])
      : undefined;
  }
}
