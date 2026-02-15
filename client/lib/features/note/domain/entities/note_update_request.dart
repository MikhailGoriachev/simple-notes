class NoteUpdateRequest {
  final String id;
  final String title;
  final String content;

  NoteUpdateRequest({
    required this.id,
    required this.title,
    required this.content,
  });
}
