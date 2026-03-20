export function isNonEmptyString(value: string): boolean {
  return value.trim().length > 0;
}

export function isValidImageUri(uri: string): boolean {
  return /^file:\/\//.test(uri) || /^ph:\/\//.test(uri) || /^assets-library:\/\//.test(uri);
}
