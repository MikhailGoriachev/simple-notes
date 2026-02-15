import 'package:client/features/auth/data/models/auth_login_request_dto.dart';
import 'package:client/features/auth/data/models/auth_response_dto.dart';
import 'package:client/features/auth/data/models/auth_user_response_dto.dart';
import 'package:dio/dio.dart';

abstract class AuthRemoteDataSource {
  Future<AuthResponseDto> login(AuthLoginRequestDto request);
  Future<AuthUserResponseDto> profile();
}

class AuthRemoteDataSourceImpl implements AuthRemoteDataSource {
  final Dio dio;

  AuthRemoteDataSourceImpl(this.dio);

  @override
  Future<AuthResponseDto> login(AuthLoginRequestDto request) async {
    final response = await dio.post(
      '/auth/login', //
      data: request.toJson(),
    );

    return AuthResponseDto.fromJson(response.data);
  }

  @override
  Future<AuthUserResponseDto> profile() async {
    final response = await dio.get('/auth/profile');

    return AuthUserResponseDto.fromJson(response.data);
  }
}
