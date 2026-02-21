import 'package:client/features/user/domain/entities/user.dart';

enum AuthStatus {
  initial, //
  authenticated,
  unauthenticated,
}

class AuthState {
  final AuthStatus status;
  final bool isLoading;
  final String? loginError;
  final User? user;

  const AuthState({
    required this.status,
    this.isLoading = false,
    this.loginError,
    this.user,
  });

  factory AuthState.initial() => const AuthState(status: AuthStatus.initial);

  AuthState copyWith({
    AuthStatus? status,
    bool? isLoading,
    String? loginError,
    bool clearError = false,
    User? user,
  }) => AuthState(
    status: status ?? this.status,
    isLoading: isLoading ?? this.isLoading,
    loginError: clearError ? null : loginError ?? this.loginError,
    user: user ?? this.user,
  );
}
