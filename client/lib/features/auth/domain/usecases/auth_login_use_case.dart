import 'package:client/features/auth/entities/auth_user.dart';
import 'package:client/features/auth/domain/repositories/auth_repository.dart';

class AuthLoginUseCase {
  final AuthRepository repository;

  AuthLoginUseCase(this.repository);

  Future<AuthUser> execute({
    required String email, //
    required String password,
  }) {
    return repository.login(
      email: email, //
      password: password,
    );
  }
}
