import 'package:client/features/auth/data/datasources/auth_remote_data_source.dart';
import 'package:client/features/auth/data/models/auth_login_request_dto.dart';
import 'package:client/features/auth/data/models/auth_registry_request_dto.dart';
import 'package:client/features/auth/data/models/auth_response_dto.dart';
import 'package:client/features/auth/data/models/auth_user_response_dto.dart';
import 'package:dio/dio.dart';

class AuthRemoteDataSourceImpl implements AuthRemoteDataSource {
  final Dio dio;

  AuthRemoteDataSourceImpl(this.dio);

  @override
  Future<AuthUserTokensResponseDto> login(AuthLoginRequestDto request) async {
    final response = await dio.post(
      '/auth/login', //
      data: request.toJson(),
    );

    return AuthUserTokensResponseDto.fromJson(response.data);
  }

  @override
  Future<void> logout() async {
    await dio.get('/auth/logout');
  }

  @override
  Future<AuthUserResponseDto> profile() async {
    final response = await dio.get('/auth/profile');

    return AuthUserResponseDto.fromJson(response.data);
  }

  @override
  Future<AuthUserTokensResponseDto> registry(
    AuthRegistryRequestDto request,
  ) async {
    final response = await dio.post(
      '/auth/registry', //
      data: request.toJson(),
    );

    return AuthUserTokensResponseDto.fromJson(response.data);
  }
}
