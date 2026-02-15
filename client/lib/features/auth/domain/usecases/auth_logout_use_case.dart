import 'package:client/features/auth/domain/repositories/auth_repository.dart';

class AuthLogoutUseCase {
  final AuthRepository repository;

  AuthLogoutUseCase(this.repository);

  Future<void> execute() {
    return repository.logout();
  }
}
