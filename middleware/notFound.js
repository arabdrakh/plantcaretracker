export function methodNotAllowed(req, res) {
    const collection = req.path === '/';

    const known = collection || /^\/[^/]+$/.test(req.path);

    if (!known) {
        return res.status(404).json({
            error: 'Not Found',
            message: 'API route does not exist',
            requestId: req.requestId
        });
    }

    res.set('Allow', collection
        ? 'GET, POST'
        : 'GET, PUT, PATCH, DELETE'
    );

    res.status(405).json({
        error: 'Method Not Allowed',
        requestId: req.requestId
    });
}

export function notFound(req, res) {
    res.status(404).json({
        error: 'Not Found',
        message: 'Route does not exist',
        requestId: req.requestId
    });
}