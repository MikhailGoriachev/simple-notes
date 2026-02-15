enum SecureStorageKey {
  accessToken, //
  refreshToken,
}

extension SecureStorageKeyX on SecureStorageKey {
  String get value {
    switch (this) {
      case SecureStorageKey.accessToken:
        return 'access_token';
      case SecureStorageKey.refreshToken:
        return 'refresh_token';
    }
  }
}
