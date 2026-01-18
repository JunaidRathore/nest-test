export class Portfolio {
  id: number;
  title: string;
  description: string;
  imageUrl?: string;
  technologies: string[];
  projectUrl?: string;
  githubUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}
