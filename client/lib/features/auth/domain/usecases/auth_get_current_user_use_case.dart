import 'package:client/features/auth/domain/repositories/auth_repository.dart';
import 'package:client/features/auth/domain/entities/auth_user.dart';

class AuthGetCurrentUserUseCase {
  final AuthRepository repository;

  AuthGetCurrentUserUseCase(this.repository);

  Future<AuthUser?> execute() {
    return repository.getCurrentUser();
  }
}
