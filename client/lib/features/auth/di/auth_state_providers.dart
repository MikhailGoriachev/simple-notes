import 'package:client/features/auth/di/auth_use_case_providers.dart';
import 'package:client/features/auth/presentation/notifiers/auth_notifier.dart';
import 'package:client/features/auth/presentation/states/auth_state.dart';
import 'package:client/features/user/domain/entities/user.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_riverpod/legacy.dart';

final authNotifyProvider = StateNotifierProvider<AuthNotifier, AuthState>(
  (ref) => AuthNotifier(
    authLoginUseCase: ref.read(authLoginUseCaseProvider),
    authLogoutUseCase: ref.read(authLogoutUseCaseProvider),
    getCurrentUserUseCase: ref.read(authGetCurrentUserUseCaseProvider),
    authRegistryUseCase: ref.read(authRegistryUseCaseProvider),
  ),
);

final currentUserProvilder = Provider<User?>(
  (ref) => ref.watch(authNotifyProvider).user,
);
