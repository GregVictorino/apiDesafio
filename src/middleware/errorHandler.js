function errorHandler(err, _req, res, _next) {
  if (err?.statusCode) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  return res.status(500).json({
    message: "Erro interno no servidor."
  });
}

module.exports = errorHandler;
