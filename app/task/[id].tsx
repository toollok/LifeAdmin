import React, { useCallback, useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import { Stack, useLocalSearchParams, router, useFocusEffect } from 'expo-router';
import { Screen, Heading, Card, Field, Button, Loading, colors } from '@/components/ui';
import { getTask, updateTask, deleteTask, duplicateTask } from '@/features/tasks/repository';
import { taskInputSchema } from '@/lib/validation';
import type { Task, TaskPriority } from '@/lib/types';
import { format } from 'date-fns';

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [task, setTask] = useState<Task | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [due, setDue] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('normal');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    if (!id) return;
    setBusy(true);
    try {
      const found = await getTask(id);
      setTask(found);
      setTitle(found.title);
      setDescription(found.description ?? '');
      setDue(found.due_at ?? '');
      setPriority(found.priority);
      setError('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load this task.');
    } finally { setBusy(false); }
  }, [id]);
  useFocusEffect(useCallback(() => { load(); }, [load]));

  const save = async () => {
    const parsedDate = due.trim() ? new Date(due) : null;
    if (parsedDate && Number.isNaN(parsedDate.getTime())) {
      Alert.alert('Invalid date', 'Use an ISO date/time including timezone, e.g. 2026-12-15T10:00:00+05:30.');
      return;
    }
    const parsed = taskInputSchema.safeParse({ title, description, due_at: parsedDate?.toISOString() ?? null, priority });
    if (!parsed.success) { Alert.alert('Check your task', parsed.error.issues[0]?.message ?? 'Invalid details'); return; }
    setBusy(true);
    try { const updated = await updateTask(id, parsed.data); setTask(updated); Alert.alert('Saved', 'Your changes have been saved.'); }
    catch (e) { Alert.alert('Could not save', e instanceof Error ? e.message : 'Please try again.'); }
    finally { setBusy(false); }
  };

  const changeStatus = async (status: Task['status']) => {
    try { const updated = await updateTask(id, { status }); setTask(updated); }
    catch (e) { Alert.alert('Update failed', e instanceof Error ? e.message : 'Please try again.'); }
  };
  const archive = () => Alert.alert('Archive task?', 'It will be hidden from your active task list. You can restore it later.', [
    { text: 'Cancel', style: 'cancel' }, { text: 'Archive', onPress: async () => { await changeStatus('archived'); router.back(); } },
  ]);
  const remove = () => Alert.alert('Delete task permanently?', 'This cannot be undone.', [
    { text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: async () => { try { await deleteTask(id); router.back(); } catch (e) { Alert.alert('Delete failed', e instanceof Error ? e.message : 'Please try again.'); } } },
  ]);
  const duplicate = async () => { try { const copy = await duplicateTask(id); router.replace(`/task/${copy.id}`); } catch (e) { Alert.alert('Could not duplicate', e instanceof Error ? e.message : 'Please try again.'); } };

  if (busy && !task) return <Screen><Stack.Screen options={{ title: 'Task' }} /><Loading /></Screen>;
  if (!task) return <Screen><Stack.Screen options={{ title: 'Task' }} /><Heading>Task unavailable</Heading><Text style={{ color: colors.danger }}>{error || 'This task could not be found.'}</Text><Button title="Go back" onPress={() => router.back()} /></Screen>;
  return <Screen><Stack.Screen options={{ title: 'Task details', headerShown: true, headerTintColor: colors.ink, headerStyle: { backgroundColor: colors.bg } }} />
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 12, paddingBottom: 28 }}>
      <Heading subtitle={`${task.status.toUpperCase()} · Created ${format(new Date(task.created_at), 'd MMM yyyy')}`}>Edit task</Heading>
      <Card><Text style={{ color: colors.muted }}>Title</Text><Field value={title} onChangeText={setTitle} maxLength={160} placeholder="Task title"/><Text style={{ color: colors.muted, marginTop: 12 }}>Notes</Text><Field value={description} onChangeText={setDescription} multiline placeholder="Details or notes"/><Text style={{ color: colors.muted, marginTop: 12 }}>Due date and time (ISO 8601)</Text><Field value={due} onChangeText={setDue} autoCapitalize="none" placeholder="2026-12-15T10:00:00+05:30"/><Text style={{ color: colors.muted, fontSize: 12, marginTop: 6 }}>Leave blank to remove the due date. Include a timezone offset.</Text><Text style={{ color: colors.muted, marginTop: 12 }}>Priority: {priority.toUpperCase()}</Text><Button title="Change priority" secondary onPress={() => setPriority(p => p === 'normal' ? 'high' : p === 'high' ? 'urgent' : p === 'urgent' ? 'low' : 'normal')}/></Card>
      <Button title={busy ? 'Saving…' : 'Save changes'} onPress={save} disabled={busy || !title.trim()}/>
      {task.status === 'completed' ? <Button title="Reopen task" secondary onPress={() => changeStatus('open')}/> : <Button title="Mark complete" secondary onPress={() => changeStatus('completed')}/>}
      {task.status === 'archived' ? <Button title="Restore from archive" secondary onPress={() => changeStatus('open')}/> : <Button title="Archive task" secondary onPress={archive}/>}
      <Button title="Duplicate task" secondary onPress={duplicate}/>
      <Button title="Delete permanently" onPress={remove}/>
    </ScrollView>
  </Screen>;
}
