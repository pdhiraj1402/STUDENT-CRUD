const {body} = require('express-validator');

const validateCreateStudent = [
    body('firstname')
    .notEmpty()
    .withMessage('First name is required'),

    body('lastname')    
    .optional(),

    body('phone')
    .notEmpty()
    .withMessage('Phone No is required')
    .isNumeric()
    .withMessage('Phone No Should be Numeric')
    .isLength({min: 10, max: 10})
    .withMessage('Phone No must be of length 10 Numbers'),

    body('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Must be a valid email'),

    body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({min: 6, max: 15})
    .withMessage('Password must be at least 6 characters long')
];

const validateUpdateStudent = [
    body('firstname')
    .notEmpty()
    .withMessage('First name is required'),

    body('lastname')    
    .optional(),

    body('phone')
    .notEmpty()
    .withMessage('Phone No is required')
    .isNumeric()
    .withMessage('Phone No Should be Numeric')
    .isLength({min: 10, max: 10})
    .withMessage('Phone No must be of length 10 Numbers'),

    body('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Must be a valid email'),

    body('password')
    .optional({ checkFalsy: true })
    .isLength({min: 6, max: 15})
    .withMessage('Password must be at least 6 characters long')
];

module.exports = {
    validateCreateStudent, 
    validateUpdateStudent 
}; 