import 'package:client/features/auth/domain/usecases/auth_get_current_user_use_case.dart';
import 'package:client/features/auth/domain/usecases/auth_login_use_case.dart';
import 'package:client/features/auth/domain/usecases/auth_logout_use_case.dart';
import 'package:client/features/auth/presentation/states/auth_state.dart';
import 'package:flutter_riverpod/legacy.dart';

class AuthNotifier extends StateNotifier<AuthState> {
  final AuthLoginUseCase authLoginUseCase;
  final AuthLogoutUseCase authLogoutUseCase;
  final AuthGetCurrentUserUseCase getCurrentUserUseCase;

  AuthNotifier({
    required this.authLoginUseCase, //
    required this.authLogoutUseCase,
    required this.getCurrentUserUseCase,
  }) : super(const AuthInitial()) {
    _checkAuth();
  }

  Future<void> _checkAuth() async {
    state = const AuthLoading();

    final user = await getCurrentUserUseCase.execute();

    if (user == null) {
      state = const AuthUnauthenticated();
    } else {
      state = AuthAuthenticated(user);
    }
  }

  Future<void> login({
    required String email, //
    required String password,
  }) async {
    state = const AuthLoading();

    try {
      final user = await authLoginUseCase.execute(
        email: email, //
        password: password,
      );

      state = AuthAuthenticated(user);
    } catch (error) {
      state = const AuthError('Login failed');
    }
  }
}
