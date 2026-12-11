import { generateRandomEmail } from '../utils/random-data'

type userData = {
  firstName: string
  lastName: string
  email: string
  password: string
  agree?:string
  newsletter?:string
}

export const validUserData: userData = {
  firstName: 'John',
  lastName: 'Doe',
  email: generateRandomEmail(),
  password: 'password123',
}

export const invalidUserData: userData = {
  firstName: '',
  lastName: '',
  email: 'invalid-email',
  password: 'pass',
}
