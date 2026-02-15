class AuthUserResponseDto {
  final String id;
  final String email;
  final String name;

  AuthUserResponseDto({
    required this.id, //
    required this.email,
    required this.name,
  });

  factory AuthUserResponseDto.fromJson(Map<String, dynamic> json) {
    return AuthUserResponseDto(
      id: json['id'], //
      email: json['email'],
      name: json['name'],
    );
  }
}
