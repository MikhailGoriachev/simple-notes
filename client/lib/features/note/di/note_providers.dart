import 'package:client/core/dio/dio_provider.dart';
import 'package:client/core/models/paginated_list_notifier.dart';
import 'package:client/core/models/paginated_list_state.dart';
import 'package:client/features/note/data/data_sources/note_remote_data_source.dart';
import 'package:client/features/note/data/repositories/note_repository_impl.dart';
import 'package:client/features/note/domain/entities/note.dart';
import 'package:client/features/note/domain/entities/note_find_many_request.dart';
import 'package:client/features/note/domain/use_cases/note_create_use_case.dart';
import 'package:client/features/note/domain/use_cases/note_delete_use_case.dart';
import 'package:client/features/note/domain/use_cases/note_find_many_use_case.dart';
import 'package:client/features/note/domain/use_cases/note_update_use_case.dart';
import 'package:client/features/note/presentation/notifiers/note_create_notifier.dart';
import 'package:client/features/note/presentation/notifiers/note_delete_notifier.dart';
import 'package:client/features/note/presentation/notifiers/note_update_notifier.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_riverpod/legacy.dart';

final noteRemoteDataSourceProvider = Provider<NoteRemoteDataSource>(
  (ref) => NoteRemoteDataSourceImpl(ref.read(dioProvider)),
);

final noteRepositoryProvider = Provider(
  (ref) => NoteRepositoryImpl(ref.read(noteRemoteDataSourceProvider)),
);

final noteFindManyUseCaseProvider = Provider(
  (ref) => NoteFindManyUseCase(ref.read(noteRepositoryProvider)),
);

final noteListProvider =
    StateNotifierProvider<
      PaginatedListNotifier<Note>,
      PaginatedListState<Note>
    >((ref) {
      final repository = ref.read(noteRepositoryProvider);

      return PaginatedListNotifier<Note>(
        (int page, int limit) =>
            repository.getNotes(NoteFindManyRequest(page: page, limit: limit)),
      );
    });

final noteCreateUseCaseProvider = Provider(
  (ref) => NoteCreateUseCase(ref.read(noteRepositoryProvider)),
);

final noteCreateNotifierProvider =
    AsyncNotifierProvider<NoteCreateNotifier, void>(NoteCreateNotifier.new);

final noteUpdateUseCaseProvider = Provider(
  (ref) => NoteUpdateUseCase(ref.read(noteRepositoryProvider)),
);

final noteUpdateNotifierProvider =
    AsyncNotifierProvider<NoteUpdateNotifier, void>(NoteUpdateNotifier.new);

final noteDeleteUseCaseProvider = Provider(
  (ref) => NoteDeleteUseCase(ref.read(noteRepositoryProvider)),
);

final noteDeleteNotifierProvider =
    AsyncNotifierProvider<NoteDeleteNotifier, void>(NoteDeleteNotifier.new);
