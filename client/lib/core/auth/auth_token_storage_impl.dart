import 'package:client/core/auth/auth_token_storage.dart';
import 'package:client/core/secure_storage/secure_storage_keys.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';

class TokenStorageImpl implements TokenStorage {
  final FlutterSecureStorage storage;

  TokenStorageImpl(this.storage);

  @override
  Future<String?> getAccessToken() =>
      storage.read(key: SecureStorageKey.accessToken.value);

  @override
  Future<String?> getRefreshToken() =>
      storage.read(key: SecureStorageKey.refreshToken.value);

  @override
  Future<void> saveTokens({
    required String accessToken,
    required String refreshToken,
  }) async {
    await storage.write(
      key: SecureStorageKey.accessToken.value,
      value: accessToken,
    );
    await storage.write(
      key: SecureStorageKey.refreshToken.value,
      value: refreshToken,
    );
  }

  @override
  Future<void> clear() async {
    await storage.delete(key: SecureStorageKey.accessToken.value);
    await storage.delete(key: SecureStorageKey.refreshToken.value);
  }
}
