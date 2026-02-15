export abstract class BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date | null;

  constructor(params: BaseEntity) {
    this.id = params.id;
    this.createdAt = params.createdAt;
    this.updatedAt = params.updatedAt;
  }
}
