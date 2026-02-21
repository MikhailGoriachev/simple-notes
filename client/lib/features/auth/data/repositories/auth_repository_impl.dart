import 'package:client/core/auth/auth_token_storage.dart';
import 'package:client/features/auth/data/datasources/auth_remote_data_source.dart';
import 'package:client/features/auth/data/models/auth_login_request_dto.dart';
import 'package:client/features/auth/data/models/auth_registry_request_dto.dart';
import 'package:client/features/auth/domain/entities/auth_user.dart';
import 'package:client/features/auth/domain/repositories/auth_repository.dart';
import 'package:dio/dio.dart';

class AuthRepositoryImpl implements AuthRepository {
  final AuthRemoteDataSource remoteDataSource;
  final TokenStorage tokenStorage;
  final Dio dio;

  AuthRepositoryImpl({
    required this.remoteDataSource,
    required this.tokenStorage,
    required this.dio,
  });

  @override
  Future<AuthUser> login({
    required String email, //
    required String password,
  }) async {
    final dto = AuthLoginRequestDto(
      email: email, //
      password: password,
    );

    final response = await remoteDataSource.login(dto);

    await tokenStorage.saveTokens(
      accessToken: response.accessToken, //
      refreshToken: response.refreshToken,
    );

    return response.user;
  }

  @override
  Future<void> logout() async {
    await remoteDataSource.logout();
    await tokenStorage.clear();
  }

  @override
  Future<AuthUser?> getCurrentUser() async {
    final token = await tokenStorage.getAccessToken();

    if (token == null) {
      return null;
    }

    try {
      final response = await remoteDataSource.profile();

      return AuthUser(
        id: response.id, //
        email: response.email,
        name: response.name,
      );
    } catch (error) {
      await tokenStorage.clear();
      return null;
    }
  }

  @override
  Future<AuthUser> registry({
    required String name,
    required String email,
    required String password,
  }) async {
    final dto = AuthRegistryRequestDto(
      name: name, //
      email: email,
      password: password,
    );

    final response = await remoteDataSource.registry(dto);

    await tokenStorage.saveTokens(
      accessToken: response.accessToken, //
      refreshToken: response.refreshToken,
    );

    return response.user;
  }
}
