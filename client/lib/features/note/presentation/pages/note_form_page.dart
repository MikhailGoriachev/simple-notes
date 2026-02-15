import 'package:client/features/note/domain/entities/note.dart';
import 'package:client/features/note/domain/entities/note_create_request.dart';
import 'package:client/features/note/domain/entities/note_update_request.dart';
import 'package:client/features/note/di/note_providers.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

class NoteFormPage extends ConsumerStatefulWidget {
  final Note? note;

  const NoteFormPage({super.key, this.note});

  @override
  ConsumerState<NoteFormPage> createState() => _NoteFormPageState();
}

class _NoteFormPageState extends ConsumerState<NoteFormPage> {
  final _formKey = GlobalKey<FormState>();

  final _titleController = TextEditingController();
  final _contentController = TextEditingController();

  bool get _isCreateMode {
    return widget.note == null;
  }

  @override
  void initState() {
    super.initState();

    if (!_isCreateMode) {
      _titleController.text = widget.note!.title;
      _contentController.text = widget.note!.content;
    }
  }

  @override
  void dispose() {
    _titleController.dispose();
    _contentController.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    if (!_formKey.currentState!.validate()) {
      return;
    }

    if (_isCreateMode) {
      await ref
          .read(noteCreateNotifierProvider.notifier)
          .createNote(
            NoteCreateRequest(
              title: _titleController.text,
              content: _contentController.text,
            ),
          );
    } else {
      await ref
          .read(noteUpdateNotifierProvider.notifier)
          .updateNote(
            NoteUpdateRequest(
              id: widget.note!.id,
              title: _titleController.text,
              content: _contentController.text,
            ),
          );
    }
  }

  @override
  Widget build(BuildContext context) {
    final provider = _isCreateMode
        ? noteCreateNotifierProvider
        : noteUpdateNotifierProvider;

    ref.listen(provider, (prev, next) {
      final wasLoading = prev?.isLoading ?? false;
      final isSuccess = next.hasValue;

      if (wasLoading && isSuccess && mounted) {
        Navigator.pop(context);
      }

      if (next.hasError && mounted) {
        ScaffoldMessenger.of(
          context,
        ).showSnackBar(SnackBar(content: Text('Error ${next.error}')));
      }
    });

    final state = ref.watch(provider);
    final isLoading = state.isLoading;

    return Scaffold(
      appBar: AppBar(
        title: _isCreateMode
            ? const Text('Create note')
            : const Text('Edit note'),
        actions: [
          IconButton(
            icon: isLoading
                ? const CircularProgressIndicator()
                : const Icon(Icons.check),
            onPressed: isLoading ? null : _submit,
          ),
        ],
      ),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Form(
          key: _formKey,
          child: Column(
            children: [
              TextFormField(
                controller: _titleController,
                decoration: const InputDecoration(labelText: 'Title'),
                validator: (value) =>
                    value == null || value.isEmpty ? 'Title required' : null,
              ),
              const SizedBox(height: 12),
              Expanded(
                child: TextFormField(
                  controller: _contentController,
                  decoration: const InputDecoration(
                    labelText: 'Content',
                    alignLabelWithHint: true,
                  ),
                  maxLines: null,
                  expands: true,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
