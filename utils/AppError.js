class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true; // 标记这是可预见的业务错误

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;