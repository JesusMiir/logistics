export function validateResource(schema) {
  return (req, res, next) => {
    const result = schema.safeParse({
      body: req.body,
      query: req.query,
      params: req.params
    });
    if (!result.success) {
      return res.status(400).json({ success: false, error: result.error.flatten() });
    }
    next();
  };
}

