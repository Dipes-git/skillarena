export function errorHandler(err, req, res, next) {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in the request body" });
  }

  if (err.name === "MulterError") {
    const message =
      err.code === "LIMIT_FILE_SIZE"
        ? "Uploaded file exceeds the maximum allowed size"
        : err.message || "Invalid file upload";
    return res.status(400).json({ message });
  }

  if (err.code === "23505") {
    return res.status(409).json({ message: "Record already exists" });
  }

  const statusCode = err.statusCode || err.status || 500;
  if (statusCode >= 500) {
    console.error(err);
  }

  return res.status(statusCode).json({
    message: statusCode < 500 ? err.message : "Something went wrong on the server",
  });
}
