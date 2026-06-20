import { isValidBrazilianPhone } from './formatPhone';

export function validateAnswer(step, value, messages) {
  const normalized = String(value || '').trim();

  if (step.required && !normalized) {
    return messages.required;
  }

  if (step.type === 'phone' && !isValidBrazilianPhone(normalized)) {
    return messages.invalidPhone;
  }

  return '';
}
