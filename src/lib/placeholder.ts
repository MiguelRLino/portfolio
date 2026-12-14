/** Textos entre colchetes em src/data ainda não foram preenchidos. */
export const isPlaceholder = (value: string) => /^\[.*\]$/s.test(value.trim());

export const filled = (values: string[]) => values.filter((value) => !isPlaceholder(value));
