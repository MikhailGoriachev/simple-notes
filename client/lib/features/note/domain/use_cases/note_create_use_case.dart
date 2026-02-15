import 'package:client/features/note/domain/entities/note.dart';
import 'package:client/features/note/domain/entities/note_create_request.dart';
import 'package:client/features/note/domain/repositories/note_repository.dart';

class NoteCreateUseCaseRequest {
  final String title;
  final String content;

  NoteCreateUseCaseRequest({
    required this.title, //
    required this.content,
  });
}

class NoteCreateUseCase {
  final NoteRepository repository;

  NoteCreateUseCase(this.repository);

  Future<Note> execute(NoteCreateUseCaseRequest request) {
    return repository.noteCreate(
      NoteCreateRequest(
        title: request.title, //
        content: request.content,
      ),
    );
  }
}
