import 'package:client/features/auth/entities/auth_user.dart';

class AuthResponseDto {
  final String accessToken;
  final String refreshToken;
  final AuthUser user;

  AuthResponseDto({
    required this.accessToken,
    required this.refreshToken,
    required this.user,
  });

  factory AuthResponseDto.fromJson(Map<String, dynamic> json) {
    return AuthResponseDto(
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
