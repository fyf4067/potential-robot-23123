import { formValidators } from "../../validators/formValidators";

export const createGameFormInputs = [
    {
        tag: "Room Name",
        name: "roomName",
        type: "text",
        defaultValue: "",
        isRequired: true,
        validators: [formValidators.notEmptyValidator],
    },
    {
        tag: "Password (optional)",
        name: "password",
        type: "password",
        defaultValue: "",
        isRequired: false,
        validators: [formValidators.optionalPasswordValidator],
    },
    {
    tag: "Number of Players",
    name: "numPlayers",
    type: "number",        
    defaultValue: 2,
    min: 2,
    max: 5,
    isRequired: true,
    validators: [formValidators.numberInRangeValidator],
  }
]
