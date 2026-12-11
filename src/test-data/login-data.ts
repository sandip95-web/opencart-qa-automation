type loginUserData = {
  email: string
  password: string
}

export const validLoginUserData: loginUserData = {
  email: 'sandy116@gmail.com',
  password: 'sandy@123',
}

export const invalidLoginUserData: loginUserData = {
  email: 'invalid-email',
  password: 'wrongpassword',
}
