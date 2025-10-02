import { NextApiRequest, NextApiResponse } from 'next';
import { deleteFromS3 } from '../../lib/s3';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'DELETE') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { key } = req.query;
  if (!key || typeof key !== 'string') {
    return res.status(400).json({ error: 'Key is required' });
  }

  const bucket = process.env.S3_BUCKET!;

  try {
    await deleteFromS3(bucket, key);
    res.status(200).json({ message: 'Deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Delete failed' });
  }
}
