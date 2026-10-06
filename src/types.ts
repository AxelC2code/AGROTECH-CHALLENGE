export interface Team {
  id: string;
  name: string;
  membersCount: number;
  maxMembers: number;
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
