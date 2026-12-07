export interface Note {
  id: number;
  title: string;
  body: string | null;
  archived: boolean;
  tagIds?: number[];
}

export interface Tag {
  id: number;
  name: string;
}
