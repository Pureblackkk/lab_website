/**
 * Parse JSONL (JSON Lines) file content into an array of objects
 * @param content JSONL string content
 * @returns Array of parsed objects
 */
export const parseJSONL = <T>(content: string): T[] => {
  const lines = content.trim().split('\n');
  return lines
    .filter((line) => line.trim() !== '')
    .map((line) => JSON.parse(line) as T);
};

/**
 * Load and parse a JSONL file from a given path
 * This is typically used with Vite's import.meta.glob or fetch
 * @param path URL or path to the JSONL file
 * @returns Promise resolving to array of parsed objects
 */
export const loadJSONL = async <T>(path: string): Promise<T[]> => {
  const response = await fetch(path);
  const text = await response.text();
  return parseJSONL<T>(text);
};
