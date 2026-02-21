import 'package:client/features/auth/domain/entities/auth_user.dart';
import 'package:client/features/auth/domain/repositories/auth_repository.dart';

class AuthRegistryUseCase {
  final AuthRepository repository;

  AuthRegistryUseCase(this.repository);

  Future<AuthUser> execute({
    required String name, //
    required String email, //
    required String password,
  }) {
    return repository.registry(
      name: name, //
      email: email,
      password: password,
    );
  }
}
