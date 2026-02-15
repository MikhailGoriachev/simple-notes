import 'package:client/features/note/domain/entities/note.dart';
import 'package:client/features/note/domain/entities/note_update_request.dart';
import 'package:client/features/note/domain/repositories/note_repository.dart';

class NoteUpdateUseCaseRequest {
  final String id;
  final String title;
  final String content;

  NoteUpdateUseCaseRequest({
    required this.id, //
    required this.title,
    required this.content,
  });
}

class NoteUpdateUseCase {
  final NoteRepository repository;

  NoteUpdateUseCase(this.repository);

  Future<Note> execute(NoteUpdateUseCaseRequest request) {
    return repository.noteUpdate(
      NoteUpdateRequest(
        id: request.id,
        title: request.title, //
        content: request.content,
      ),
    );
  }
}
