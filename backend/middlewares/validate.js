import { ZodError } from "zod";

export function validateBody(schema) {
  return (req, res, next) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        return res
          .status(400)
          .json({ error: "ValidationError", details: err.flatten() });
      }
      next(err);
    }
  };
}

export function validateQuery(schema) {
  return (req, res, next) => {
    try {
      const parsed = schema.parse(req.query);
      res.locals.validatedQuery = parsed;
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        return res
          .status(400)
          .json({ error: "ValidationError", details: err.flatten() });
      }
      next(err);
    }
  };
}

export function validateObjectIdParams(...paramNames) {
  return (req, res, next) => {
    try {
      const isValid = (v) => typeof v === "string" && /^[a-f\d]{24}$/i.test(v);
      for (const p of paramNames) {
        const val = req.params[p];
        if (!isValid(val))
          return res.status(400).json({ error: `Invalid id for ${p}` });
      }
      next();
    } catch (err) {
      next(err);
    }
  };
}
