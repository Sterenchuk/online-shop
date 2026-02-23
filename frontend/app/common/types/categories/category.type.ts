export type Category = {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string;
  isValidated: boolean;
  parentId?: string;
  children?: Category[];
};
