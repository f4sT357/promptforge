import { PromptVariable } from '../types';

export class FormBuilder {
  static createInput(name: string, config: PromptVariable, onChange: (val: any) => void): HTMLElement {
    const wrapper = document.createElement('div');
    wrapper.className = 'form-field';

    const label = document.createElement('label');
    label.innerText = config.label || name;
    wrapper.appendChild(label);

    let input: HTMLInputElement | HTMLSelectElement;

    if (config.type === 'select' && config.options) {
      input = document.createElement('select');
      config.options.forEach(opt => {
        const option = document.createElement('option');
        option.value = opt;
        option.text = opt;
        input.appendChild(option);
      });
      if (config.default) {
        input.value = String(config.default);
      }
    } else if (config.type === 'number') {
      input = document.createElement('input');
      input.type = 'number';
      if (config.default !== undefined) {
        input.value = String(config.default);
      }
    } else {
      input = document.createElement('input');
      input.type = 'text';
      if (config.default !== undefined) {
        input.value = String(config.default);
      }
    }

    input.name = name;
    input.addEventListener('input', (e) => {
      const target = e.target as HTMLInputElement | HTMLSelectElement;
      onChange(target.value);
    });

    wrapper.appendChild(input);

    if (config.description) {
      const desc = document.createElement('p');
      desc.className = 'field-desc';
      desc.innerText = config.description;
      wrapper.appendChild(desc);
    }

    return wrapper;
  }
}
