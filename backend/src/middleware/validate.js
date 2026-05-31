import Joi from "joi";

const validate = (schema) => (req, res, next) => {
  for (const key of ['params', 'query', 'body']) {
    if (schema[key]) {
      const { value, error } = schema[key]
        .prefs({ errors: { label: 'key' }, abortEarly: false })
        .validate(req[key]);

      if (error) {
        const errorMessage = error.details.map((d) => d.message).join(', ');
        return res.status(400).json({ message: "Validation Error:   "+errorMessage });
      }

      if (key === 'query') {
        for (const prop of Object.keys(req.query)) {
          delete req.query[prop];
        }
        Object.assign(req.query, value);
      } else {
        req[key] = value; // assign validated values back
      }
    }
  }
  return next();
};

export default validate;
