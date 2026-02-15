import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";

import { UserDatabaseEntity } from "../../../user/infrastructure/persistence/user.database.entity";
import { BaseDatabaseEntity } from "../../../../common/database/base.database.entity";

@Entity("notes")
export class NoteDatabaseEntity extends BaseDatabaseEntity {
  @Column({ type: "varchar" })
  title!: string;

  @Column({ type: "text" })
  content!: string;

  @Column({ type: "uuid" })
  authorId!: string;

  @ManyToOne(() => UserDatabaseEntity, (user) => user.notes, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "authorId" })
  author?: UserDatabaseEntity;

  constructor(params?: Partial<NoteDatabaseEntity>) {
    super();

    if (params) {
      Object.assign(this, params);
    }
  }
}
