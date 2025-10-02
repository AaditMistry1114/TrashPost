import type { NextApiRequest, NextApiResponse } from "next";
import { v4 as uuidv4 } from "uuid";
import path from "path";
import fs from "fs";

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "10mb",
    },
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  try {
    const { fileName, fileType, fileContentBase64 } = req.body;

    if (!fileName || !fileType || !fileContentBase64) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const uploadsDir = path.join(process.cwd(), "public", "myuploads");
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const uniqueFileName = `${uuidv4()}-${fileName}`;
    const filePath = path.join(uploadsDir, uniqueFileName);
    const buffer = Buffer.from(fileContentBase64, "base64");

    fs.writeFileSync(filePath, buffer);

    const imageUrl = `/myuploads/${uniqueFileName}`;

    return res.status(200).json({ imageUrl, key: uniqueFileName });
  } catch (error) {
    console.error("Upload error:", error);
    return res.status(500).json({ error: "Failed to upload file" });
  }
}
