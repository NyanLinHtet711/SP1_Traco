module.exports = function responseJson(status, data, res, message) {
  return res.status(status).json({
    data: data,
    message: message,
  });
};
