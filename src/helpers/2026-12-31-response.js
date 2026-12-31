// Wrapper estandar de respuestas HTTP
const ok     = (res, data, msg = 'OK', code = 200) =>
  res.status(code).json({ success: true,  message: msg, data });

const created = (res, data, msg = 'Created') =>
  res.status(201).json({ success: true,  message: msg, data });

const error  = (res, msg = 'Error', code = 500, errors = null) =>
  res.status(code).json({ success: false, message: msg, ...(errors && { errors }) });

const notFound = (res, msg = 'Not found')  => error(res, msg, 404);
const badReq   = (res, msg, errors)        => error(res, msg, 400, errors);
const unauth   = (res, msg = 'Unauthorized') => error(res, msg, 401);

module.exports = { ok, created, error, notFound, badReq, unauth };
