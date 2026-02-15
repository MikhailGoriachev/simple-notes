import { Column, Entity, OneToMany } from "typeorm";

import { NoteDatabaseEntity } from "../../../note/infrastructure/persistence/note.database.entity";
import { BaseDatabaseEntity } from "../../../../common/database/base.database.entity";

@Entity("users")
export class UserDatabaseEntity extends BaseDatabaseEntity {
  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "varchar", unique: true })
  email!: string;

  @Column({ type: "varchar" })
  hashedPassword!: string;

  @Column({ type: "text", nullable: true })
  refreshToken?: string | null;

  @OneToMany(() => NoteDatabaseEntity, (note) => note.author)
  notes?: NoteDatabaseEntity[];

  constructor(params?: Partial<UserDatabaseEntity>) {
    super();

    if (params) {
      Object.assign(this, params);
    }
  }
}
