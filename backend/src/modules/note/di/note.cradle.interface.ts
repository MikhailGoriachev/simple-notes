import { Repository } from "typeorm";

import { NoteDatabaseEntity } from "../infrastructure/persistence/note.database.entity";
import { NoteMapper } from "../infrastructure/mappers/note.mapper";
import { INoteRepository } from "../domain/interfaces/note.interface";
import { NoteFindManyUseCase } from "../application/use-cases/note.find-many.use-case";
import { NoteFindOneUseCase } from "../application/use-cases/note.find-one.use-case";
import { NoteCreateUseCase } from "../application/use-cases/note.create.use-case";
import { NoteUpdateUseCase } from "../application/use-cases/note.update.use-case";
import { NoteDeleteUseCase } from "../application/use-cases/note.delete.use-case";
import { NoteFindManyController } from "../presentation/controllers/note.find-many.controller";
import { NoteFindOneController } from "../presentation/controllers/note.find-one.controller";
import { NoteCreateController } from "../presentation/controllers/note.create.controller";
import { NoteUpdateController } from "../presentation/controllers/note.update.controller";
import { NoteDeleteController } from "../presentation/controllers/note.delete.controller";

export interface INoteCradle {
  noteDatabaseRepository: Repository<NoteDatabaseEntity>;

  noteMapper: NoteMapper;
  noteRepository: INoteRepository;

  noteFindManyUseCase: NoteFindManyUseCase;
  noteFindOneUseCase: NoteFindOneUseCase;
  noteCreateUseCase: NoteCreateUseCase;
  noteUpdateUseCase: NoteUpdateUseCase;
  noteDeleteUseCase: NoteDeleteUseCase;

  noteFindManyController: NoteFindManyController;
  noteFindOneController: NoteFindOneController;
  noteCreateController: NoteCreateController;
  noteUpdateController: NoteUpdateController;
  noteDeleteController: NoteDeleteController;
}
