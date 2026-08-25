// Vercel Edge Middleware — HTTP Basic Auth password wall.
// Runs on Vercel's free tier at no cost. Supports MULTIPLE accounts — set
// one Environment Variable (AUTH_USERS) in the Vercel dashboard containing
// comma-separated "username:password" pairs, e.g.:
//   you:yourpassword,friend1:theirpassword,friend2:anotherpassword
// Each person gets their own login, but since the app's data lives in each
// phone's local storage, everyone's logs stay separate automatically —
// this only controls who can open the site.

export const config = {
  matcher: '/:path*',
};

function parseUsers(raw) {
  if (!raw) return {};
  const map = {};
  raw.split(',').forEach(pair => {
    const idx = pair.indexOf(':');
    if (idx === -1) return;
    const user = pair.substring(0, idx).trim();
    const pass = pair.substring(idx + 1).trim();
    if (user && pass) map[user] = pass;
  });
  return map;
}

export default function middleware(req) {
  const authHeader = req.headers.get('authorization');
  const users = parseUsers(process.env.AUTH_USERS);

  if (authHeader) {
    const [scheme, encoded] = authHeader.split(' ');
    if (scheme === 'Basic' && encoded) {
      const decoded = atob(encoded);
      const sep = decoded.indexOf(':');
      const user = decoded.substring(0, sep);
      const pass = decoded.substring(sep + 1);

      if (users[user] && users[user] === pass) {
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
