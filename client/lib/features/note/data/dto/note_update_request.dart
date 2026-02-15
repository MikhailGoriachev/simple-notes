class NoteUpdateRequestDto {
  final String id;
  final String title;
  final String content;

  NoteUpdateRequestDto({
    required this.id,
    required this.title,
    required this.content,
  });

  Map<String, dynamic> toJson() {
    return {
      'title': title, //
      'content': content,
    };
  }
}
