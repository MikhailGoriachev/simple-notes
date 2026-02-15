class BasePaginated<T> {
  final List<T> data;
  final int page;
  final int limit;
  final int total;

  BasePaginated({
    required this.data,
    required this.page,
    required this.limit,
    required this.total,
  });

  bool get hasMore => data.length < total;
}
