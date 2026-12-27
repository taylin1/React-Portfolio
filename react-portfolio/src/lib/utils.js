// Join class names and drop empty values.
export function cn(...inputs) {
  return inputs.flat().filter(Boolean).join(' ');
}
