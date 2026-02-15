import 'package:client/core/models/base_paginated.dart';
import 'package:client/core/models/paginated_list_state.dart';
import 'package:flutter_riverpod/legacy.dart';

class PaginatedListNotifier<T> extends StateNotifier<PaginatedListState<T>> {
  Future<BasePaginated<T>> Function(int page, int limit) getData;

  static const _limit = 20;

  PaginatedListNotifier(this.getData) : super(PaginatedListState<T>.initial());

  Future<void> loadFirstPage() async {
    state = state.copyWith(isLoading: true, page: 1);

    final result = await getData(1, _limit);

    state = state.copyWith(
      data: result.data,
      hasMore: result.hasMore,
      isLoading: false,
      page: 2,
    );
  }

  Future<void> loadNextPage() async {
    if (state.isLoading || !state.hasMore) {
      return;
    }

    state = state.copyWith(isLoading: true);

    final result = await getData(state.page, _limit);

    state = state.copyWith(
      data: [...state.data, ...result.data],
      hasMore: result.hasMore,
      isLoading: false,
      page: state.page + 1,
    );
  }
}
