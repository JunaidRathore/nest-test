export class CreatePortfolioDto {
  title: string;
  description: string;
  imageUrl?: string;
  technologies: string[];
  projectUrl?: string;
  githubUrl?: string;
}
