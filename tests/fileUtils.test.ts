import { promises as fs } from 'fs';
import { fileToBase64 } from '../src/utils/fileUtils';

jest.mock('fs', () => ({
  promises: {
    readFile: jest.fn(),
  },
}));

describe('fileUtils', () => {
  it('should convert file to base64', async () => {
    const mockBuffer = Buffer.from('Hello World');
    (fs.readFile as jest.Mock).mockResolvedValue(mockBuffer);

    const result = await fileToBase64('test.txt');
    expect(result).toBe(mockBuffer.toString('base64'));
    expect(fs.readFile).toHaveBeenCalledWith('test.txt');
  });

  it('should throw error if file read fails', async () => {
    (fs.readFile as jest.Mock).mockRejectedValue(new Error('File not found'));

    await expect(fileToBase64('nonexistent.txt')).rejects.toThrow(
      'Failed to read file at nonexistent.txt: Error: File not found'
    );
  });
});
