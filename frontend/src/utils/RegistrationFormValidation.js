import validator from 'validator';

export function validateField(name, value) {
    switch (name) {
        case "firstName":
        case "lastName":
            if (!value?.trim()) return "This Field is required";
            if (value.trim().length < 2) return 'Must be at least 2 characters';
            if (value.trim().length > 50) return 'Must be under 50 characters';

            return '';

        case "email":
            if (!value?.trim()) return "This Field is required";
            if (!validator.isEmail(value.trim())) return "Enter a valid email address";

            return '';

        case "phoneNumber":
            if (!value?.trim()) return "This Field is required";
            if (!validator.isMobilePhone(value.trim(), 'en-IN')) return 'Phone number must be valid 10 digits';

            return '';

        case "dateOfBirth":
            if (!value?.trim()) return "This Field is required";
            if (!validator.isDate(value.trim(), {
                format: "YYYY-MM-DD",
                strictMode: true,
            })) return "Enter a valid Date in specific format";

            const dob = new Date(value);
            const today = new Date();

            if (dob >= today) return "Date of birth must be in the past"

            const minAge = new Date();
            minAge.setFullYear(minAge.getFullYear() - 18);
            if (dob > minAge) return "You must be at least 18 years old";

            return "";

        case "aadhaarId":
            if (!value?.trim()) return "This Field is required";
            if (!validator.isNumeric(value.trim())) return "AadhaarId must be numeric digits";
            if (value.trim().length != 12) return "Aadhaar Id must be 12 digits"

            return ""

        case "address":
        case "city":
            if (!value?.trim()) return "This Field is required";
            return "";

        case "state":
            if (!value?.trim()) return 'Please select a state'
            return '';

        case "country":
            return "";

        case "postalCode":
            if (!value?.trim()) return "This Field is required";
            if (!validator.isNumeric(value.trim())) return "Postal Code must be numeric digits";
            if (value.trim().length != 6) return "Postal Code must be 6 digits"

            return ""

        case "intendedAccountType":
            if (!value) return 'Please select an account type';
            return '';

        default:
            return '';

    }
}


export function validateForm(formValues) {
    const errors = {};
    Object.keys(formValues).forEach((field) => {
        const error = validateField(field, formValues[field], formValues);
        if (error) errors[field] = error;
    });
    return errors;
}