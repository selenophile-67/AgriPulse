import { describe, expect, it } from 'vitest';
import { translationLanguages, translationSchema } from '@/lib/translation';

describe('Translator language coverage', () => {
  it('includes English and exactly the 22 scheduled Indian languages', () => {
    expect(translationLanguages.map(l => l.code).sort()).toEqual(['en', 'as', 'bn', 'brx', 'doi', 'gu', 'hi', 'kn', 'ks', 'kok', 'mai', 'ml', 'mni', 'mr', 'ne', 'or', 'pa', 'sa', 'sat', 'sd', 'ta', 'te', 'ur'].sort());
  });
  it('accepts every supported language as both source and target', () => {
    for (const language of translationLanguages) expect(translationSchema.safeParse({ text: 'Farm water', source: language.code, target: language.code }).success).toBe(true);
  });
  it('rejects unsupported language codes', () => {
    expect(translationSchema.safeParse({ text: 'Hello', source: 'xx', target: 'hi' }).success).toBe(false);
    expect(translationSchema.safeParse({ text: 'Hello', source: 'en', target: 'auto' }).success).toBe(false);
  });
  it('accepts automatic source detection', () => {
    expect(translationSchema.safeParse({ text: 'नमस्ते', source: 'auto', target: 'en' }).success).toBe(true);
  });
  it('rejects blank input and bounds text to 3000 characters', () => {
    expect(translationSchema.safeParse({ text: '  ', source: 'en', target: 'hi' }).success).toBe(false);
    expect(translationSchema.safeParse({ text: 'a'.repeat(3000), source: 'en', target: 'hi' }).success).toBe(true);
    expect(translationSchema.safeParse({ text: 'a'.repeat(3001), source: 'en', target: 'hi' }).success).toBe(false);
  });
});