const Joi = require("joi");

const recordSchema = Joi.object({
  amount: Joi.number().positive().required(),
  category: Joi.string().required(),
  type: Joi.string().valid("income", "expense").required(),
  date: Joi.date().optional(),
  notes: Joi.string().allow("").optional(),
});

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message,
    });
  }

  next();
};

module.exports = { recordSchema, validate };