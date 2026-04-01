import { z } from 'zod';

export const VariableSchema = z.object({
  type: z.enum(['text', 'select', 'number']).default('text'),
  label: z.string().optional(),
  default: z.union([z.string(), z.number()]).optional(),
  options: z.array(z.string()).optional(),
  description: z.string().optional(),
});

export const PromptMetadataSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  system_prompt: z.string(),
  variables: z.record(VariableSchema).default({}),
  language: z.string().default('ja'),
});

export type PromptVariable = z.infer<typeof VariableSchema>;
export type PromptMetadata = z.infer<typeof PromptMetadataSchema>;

export interface PromptTemplate {
  id: string;
  metadata: PromptMetadata;
  userPrompt: string; // The body of the MD file
}
