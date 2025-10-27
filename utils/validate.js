const isEmail = (str) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str);
const isStrongPassword = (pw) => pw.length >= 8 && /[A-Za-z]/.test(pw) && /\d/.test(pw);
module.exports = { isEmail, isStrongPassword };
