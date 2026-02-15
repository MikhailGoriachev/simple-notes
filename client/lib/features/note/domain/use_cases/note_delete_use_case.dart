import 'package:client/features/note/domain/entities/note.dart';
import 'package:client/features/note/domain/entities/note_delete_request.dart';
import 'package:client/features/note/domain/repositories/note_repository.dart';

class NoteDeleteUseCaseRequest {
  final String id;

  NoteDeleteUseCaseRequest({required this.id});
}

class NoteDeleteUseCase {
  final NoteRepository repository;

  NoteDeleteUseCase(this.repository);

  Future<Note> execute(NoteDeleteUseCaseRequest request) {
    return repository.noteDelete(NoteDeleteRequest(id: request.id));
  }
}
