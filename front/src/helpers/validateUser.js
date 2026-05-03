const validateUser = ({ name, email, birthdate, nDni, username, password, confirmPassword }) => {
    const errors = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    const upperCaseRegex = /[A-Z]/;
    const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;

    if (!name) {
        errors.name = "El nombre es obligatorio";
    } else if (name.length < 4 || name.length > 50) {
        errors.name = "El nombre debe tener entre 4 y 50 caracteres";
    }

    if (!email) {
        errors.email = "El email es obligatorio";
    } else if (!emailRegex.test(email)) {
        errors.email = "Formato inválido (ejemplo@correo.com)";
    }

    if (!birthdate) {
        errors.birthdate = "La fecha es obligatoria";
    } else if (!dateRegex.test(birthdate)) {
        errors.birthdate = "El formato debe ser AAAA-MM-DD";
    } else {
        const [year, month, day] = birthdate.split("-").map(Number);
        
        // Validación de existencia real (Mes 1-12 y Días 1-31)
        if (month < 1 || month > 12) {
            errors.birthdate = "El mes debe estar entre 01 y 12";
        } else {
            const dateCheck = new Date(year, month - 1, day);
            if (dateCheck.getFullYear() !== year || dateCheck.getMonth() !== month - 1 || dateCheck.getDate() !== day) {
                errors.birthdate = "La fecha ingresada no existe (ej. 31 de febrero)";
            } else {
                // Validación de edad (16 años)
                const today = new Date();
                let age = today.getFullYear() - year;
                const monthDiff = today.getMonth() - (month - 1);
                if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < day)) {
                    age--;
                }
                if (age < 16) {
                    errors.birthdate = "Debes ser mayor de 16 años";
                }
            }
        }
    }

    if (!nDni) {
        errors.nDni = "El DNI es obligatorio";
    } else if (isNaN(Number(nDni)) || Number(nDni) < 0) {
        errors.nDni = "El DNI debe ser un número positivo";
    } else if (String(nDni).length < 7) {
        errors.nDni = "El DNI debe tener al menos 7 dígitos";
    }

    if (!username) {
        errors.username = "El usuario es obligatorio";
    } else if (!upperCaseRegex.test(username)) {
        errors.username = "Debe contener al menos una mayúscula";
    }

    if (!password) {
        errors.password = "La contraseña es obligatoria";
    } else if (password.length < 6) {
        errors.password = "Mínimo 6 caracteres";
    } else if (!upperCaseRegex.test(password)) {
        errors.password = "Debe incluir una mayúscula";
    } else if (!specialCharRegex.test(password)) {
        errors.password = "Debe incluir un carácter especial";
    }

    if (confirmPassword !== password) {
        errors.confirmPassword = "Las contraseñas no coinciden";
    }

    return errors;
};

console.log(validateUser({
    "name": "Homero Simpson",
    "email": "homero@springfield.com",
    "birthdate": "1956-05-12",
    "nDni": "12345678",
    "username": "Homer1234,",
    "password": "Password123.",
    "confirmPassword":"Password123.",
}));

export default validateUser;