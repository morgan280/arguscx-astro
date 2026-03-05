import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createServer } from 'http';
import app from '../server/index.ts';

export default function handler(req: VercelRequest, res: VercelResponse) {
  return app(req, res);
}
