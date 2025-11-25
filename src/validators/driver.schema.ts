import z from 'zod';

export const createDriverSchema = z.object({
  email: z.email(),
});

export type CreateDriverSchema = z.infer<typeof createDriverSchema>;
