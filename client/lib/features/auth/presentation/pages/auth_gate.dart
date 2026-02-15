import 'package:client/features/auth/presentation/pages/auth_login_page.dart';
import 'package:client/features/auth/di/auth_state_providers.dart';
import 'package:client/features/auth/presentation/states/auth_state.dart';
import 'package:client/features/note/presentation/pages/note_main_page.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

class AuthGate extends ConsumerWidget {
  const AuthGate({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final state = ref.watch(authNotifyProvider);

    return switch (state) {
      AuthInitial() || AuthLoading() => const Scaffold(
        body: Center(child: CircularProgressIndicator()),
      ),

      AuthUnauthenticated() => const AuthLoginPage(),

      AuthAuthenticated() => const NotesPage(),

      AuthError(:final message) => Scaffold(body: Center(child: Text(message))),
    };
  }
}
