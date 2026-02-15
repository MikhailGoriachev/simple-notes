import { NoteEntity } from "../../../note/domain/entities/note.entity";

import { BaseEntity } from "@/common/domain/base.entity";

export class UserEntity extends BaseEntity {
  public name!: string;
  public email!: string;
  public hashedPassword!: string;
  public notes?: NoteEntity[];
  public refreshToken?: string | null;

  constructor(params: {
    id: string;
    name: string;
    email: string;
    hashedPassword: string;
    notes?: NoteEntity[];
    refreshToken?: string | null;
    createdAt: Date;
    updatedAt?: Date;
  }) {
    super(params);

    Object.assign(this, params);
  }
}
