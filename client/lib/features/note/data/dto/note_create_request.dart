class NoteCreateRequestDto {
  final String title;
  final String content;

  NoteCreateRequestDto({required this.title, required this.content});

  Map<String, dynamic> toJson() {
    return {
      'title': title, //
      'content': content,
    };
  }
}
