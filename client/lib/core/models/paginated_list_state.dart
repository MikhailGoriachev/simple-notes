class PaginatedListState<T> {
  final List<T> data;
  final bool isLoading;
  final bool hasMore;
  final int page;

  const PaginatedListState({
    required this.data,
    required this.isLoading,
    required this.hasMore,
    required this.page,
  });

  const PaginatedListState.initial({
    this.data = const [],
    this.isLoading = false,
    this.hasMore = true,
    this.page = 1,
  });

  PaginatedListState<T> copyWith({
    List<T>? data,
    bool? isLoading,
    bool? hasMore,
    int? page,
  }) => PaginatedListState<T>(
    data: data ?? this.data,
    isLoading: isLoading ?? this.isLoading,
    hasMore: hasMore ?? this.hasMore,
    page: page ?? this.page,
  );
}
