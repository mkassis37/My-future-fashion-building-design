export type ProjectKind = 'building' | 'fashion';
export interface DesignProject {
  id: string;
  name: string;
  kind: ProjectKind;
  createdAt: number;
  updatedAt: number;
  data: unknown;
}