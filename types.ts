
export interface TeamMember {
  name: string;
  role: string;
  imageUrl: string;
  link?: string;
  status?: 'Activo' | 'Inactivo';
  imagePosition?: string;
}

export interface Cluster {
  slug: string;
  name:string;
  description: string;
  leader: TeamMember;
  workLines: {
    title: string;
    content: string;
  }[];
  imageUrl: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  clusterSlugs: string[];
  year: number | string;
  type: 'Interno' | 'Externo' | 'N/A';
  scope: 'Público' | 'Privado' | 'Mixta' | 'N/A';
  company: string;
  principalInvestigator: string;
  coInvestigators: string[];
}