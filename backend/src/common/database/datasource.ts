import { DataSource } from "typeorm";

import { userEntities } from "../../modules/user/infrastructure/persistence/user.database.entities";
import { noteEntities } from "../../modules/note/infrastructure/persistence/note.database.entities";
import { applicationConfig } from "../config/config";

export const AppDataSource = new DataSource({
  ...applicationConfig.database,

  type: "postgres",
  logging: ["query", "error"],
  synchronize: false,
  migrations: ["src/common/database/migrations/*.ts"],

  entities: [
    ...noteEntities, //
    ...userEntities,
  ],
});
