import { supabase } from '@/lib/supabase';
import type { Task } from '@/lib/types';
import type { TaskInput } from '@/lib/validation';

function requireBackend() {
  if (!supabase) throw new Error('Connect a Supabase project to enable account sync.');
  return supabase;
}

export async function listTasks(): Promise<Task[]> {
  const client = requireBackend();
  const { data, error } = await client.from('tasks').select('*').neq('status', 'archived').order('due_at', { ascending: true, nullsFirst: false }).order('created_at', { ascending: false }).limit(200);
  if (error) throw error;
  return (data ?? []) as Task[];
}

export async function listArchivedTasks(): Promise<Task[]> {
  const client = requireBackend();
  const { data, error } = await client.from('tasks').select('*').eq('status', 'archived').order('updated_at', { ascending: false }).limit(200);
  if (error) throw error;
  return (data ?? []) as Task[];
}

export async function createTask(input: TaskInput): Promise<Task> {
  const client = requireBackend();
  const { data: auth } = await client.auth.getUser();
  if (!auth.user) throw new Error('Please sign in again.');
  const { data, error } = await client.from('tasks').insert({ ...input, user_id: auth.user.id }).select('*').single();
  if (error) throw error;
  return data as Task;
}

export async function updateTask(id: string, changes: Partial<TaskInput> & { status?: Task['status'] }): Promise<Task> {
  const client = requireBackend();
  const { data, error } = await client.from('tasks').update({ ...changes, updated_at: new Date().toISOString() }).eq('id', id).select('*').single();
  if (error) throw error;
  return data as Task;
}

export async function deleteTask(id: string): Promise<void> {
  const client = requireBackend();
  const { error } = await client.from('tasks').delete().eq('id', id);
  if (error) throw error;
}

export async function getTask(id: string): Promise<Task> {
  const client = requireBackend();
  const { data, error } = await client.from('tasks').select('*').eq('id', id).single();
  if (error) throw error;
  return data as Task;
}

export async function duplicateTask(id: string): Promise<Task> {
  const client = requireBackend();
  const original = await getTask(id);
  const { data: auth } = await client.auth.getUser();
  if (!auth.user || auth.user.id !== original.user_id) throw new Error('You are not allowed to duplicate this task.');
  const { data, error } = await client.from('tasks').insert({
    user_id: auth.user.id,
    title: `${original.title} (copy)`,
    description: original.description,
    due_at: original.due_at,
    priority: original.priority,
    status: 'open',
  }).select('*').single();
  if (error) throw error;
  return data as Task;
}
