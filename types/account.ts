export interface LabelObj {
  text: string;
}

export type AccountType = 'LDAP' | 'Локальная';

export interface Account {
  id: number;
  labels: LabelObj[];
  type: AccountType;
  login: string;
  password: string | null;
}
