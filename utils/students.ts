// Test data for the DemoQA Practice Form.
// The page file only imports the types from here - never the data.

export type Gender = 'Male' | 'Female' | 'Other';
export type Hobby = 'Sports' | 'Reading' | 'Music';

export interface StudentData {
  firstName: string;
  lastName: string;
  email: string;
  gender: Gender;
  mobile: string; // must be exactly 10 digits
  dob: { day: number; month: string; year: number }; // month = full name, e.g. 'December'
  subjects: string[];
  hobbies: Hobby[];
//   picture?: { name: string; mimeType: string; buffer: Buffer };
  address: string;
  state: string;
  city: string;
}

export const students = {
  valid: {
    firstName: 'firsttest',
    lastName: 'LastTest',
    email: 'exampletest@test.com',
    gender: 'Male',
    mobile: '1234567890',
    dob: { day: 16, month: 'December', year: 2000 },
    subjects: ['English'],
    hobbies: ['Sports'],
    address: 'Tester address',
    state: 'Uttar Pradesh',
    city: 'Lucknow',
  } satisfies StudentData,
};

// Variants built from the valid student, for negative tests
export const invalidStudents = {
  shortMobile: { ...students.valid, mobile: '123456789' } satisfies StudentData,
};

/** Date of birth as shown in the results popup, e.g. "16 December,2000". */
export function dobAsShown(dob: StudentData['dob']): string {
  return `${String(dob.day).padStart(2, '0')} ${dob.month},${dob.year}`;
}
