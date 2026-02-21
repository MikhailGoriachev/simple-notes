import 'package:client/features/auth/di/auth_providers.dart';
import 'package:client/features/auth/domain/usecases/auth_get_current_user_use_case.dart';
import 'package:client/features/auth/domain/usecases/auth_login_use_case.dart';
import 'package:client/features/auth/domain/usecases/auth_logout_use_case.dart';
import 'package:client/features/auth/domain/usecases/auth_registry_use_case.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

final authLoginUseCaseProvider = Provider(
  (ref) => AuthLoginUseCase(ref.read(authRepositoryProvider)),
);

final authLogoutUseCaseProvider = Provider(
  (ref) => AuthLogoutUseCase(ref.read(authRepositoryProvider)),
);

final authGetCurrentUserUseCaseProvider = Provider(
  (ref) => AuthGetCurrentUserUseCase(ref.read(authRepositoryProvider)),
);

final authRegistryUseCaseProvider = Provider(
  (ref) => AuthRegistryUseCase(ref.read(authRepositoryProvider)),
);
