import { loadPrompts } from './promptLoader';
import { compilePrompt } from './compiler';
import { FormBuilder } from './ui/FormBuilder';
import { PromptTemplate } from './types';

let currentTemplate: PromptTemplate | null = null;
const variables: Record<string, any> = {};

const promptListEl = document.getElementById('prompt-list')!;
const variablesContainer = document.getElementById('variables-container')!;
const previewContent = document.getElementById('preview-content')!;
const copyBtn = document.getElementById('copy-btn')!;

// Initial Load
async function init() {
  const templates = await loadPrompts();
  renderPromptList(templates);
}

function renderPromptList(templates: PromptTemplate[]) {
  promptListEl.innerHTML = '';
  templates.forEach(t => {
    const item = document.createElement('div');
    item.className = 'prompt-item';
    item.innerHTML = `
      <div class="title">${t.metadata.title}</div>
      <div class="desc" style="font-size: 12px; opacity: 0.6;">${t.metadata.description || ''}</div>
    `;
    item.onclick = () => selectTemplate(t);
    promptListEl.appendChild(item);
  });
}

function selectTemplate(t: PromptTemplate) {
  currentTemplate = t;
  
  // Highlight active item
  document.querySelectorAll('.prompt-item').forEach(el => {
    el.classList.remove('active');
    if (el.querySelector('.title')?.innerHTML === t.metadata.title) {
      el.classList.add('active');
    }
  });

  renderVariables(t);
  updatePreview();
}

function renderVariables(t: PromptTemplate) {
  variablesContainer.innerHTML = '';
  
  // Reset variables store
  for (const key in variables) delete variables[key];

  // Initialize with defaults
  if (t.metadata.variables) {
    Object.keys(t.metadata.variables).forEach(varName => {
      const config = t.metadata.variables[varName];
      variables[varName] = config.default ?? '';
      
      const input = FormBuilder.createInput(varName, config, (val) => {
        variables[varName] = val;
        updatePreview();
      });
      variablesContainer.appendChild(input);
    });
  }
}

function updatePreview() {
  if (!currentTemplate) return;

  const systemResult = compilePrompt(currentTemplate.metadata.system_prompt, variables);
  const userResult = compilePrompt(currentTemplate.userPrompt, variables);

  previewContent.innerHTML = `
    <div class="system"># System Prompt\n${systemResult}</div>
    <div class="user"># User Prompt\n${userResult}</div>
  `;
}

copyBtn.onclick = () => {
  const text = previewContent.innerText;
  navigator.clipboard.writeText(text).then(() => {
    const originalText = copyBtn.innerText;
    copyBtn.innerText = 'Copied!';
    setTimeout(() => copyBtn.innerText = originalText, 2000);
  });
};

init();
