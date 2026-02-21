import 'package:client/features/auth/data/models/auth_login_request_dto.dart';
import 'package:client/features/auth/data/models/auth_registry_request_dto.dart';
import 'package:client/features/auth/data/models/auth_response_dto.dart';
import 'package:client/features/auth/data/models/auth_user_response_dto.dart';

abstract class AuthRemoteDataSource {
  Future<AuthUserTokensResponseDto> login(AuthLoginRequestDto request);
  Future<AuthUserResponseDto> profile();
  Future<void> logout();
  Future<AuthUserTokensResponseDto> registry(AuthRegistryRequestDto request);
}
