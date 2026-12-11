import { z } from 'zod';

export const taskInputSchema = z.object({
  title: z.string().trim().min(1, 'Enter a task title').max(160),
  description: z.string().max(4000).optional().nullable(),
  due_at: z.string().datetime().optional().nullable(),
  priority: z.enum(['low', 'normal', 'high', 'urgent']).default('normal'),
});
export type TaskInput = z.infer<typeof taskInputSchema>;
