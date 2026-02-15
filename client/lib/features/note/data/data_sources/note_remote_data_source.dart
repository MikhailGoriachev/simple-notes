import 'package:client/core/models/base_paginated.dart';
import 'package:client/features/note/data/dto/note_create_request.dart';
import 'package:client/features/note/data/dto/note_delete_request.dart';
import 'package:client/features/note/data/dto/note_find_many_request.dart';
import 'package:client/features/note/data/models/note_model.dart';
import 'package:client/features/note/data/dto/note_update_request.dart';
import 'package:dio/dio.dart';

abstract class NoteRemoteDataSource {
  Future<BasePaginated<NoteModel>> noteFindMany(NoteFindManyRequestDto request);
  Future<NoteModel> noteCreate(NoteCreateRequestDto request);
  Future<NoteModel> noteUpdate(NoteUpdateRequestDto request);
  Future<NoteModel> noteDelete(NoteDeleteRequestDto request);
}

class NoteRemoteDataSourceImpl implements NoteRemoteDataSource {
  final Dio dio;

  NoteRemoteDataSourceImpl(this.dio);

  @override
  Future<BasePaginated<NoteModel>> noteFindMany(
    NoteFindManyRequestDto request,
  ) async {
    final response = await dio.get(
      '/note',
      queryParameters: {'page': request.page, 'limit': request.limit},
    );

    final data = response.data as Map<String, dynamic>;

    return BasePaginated<NoteModel>(
      data: data['data']
          .map<NoteModel>((json) => NoteModel.fromJson(json))
          .toList(),
      page: data['page'],
      limit: data['limit'],
      total: data['total'],
    );
  }

  @override
  Future<NoteModel> noteCreate(NoteCreateRequestDto request) async {
    final result = await dio.post('/note', data: request.toJson());

    return NoteModel.fromJson(result.data);
  }

  @override
  Future<NoteModel> noteUpdate(NoteUpdateRequestDto request) async {
    final result = await dio.put('/note/${request.id}', data: request.toJson());

    return NoteModel.fromJson(result.data);
  }

  @override
  Future<NoteModel> noteDelete(NoteDeleteRequestDto request) async {
    final encodedId = Uri.encodeComponent(request.id);
    final result = await dio.delete('/note/$encodedId', data: {});
    // final result = await dio.delete('/note/${request.id}');

    return NoteModel.fromJson(result.data);
  }
}
