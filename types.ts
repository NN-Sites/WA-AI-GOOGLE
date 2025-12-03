export interface VerificationFormData {
  code: string;
  timestamp: string;
}

export interface FormResponse {
  status: 'success' | 'error';
  message: string;
}