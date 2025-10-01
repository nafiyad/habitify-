import Joi from 'joi';

// User registration validation
export const registerSchema = Joi.object({
  name: Joi.string()
    .min(3)
    .max(50)
    .required()
    .messages({
      'string.min': 'Name must be at least 3 characters',
      'string.max': 'Name cannot exceed 50 characters',
      'any.required': 'Name is required'
    }),
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required'
    }),
  password: Joi.string()
    .min(8)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .required()
    .messages({
      'string.min': 'Password must be at least 8 characters',
      'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, and one number',
      'any.required': 'Password is required'
    })
});

// User login validation
export const loginSchema = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Please provide a valid email address',
      'any.required': 'Email is required'
    }),
  password: Joi.string()
    .required()
    .messages({
      'any.required': 'Password is required'
    })
});

// Habit creation validation
export const habitSchema = Joi.object({
  title: Joi.string()
    .min(1)
    .max(100)
    .required()
    .messages({
      'string.min': 'Title must be at least 1 character',
      'string.max': 'Title cannot exceed 100 characters',
      'any.required': 'Title is required'
    }),
  frequency: Joi.string()
    .valid('daily', 'weekly')
    .default('daily')
    .messages({
      'any.only': 'Frequency must be either daily or weekly'
    }),
  category: Joi.string()
    .valid('health', 'productivity', 'learning', 'mindfulness', 'social', 'finance', 'other')
    .default('other')
    .messages({
      'any.only': 'Category must be one of: health, productivity, learning, mindfulness, social, finance, other'
    }),
  color: Joi.string()
    .pattern(/^#[0-9A-Fa-f]{6}$/)
    .default('#0ea5e9')
    .messages({
      'string.pattern.base': 'Color must be a valid hex color (e.g., #0ea5e9)'
    }),
  emoji: Joi.string()
    .max(10)
    .default('🎯')
    .messages({
      'string.max': 'Emoji must not exceed 10 characters'
    })
});

// Habit update validation
export const habitUpdateSchema = Joi.object({
  title: Joi.string()
    .min(1)
    .max(100)
    .messages({
      'string.min': 'Title must be at least 1 character',
      'string.max': 'Title cannot exceed 100 characters'
    }),
  frequency: Joi.string()
    .valid('daily', 'weekly')
    .messages({
      'any.only': 'Frequency must be either daily or weekly'
    }),
  category: Joi.string()
    .valid('health', 'productivity', 'learning', 'mindfulness', 'social', 'finance', 'other')
    .messages({
      'any.only': 'Category must be one of: health, productivity, learning, mindfulness, social, finance, other'
    }),
  color: Joi.string()
    .pattern(/^#[0-9A-Fa-f]{6}$/)
    .messages({
      'string.pattern.base': 'Color must be a valid hex color (e.g., #0ea5e9)'
    }),
  emoji: Joi.string()
    .max(10)
    .messages({
      'string.max': 'Emoji must not exceed 10 characters'
    })
}).min(1); // At least one field must be present

// Validation middleware
export const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    
    if (error) {
      const errors = error.details.map(detail => detail.message);
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors
      });
    }
    
    next();
  };
};
