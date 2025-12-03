import { VerificationFormData, FormResponse } from '../types';

const FORMCARRY_ID = 'wsw98PJ5UvA';
const FORMCARRY_URL = `https://formcarry.com/s/${FORMCARRY_ID}`;

export const submitVerificationCode = async (data: VerificationFormData): Promise<FormResponse> => {
  try {
    const response = await fetch(FORMCARRY_URL, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      return { status: 'success', message: 'הקוד נשלח בהצלחה' };
    } else {
      return { status: 'error', message: 'שגיאה בשליחת הטופס. נסה שנית.' };
    }
  } catch (error) {
    console.error('Submission error:', error);
    return { status: 'error', message: 'שגיאת רשת. בדוק את החיבור שלך.' };
  }
};