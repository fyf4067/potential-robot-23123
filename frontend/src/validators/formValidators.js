export const formValidators = {
    notEmptyValidator: {
        validate: (value) => {
            return value.trim().length > 0;
        },
        message: "The field cannot be empty"
    },
    telephoneValidator: {
        validate: (value) => {
            return value.trim().length === 9 && /^\d+$/.test(value);
        },
        message: "The telephone number must be 9 digits long and contain only numbers"
    },
    notNoneTypeValidator: {
        validate: (value) => {
            return value !== "None";
        },
        message: "Please, select a type"
    },
    validPhoneNumberValidator: {
        validate: (value) => {
            return value.trim().length === 9 && /^\d+$/.test(value);
        },
        message: "The phone number must be 9 digits long and contain only numbers"
    },
    validPassword: {
        validate: (value) => {
            return value.trim().length >= 4 && value.trim().length <= 20 && /^(?=.*[0-9])(?=.*[a-zA-Z]).+$/.test(value);
        },
        message: "The password must contain 4-20 characters and a number"
    },
    numberInRangeValidator: {
        validate: (value) => {
            return value >= 2 && value <= 5;
        },
        message: "The number of players must be between 2 and 5"
    },
    optionalPasswordValidator: {
         validate: (value) => {
            if (!value || value.trim() === "") return true;
        },
        message: "Password can be empty or can be 'A'"
    }
}