import 'package:client/features/auth/domain/entities/auth_user.dart';

abstract class AuthRepository {
  Future<AuthUser> login({
    required String email, //
    required String password,
  });

  Future<void> logout();

  Future<AuthUser?> getCurrentUser();

  Future<AuthUser> registry({
    required String name, //
    required String email,
    required String password,
  });
}
