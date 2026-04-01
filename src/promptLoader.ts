import yaml from 'js-yaml';
import { PromptTemplate, PromptMetadataSchema } from './types';

// Load all markdown files from src/prompts/
const modules = import.meta.glob('./prompts/*.md', { query: '?raw', import: 'default' });

export async function loadPrompts(): Promise<PromptTemplate[]> {
  const promptTemplates: PromptTemplate[] = [];

  for (const path in modules) {
    try {
      const rawContent = (await modules[path]()) as string;
      const parsed = parseMarkdown(rawContent);
      
      const fileName = path.split('/').pop()?.replace('.md', '') || 'unknown';
      
      promptTemplates.push({
        id: fileName,
        metadata: parsed.metadata,
        userPrompt: parsed.userPrompt
      });
    } catch (e) {
      console.error(`Error loading prompt at ${path}:`, e);
    }
  }

  return promptTemplates;
}

function parseMarkdown(content: string): { metadata: any, userPrompt: string } {
  const frontmatterRegex = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);

  if (!match) {
    throw new Error('Invalid markdown format: Missing frontmatter');
  }

  const yamlRaw = match[1];
  const userPrompt = match[2];
  
  const metadataRaw = yaml.load(yamlRaw);
  const metadata = PromptMetadataSchema.parse(metadataRaw);

  return {
    metadata,
    userPrompt: userPrompt.trim()
  };
}
