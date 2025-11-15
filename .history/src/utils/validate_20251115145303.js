export function isValidEmailAndPassword(email, password)    {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isEmailValid = emailRegex.test(email);
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    const isPasswordValid = passwordRegex.test(password);
    if(!isEmailValid) return "Email is not valid.";
    if(!isPasswordValid) return "Password must be at least 8 characters long and include at least one letter and one number.";
    return null;
}