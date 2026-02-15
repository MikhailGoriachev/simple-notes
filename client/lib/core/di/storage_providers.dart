import 'package:client/core/auth/auth_token_storage.dart';
import 'package:client/core/auth/auth_token_storage_impl.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

final flutterSecureStorageProvider = Provider(
  (ref) => const FlutterSecureStorage(),
);

final authTokenStorageProvider = Provider<TokenStorage>(
  (ref) => TokenStorageImpl(ref.read(flutterSecureStorageProvider)),
);
