import { currentUser, endpoint } from '../server/auth.js';
export default endpoint(['GET'], async (req, res) => res.json({ user: await currentUser(req) }));
