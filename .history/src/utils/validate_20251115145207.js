export function isValidEmailAndPassword(email, password)    {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isEmailValid = emailRegex.test(email);
    const pass
    const isPasswordValid = password.length >= 6;
    if()