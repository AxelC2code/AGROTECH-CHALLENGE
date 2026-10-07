export interface TeamMember {
  fullName: string;
  firstName?: string;
  lastName?: string;
  career: string;
  phone: string;
  instagram?: string;
  email: string;
}

export interface Team {
  id: string;
  name: string;
  membersCount: number;
  maxMembers: number;
  members?: TeamMember[];
}

export interface RegistrationFormData {
  teamName: string;
  firstName: string;
  lastName: string;
  career: string;
  phone: string;
  instagram: string;
  email: string;
}

export type ModalMode = 'create' | 'join';
