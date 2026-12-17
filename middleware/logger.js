// One line per finished request: method, path, status, time. Never the body or the headers,
// because those hold passwords and tokens.
export function logger(req, res, next) {
  const start = performance.now();
  const path = req.originalUrl.split("?")[0];
  res.on("finish", () => {
    console.log(
      `${req.method} ${path} ${res.statusCode} ${Math.round(performance.now() - start)}ms`,
    );
  });
  next();
}
