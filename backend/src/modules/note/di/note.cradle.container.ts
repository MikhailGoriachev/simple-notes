import { asClass, asValue } from "awilix";

import { NoteDatabaseEntity } from "../infrastructure/persistence/note.database.entity";
import { NoteMapper } from "../infrastructure/mappers/note.mapper";
import { AppDataSource } from "../../../common/database/datasource";
import { NoteCreateUseCase } from "../application/use-cases/note.create.use-case";
import { NoteFindOneUseCase } from "../application/use-cases/note.find-one.use-case";
import { NoteFindManyUseCase } from "../application/use-cases/note.find-many.use-case";
import { NoteUpdateUseCase } from "../application/use-cases/note.update.use-case";
import { NoteDeleteUseCase } from "../application/use-cases/note.delete.use-case";
import { NoteRepository } from "../infrastructure/repositories/note.repository";
import { NoteFindManyController } from "../presentation/controllers/note.find-many.controller";
import { NoteFindOneController } from "../presentation/controllers/note.find-one.controller";
import { NoteCreateController } from "../presentation/controllers/note.create.controller";
import { NoteDeleteController } from "../presentation/controllers/note.delete.controller";
import { NoteUpdateController } from "../presentation/controllers/note.update.controller";

export const noteModuleContainer = {
  noteDatabaseRepository: asValue(
    AppDataSource.getRepository(NoteDatabaseEntity)
  ),

  noteMapper: asClass(NoteMapper).singleton(),
  noteRepository: asClass(NoteRepository).singleton(),

  noteFindManyUseCase: asClass(NoteFindManyUseCase).singleton(),
  noteFindOneUseCase: asClass(NoteFindOneUseCase).singleton(),
  noteCreateUseCase: asClass(NoteCreateUseCase).singleton(),
  noteUpdateUseCase: asClass(NoteUpdateUseCase).singleton(),
  noteDeleteUseCase: asClass(NoteDeleteUseCase).singleton(),

  noteFindManyController: asClass(NoteFindManyController).singleton(),
  noteFindOneController: asClass(NoteFindOneController).singleton(),
  noteCreateController: asClass(NoteCreateController).singleton(),
  noteUpdateController: asClass(NoteUpdateController).singleton(),
  noteDeleteController: asClass(NoteDeleteController).singleton(),
};
