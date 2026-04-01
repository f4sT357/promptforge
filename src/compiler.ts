import Handlebars from 'handlebars';

export function compilePrompt(template: string, variables: Record<string, any>): string {
  try {
    const compiled = Handlebars.compile(template);
    return compiled(variables);
  } catch (e) {
    console.error('Compilation error:', e);
    return `Error: ${e instanceof Error ? e.message : String(e)}`;
  }
}

/**
 * Validates variables against a prompt's metadata.
 * Could be used in the future for more robust checking.
 */
export function validateVariables(metadata: any, variables: Record<string, any>): boolean {
  if (!metadata.variables) return true;
  
  for (const varName in metadata.variables) {
    if (metadata.variables[varName].required && !variables[varName]) {
      return false;
    }
  }
  
  return true;
}
