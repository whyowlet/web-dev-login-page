export interface Credentials {
  login: string;
  password: string;
}

export interface SavedLogin {
  login: string;
  persistent: boolean;
}

export type MessageType = 'error' | 'success' | '';
