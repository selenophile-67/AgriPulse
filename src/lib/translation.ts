import { z } from 'zod';

export const translationLanguages = [
  { code: 'en', name: 'English', native: 'English', script: 'Latin' },
  { code: 'as', name: 'Assamese', native: 'অসমীয়া', script: 'Assamese' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', script: 'Bengali' },
  { code: 'brx', name: 'Bodo', native: 'बड़ो', script: 'Devanagari' },
  { code: 'doi', name: 'Dogri', native: 'डोगरी', script: 'Devanagari' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', script: 'Gujarati' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', script: 'Devanagari' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', script: 'Kannada' },
  { code: 'ks', name: 'Kashmiri', native: 'کٲشُر', script: 'Perso-Arabic' },
  { code: 'kok', name: 'Konkani', native: 'कोंकणी', script: 'Devanagari' },
  { code: 'mai', name: 'Maithili', native: 'मैथिली', script: 'Devanagari' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', script: 'Malayalam' },
  { code: 'mni', name: 'Manipuri (Meitei)', native: 'ꯃꯤꯇꯩꯂꯣꯟ', script: 'Meitei Mayek' },
  { code: 'mr', name: 'Marathi', native: 'मराठी', script: 'Devanagari' },
  { code: 'ne', name: 'Nepali', native: 'नेपाली', script: 'Devanagari' },
  { code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ', script: 'Odia' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', script: 'Gurmukhi' },
  { code: 'sa', name: 'Sanskrit', native: 'संस्कृतम्', script: 'Devanagari' },
  { code: 'sat', name: 'Santali', native: 'ᱥᱟᱱᱛᱟᱲᱤ', script: 'Ol Chiki' },
  { code: 'sd', name: 'Sindhi', native: 'سنڌي', script: 'Perso-Arabic' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', script: 'Tamil' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', script: 'Telugu' },
  { code: 'ur', name: 'Urdu', native: 'اردو', script: 'Perso-Arabic' },
] as const;

export const translationSchema = z.object({
  text: z.string().trim().min(1).max(3000),
  source: z.string().refine(code => code === 'auto' || translationLanguages.some(l => l.code === code), 'Unsupported source language'),
  target: z.string().refine(code => translationLanguages.some(l => l.code === code), 'Unsupported target language'),
});
export function translationLanguage(code: string) { return translationLanguages.find(l => l.code === code); }