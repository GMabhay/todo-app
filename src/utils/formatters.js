export function capitalize(text = '') {
  const trimmed = text.trim();
  if (!trimmed) return '';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

export function formatTaskCount(remaining) {
  return remaining === 1 ? '1 task left' : `${remaining} tasks left`;
}