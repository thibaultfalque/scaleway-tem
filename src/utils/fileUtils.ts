import { promises as fs } from 'fs';

/**
 * Reads a file and converts it to a Base64 string.
 * @param filePath The path to the file.
 * @returns A Promise that resolves to the Base64 string.
 */
export async function fileToBase64(filePath: string): Promise<string> {
  try {
    const fileBuffer = await fs.readFile(filePath);
    return fileBuffer.toString('base64');
  } catch (error) {
    throw new Error(`Failed to read file at ${filePath}: ${error}`);
  }
}
