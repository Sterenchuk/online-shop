import slugify from 'slugify';

export function createSlugFromName(name: string): string {
  return slugify(name, {
    lower: true,
    strict: true,
    trim: true,
  });
}
