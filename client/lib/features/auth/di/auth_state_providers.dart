import 'package:client/features/auth/di/auth_use_ase_providers.dart';
import 'package:client/features/auth/presentation/notifiers/auth_notifier.dart';
import 'package:client/features/auth/presentation/states/auth_state.dart';
import 'package:flutter_riverpod/legacy.dart';

final authNotifyProvider = StateNotifierProvider<AuthNotifier, AuthState>(
  (ref) => AuthNotifier(
    authLoginUseCase: ref.read(authLoginUseCaseProvider),
    authLogoutUseCase: ref.read(authLogoutUseCaseProvider),
    getCurrentUserUseCase: ref.read(authGetCurrentUserUseCaseProvider),
  ),
);
