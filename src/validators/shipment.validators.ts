import { body, ValidationChain } from 'express-validator'


export const senderValidation = [

    body('sender.name')
        .isString().withMessage("Sender name must be a string")
        .notEmpty().withMessage("Sender name is required")
        .trim()
        .isLength({min: 2, max: 100}).withMessage("Sender name must be between 2 and 100 characters"),
    body('sender.email')
        .notEmpty().withMessage("Sender email is required")
        .isEmail().withMessage("Sender email must be a valid email address")
        .normalizeEmail().withMessage("Must be a valid email address"),
    body('sender.phone')
        .notEmpty().withMessage("Sender phone is required")
        .matches(/^[0-9]{3}-[0-9]{3}-[0-9]{4}$/).withMessage("Phone number must be in the format XXX-XXX-XXXX"),
    body('sender.address.street')
        .notEmpty().withMessage("Street address is required")
        .isString().withMessage("Street address must be a string")
        .isLength({min: 5, max: 200}).withMessage("Street address must be between 5 and 200 characters"),
    body('sender.address.city')
        .notEmpty().withMessage("City is required")
        .isString().withMessage("City must be a string")
        .isLength({min: 2, max:100}).withMessage("City must be between 2 and 100 characters"),
    body('sender.address.state')
        .notEmpty().withMessage("State is required")
        .withMessage("State is required").withMessage("State must be a valid 2-letter code")
        .matches(/^[A-Z][A-Z]$/).withMessage("State must be a valid 2-letter code"),
    body('sender.address.zip')
        .notEmpty().withMessage("Zip code is required")
        .matches(/^\\d{5}(?:[-\\s]?\\d{4})?$/).withMessage("Zip code must be a valid 5-digit or 9-digit code")
];

export const recipientValidation = [
    body('recipient.name')
        .isString().withMessage("Recipient name must be a string")
        .notEmpty()
        .withMessage("Recipient name is required")
        .trim().isLength({min: 2, max: 100}).withMessage("Recipient name must be between 2 and 100 characters"),
    body('recipient.email')
        .notEmpty().withMessage("Recipient email is required")
        .isEmail().withMessage("Recipient email must be a valid email address")
        .normalizeEmail(),
    body('recipient.phone')
        .notEmpty().withMessage("Recipient phone is required")
        .matches(/^[0-9]{3}-[0-9]{3}-[0-9]{4}$/).withMessage("Phone number must be in the format XXX-XXX-XXXX"),
    body('recipient.address.street')
        .notEmpty().withMessage("Street address is required")
        .isString().withMessage("Street address must be a string")
        .isLength({min: 5, max: 200}).withMessage("Street address must be between 5 and 200 characters"),
    body('recipient.address.city')
        .notEmpty().withMessage("City is required")
        .isString().withMessage("City must be a string")
        .isLength({min: 2, max:100}).withMessage("City must be between 2 and 100 characters")   ,
    body('recipient.address.state')
        .notEmpty().withMessage("State is required")
        .matches(/^[A-Z][A-Z]$/).withMessage("State must be a valid 2-letter code"),
    body('recipient.address.zip')
        .notEmpty().withMessage("Zip code is required")
        .matches(/^\d{5}(-\d{4})?$/).withMessage("Zip code must be a valid 5-digit or 9-digit code")
];

export const packageValidation = [
    body('package.weight')
        .notEmpty().withMessage("Package weight is required")
        .isInt({min: 1, max: 70}).withMessage("Package weight must be an integer between 1 and 70"),
    body('package.dimensions.length')
        .notEmpty().withMessage("Package length is required")
        .isInt({min: 1, max: 108}).withMessage("Package length must be an integer between 1 and 108"),
    body('package.dimensions.width')
        .notEmpty().withMessage("Package width is required")
        .isInt({min: 1, max: 108}).withMessage("Package width must be an integer between 1 and 108"), 
    body('package.dimensions.height')
        .notEmpty().withMessage("Package height is required")
        .isInt({min: 1, max: 108}).withMessage("Package height must be an integer between 1 and 108"), 
    body('package.description')
        .notEmpty().withMessage("Package description is required")
        .isString().withMessage("Package description must be a string")
        .isLength({min:3, max: 500}).withMessage("Package description must be between 3 and 500 characters")
]

export const optionsValidation = [
    body('options.priority')
        .notEmpty().withMessage("Priority is required")
        .isIn(["standard", "express", "overnight"]).withMessage("Priority must be one of 'standard', 'express', or 'overnight'"),
    body('options.signature')
        .notEmpty().withMessage("Signature option is required")
        .custom((value) => {
            if (typeof value !== 'boolean') {
                throw new Error("Signature must be a boolean value");
            }
            return true;
        }),
    body('options.insurance.required')
        .notEmpty().withMessage("Insurance required option is required")
        .custom((value) => {
            if (typeof value !== 'boolean') {
                throw new Error("Insurance required must be a boolean value");
            }
            return true;
        }),
    body('options.insurance.value')
        .if((_, { req }) => req.body.options?.insurance?.required === true)
        .notEmpty().withMessage("Insurance value is required when insurance is required")
        .bail()
        .isInt({min: 1, max: 50000}).withMessage("Insurance value must be an integer between 1 and 50000"),
    body('options.fragile')
        .notEmpty().withMessage("Fragile option is required")
        .bail()
        .custom((value) => {
            if (typeof value !== 'boolean') {
                throw new Error("Fragile must be a boolean value");
            }
            return true;
        }),
    body('options.specialInstructions').optional()
        .isString().withMessage("Special instructions must be a string")
        .isLength({max: 300}).withMessage("Special instructions must be at most 300 characters")
]