export const validateBody = (schema) => {
  return (req, res, next) => {
    const errors = [];
    Object.entries(schema).forEach(([key, rules]) => {
      const value = req.body[key];
      if (rules.required && (value === undefined || value === null)) {
        errors.push(`${key} is required`);
        return;
      }
      if (value !== undefined && rules.type && typeof value !== rules.type) {
        errors.push(`${key} must be a ${rules.type}`);
      }
    });

    if (errors.length > 0) {
      res.status(400).json({ error: 'Validation failed', details: errors });
      return;
    }

    next();
  };
};
