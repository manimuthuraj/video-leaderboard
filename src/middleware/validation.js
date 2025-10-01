import { param, body, header, query, validationResult } from 'express-validator';


export function validate(validations) {
  return async (req, res, next) => {
    const validationChains = typeof validations === "function" ? validations() : validations;
    try {
      await Promise.all(validationChains.map((vs) => vs.run(req)));
      const errors = validationResult(req);
      if (errors.isEmpty()) {
        next();
        return;
      }

      const errs = errors.array().reduce((acc, err) => {
        return { ...acc, [err.type]: err.msg };
      }, {});

      const error = Object.values(errs)
        .map((a) => a.trim())
        .join(", ");

      res.status(422).json({
        message: `Invalid Input`,
        error,
        errors: [errs],
      });
    } catch (error) {
      res.status(422).json({
        message: `Invalid Input`,
        error,
      });
    }
  };
};

export const getVideoValidation = [param('id').isInt({ min: 1 }).withMessage('id must be a positive integer').toInt()]

export const leaderboardValidation = [
  query('page').optional().isInt({ min: 1 }).toInt().withMessage('Invalid page'),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt().withMessage('invalid limit min:1 max:100'),
  query('name').optional().isString().trim().isLength({ min: 1 }).withMessage('invalid name'),
  query('gender').optional().isIn(['male', 'female', 'other']).withMessage('invalid gender wants to be one of male, female, other'),
  query('department').optional().isString().trim().isLength({ min: 1 }),
]

export const videoSubmitValidation = [
  header('x-user-email').isEmail().withMessage('x-user-email must be a valid email'),
  body('videoId').isInt({ min: 1 }).withMessage('videoId must be a positive integer').toInt(),
]