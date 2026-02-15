import { BaseEntity } from "@/common/domain/base.entity";
import { UserEntity } from "@/modules/user/domain/entities/user.entity";

export class NoteEntity extends BaseEntity {
  public title!: string;
  public content!: string;
  public authorId!: string;
  public author?: UserEntity;

  constructor(params: {
    id: string;
    title: string;
    content: string;
    authorId: string;
    author?: UserEntity;
    createdAt: Date;
    updatedAt: Date | null;
  }) {
    super(params);

    Object.assign(this, params);
  }
}
