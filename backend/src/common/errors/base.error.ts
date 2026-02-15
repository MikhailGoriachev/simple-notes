export class BaseException extends Error {
  constructor(
    public readonly params: {
      statusCode: number;
      code: string;
      message: string;
    }
  ) {
    super(params.message);
  }
}
