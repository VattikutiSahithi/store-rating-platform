exports.success = (res, data, message = "Success") => {
  res.json({ message, data });
};

exports.error = (res, message = "Error", status = 500) => {
  res.status(status).json({ message });
};
