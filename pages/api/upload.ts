import { NextApiRequest, NextApiResponse } from 'next';
import formidable, { Fields, Files } from 'formidable';
import fs from 'fs/promises';
import { uploadToS3 } from '../../lib/s3';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const form = formidable({ multiples: false });

  form.parse(req, async (err: any, fields: Fields, files: Files) => {
    if (err) {
      return res.status(500).json({ error: 'Error parsing form' });
    }

    const file = files.file;
    if (!file) {
      return res.status(400).json({ error: 'No file provided' });
    }

    const key = `uploads/${Date.now()}-${file.originalFilename}`;
    const bucket = process.env.S3_BUCKET!;

    try {
      const buffer = await fs.readFile(file.filepath);
      const url = await uploadToS3(buffer, bucket, key, file.mimetype!);
      await fs.unlink(file.filepath); // Clean up temp file
      res.status(200).json({ url });
    } catch (error) {
      res.status(500).json({ error: 'Upload failed' });
    }
  });
}
