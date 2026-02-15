import 'dart:async';

import 'package:client/features/note/di/note_providers.dart';
import 'package:client/features/note/domain/entities/note_delete_request.dart';
import 'package:client/features/note/domain/use_cases/note_delete_use_case.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

class NoteDeleteNotifier extends AsyncNotifier<void> {
  @override
  Future<void> build() async {}

  Future<void> deleteNote(NoteDeleteRequest request) async {
    state = const AsyncLoading();

    final useCase = ref.read(noteDeleteUseCaseProvider);

    await useCase.execute(NoteDeleteUseCaseRequest(id: request.id));

    await ref.read(noteListProvider.notifier).loadFirstPage();

    state = const AsyncData(null);
  }
}
