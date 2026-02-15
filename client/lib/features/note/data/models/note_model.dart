import '../../domain/entities/note.dart';

class NoteModel {
  final String id;
  final String title;
  final String content;
  final String authorId;
  final DateTime createdAt;
  final DateTime? updatedAt;

  NoteModel({
    required this.id,
    required this.title,
    required this.content,
    required this.authorId,
    required this.createdAt,
    this.updatedAt,
  });

  factory NoteModel.fromJson(Map<String, dynamic> json) {
    return NoteModel(
      id: json['id'],
      title: json['title'],
      content: json['content'],
      authorId: json['authorId'],
      createdAt: DateTime.parse(json['createdAt']),
      updatedAt: json['updatedAt'] != null
          ? DateTime.parse(json['updatedAt'])
          : null,
    );
  }

  Note toEntity() {
    return Note(
      id: id,
      title: title,
      content: content,
      authorId: authorId,
      createdAt: createdAt,
      updatedAt: updatedAt,
    );
  }
}
