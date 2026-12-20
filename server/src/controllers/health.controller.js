// Controller: handles the HTTP request and response for the health check.
// Controllers should stay thin; real business logic will live in services.
export function getHealth(req, res) {
  res.status(200).json({
    success: true,
    data: {
      status: 'ok',
      service: 'crocuscrochet-api',
      timestamp: new Date().toISOString(),
    },
    meta: {},
  });
}