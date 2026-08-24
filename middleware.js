// Vercel Edge Middleware — HTTP Basic Auth password wall.
// Runs on Vercel's free tier at no cost. Blocks every request until the
// correct username/password (set as Environment Variables in the Vercel
// dashboard) is supplied via the browser's native login prompt.

export const config = {
  matcher: '/:path*',
};

export default function middleware(req) {
  const authHeader = req.headers.get('authorization');

  if (authHeader) {
    const [scheme, encoded] = authHeader.split(' ');
    if (scheme === 'Basic' && encoded) {
      const decoded = atob(encoded);
      const sep = decoded.indexOf(':');
      const user = decoded.substring(0, sep);
      const pass = decoded.substring(sep + 1);

      const expectedUser = process.env.BASIC_AUTH_USER;
      const expectedPass = process.env.BASIC_AUTH_PASS;

      if (expectedUser && expectedPass && user === expectedUser && pass === expectedPass) {
        return; // credentials correct — let the request through
      }
    }
  }

  return new Response('Authentication required', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="FORGE Tracker"',
    },
  });
}
