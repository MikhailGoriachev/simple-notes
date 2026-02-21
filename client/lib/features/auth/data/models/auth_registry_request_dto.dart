class AuthRegistryRequestDto {
  final String name;
  final String email;
  final String password;

  AuthRegistryRequestDto({
    required this.name, //
    required this.email,
    required this.password,
  });

  Map<String, dynamic> toJson() => {
    'name': name, //
    'email': email,
    'password': password,
  };
}
