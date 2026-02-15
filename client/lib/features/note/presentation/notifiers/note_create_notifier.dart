import 'dart:async';

import 'package:client/features/note/di/note_providers.dart';
import 'package:client/features/note/domain/entities/note_create_request.dart';
import 'package:client/features/note/domain/use_cases/note_create_use_case.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

class NoteCreateNotifier extends AsyncNotifier<void> {
  @override
  FutureOr<void> build() {}

  Future<void> createNote(NoteCreateRequest request) async {
    state = const AsyncLoading();

    final useCase = ref.read(noteCreateUseCaseProvider);

    await useCase.execute(
      NoteCreateUseCaseRequest(title: request.title, content: request.content),
    );

    await ref.read(noteListProvider.notifier).loadFirstPage();

    state = const AsyncData(null);
  }
}
