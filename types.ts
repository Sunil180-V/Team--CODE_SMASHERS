
export type ProjectType = 'text' | 'image' | 'video' | 'audio' | 'code' | 'app';

export interface Project {
  id: string;
  title: string;
  type: ProjectType;
  content: any;
  createdAt: number;
  author: string;
  status: 'draft' | 'published';
}

export interface User {
  name: string;
  role: string;
  avatar: string;
}

export enum CreationStep {
  DRAFT = 'draft',
  DESIGN = 'design',
  PUBLISH = 'publish'
}
