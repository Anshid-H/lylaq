import { registerSchema } from '../validators/userValidation.js';
import { createUser } from '../services/userService.js';

export const registerUser = async (req, res, next) => {
  try {
    // Validate input
    const parsedData = registerSchema.parse(req.body);

    // Delegate creation to service layer
    const user = await createUser(parsedData);

    res.status(201).json({
      message: 'User registered successfully',
      user,
    });
  } catch (error) {
    if (error.name === 'ZodError') {
      return res.status(400).json({
        message: 'Validation failed',
        errors: error.errors.map((err) => err.message),
      });
    }

    next(error);
  }
};
