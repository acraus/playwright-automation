import { randomUUID } from 'node:crypto';

export function newTestUser() {
  return {
    name: 'Alex Playwright',
    email: `pw-${randomUUID()}@example.com`,
    password: 'PracticeOnly!123',
    title: 'Mr',
    birth_date: '15', birth_month: '6', birth_year: '1995',
    firstname: 'Alex', lastname: 'Tester', company: 'Practice Company',
    address1: '123 Test Street', address2: 'Apartment 2',
    country: 'Canada', state: 'Ontario', city: 'Toronto',
    zipcode: 'M5V 1A1', mobile_number: '4165550100',
  };
}

export type TestUser = ReturnType<typeof newTestUser>;
