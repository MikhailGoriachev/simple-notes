import 'package:client/features/auth/domain/usecases/auth_get_current_user_use_case.dart';
import 'package:client/features/auth/domain/usecases/auth_login_use_case.dart';
import 'package:client/features/auth/domain/usecases/auth_logout_use_case.dart';
import 'package:client/features/auth/domain/usecases/auth_registry_use_case.dart';
import 'package:client/features/auth/presentation/states/auth_state.dart';
import 'package:client/features/user/domain/entities/user.dart';
import 'package:flutter_riverpod/legacy.dart';

class AuthNotifier extends StateNotifier<AuthState> {
  final AuthLoginUseCase authLoginUseCase;
  final AuthLogoutUseCase authLogoutUseCase;
  final AuthGetCurrentUserUseCase getCurrentUserUseCase;
  final AuthRegistryUseCase authRegistryUseCase;

  AuthNotifier({
    required this.authLoginUseCase, //
    required this.authLogoutUseCase,
    required this.getCurrentUserUseCase,
    required this.authRegistryUseCase,
  }) : super(AuthState.initial()) {
    _checkAuth();
  }

  Future<void> _checkAuth() async {
    state = state.copyWith(isLoading: true);

    final user = await getCurrentUserUseCase.execute();

    if (user == null) {
      state = state.copyWith(
        status: AuthStatus.unauthenticated,
        isLoading: false,
        user: null,
      );
    } else {
      state = state.copyWith(
        status: AuthStatus.authenticated,
        isLoading: false,
        user: User(id: user.id, name: user.name, email: user.email),
      );
    }
  }

  Future<void> login({
    required String email, //
    required String password,
  }) async {
    state = state.copyWith(isLoading: true, clearError: true);

    try {
      final user = await authLoginUseCase.execute(
        email: email,
        password: password,
      );

      state = state.copyWith(
        status: AuthStatus.authenticated,
        isLoading: false,
        user: User(id: user.id, name: user.name, email: user.email),
      );
    } catch (error) {
      state = state.copyWith(
        isLoading: false,
        loginError: 'Invalid email or password',
      );
    }
  }

  Future<void> logout() async {
    await authLogoutUseCase.execute();

    state = state.copyWith(
      status: AuthStatus.unauthenticated, //
      user: null,
    );
  }

  Future<void> registry({
    required String name,
    required String email,
    required String password,
  }) async {
    state = state.copyWith(isLoading: true, clearError: true);

    try {
      final user = await authRegistryUseCase.execute(
        name: name,
        email: email,
        password: password,
      );

      state = state.copyWith(
        status: AuthStatus.authenticated,
        isLoading: false,
        user: User(id: user.id, name: user.name, email: user.email),
      );
    } catch (error) {
      state = state.copyWith(isLoading: false, loginError: error.toString());
    }
  }
}
