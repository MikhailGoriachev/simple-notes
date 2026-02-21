import 'package:client/features/auth/domain/entities/auth_user.dart';

class AuthUserTokensResponseDto {
  final String accessToken;
  final String refreshToken;
  final AuthUser user;

  AuthUserTokensResponseDto({
    required this.accessToken,
    required this.refreshToken,
    required this.user,
  });

  factory AuthUserTokensResponseDto.fromJson(Map<String, dynamic> json) {
    return AuthUserTokensResponseDto(
      accessToken: json['accessToken'],
      refreshToken: json['refreshToken'],
      user: AuthUser(
        id: json['user']['id'], //
        email: json['user']['email'],
        name: json['user']['name'],
      ),
    );
  }
}
