import 'dart:async';

import 'package:client/features/note/di/note_providers.dart';
import 'package:client/features/note/domain/entities/note_update_request.dart';
import 'package:client/features/note/domain/use_cases/note_update_use_case.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

class NoteUpdateNotifier extends AsyncNotifier<void> {
  @override
  Future<void> build() async {}

  Future<void> updateNote(NoteUpdateRequest request) async {
    state = const AsyncLoading();

    final useCase = ref.read(noteUpdateUseCaseProvider);

    await useCase.execute(
      NoteUpdateUseCaseRequest(
        id: request.id,
        title: request.title,
        content: request.content,
      ),
    );

    await ref.read(noteListProvider.notifier).loadFirstPage();

    state = const AsyncData(null);
  }
}
