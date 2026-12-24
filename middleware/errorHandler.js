export default function errorHandler(err, req, res, next) {
    if (res.headersSent) return next(err);

    const status = err.status || err.statusCode || 500;

    if (status >= 500) {
        console.error(err);
    }

    res.status(status).json({
        error: status === 400 ? 'Bad Request'
            : status === 404 ? 'Not Found'
            : status === 409 ? 'Conflict'
            : 'Internal Server Error',
        message: status >= 500 ? 'Internal Server Error' : err.message,
        requestId: req.requestId
    });
}