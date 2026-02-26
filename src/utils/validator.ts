export function validateEmail(email: string) {
    return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email);
}

export function hasNumberLetter(password: string) {
    return /[a-z]/.test(password) && /[0-9]/.test(password);
}

export function hasUpperCase(password: string) {
    return /[A-Z]/.test(password);
}

export function hasSpecialCharacter(password: string) {
    return /[£$%^&*@~]/.test(password);
}