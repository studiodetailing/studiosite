import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';

function getR2Config() {
  const endpoint =
    process.env.UTHO_S3_ENDPOINT?.trim() ||
    (process.env.R2_ACCOUNT_ID?.trim()
      ? `https://${process.env.R2_ACCOUNT_ID.trim()}.r2.cloudflarestorage.com`
      : '');
  const region = process.env.UTHO_S3_REGION?.trim() || 'auto';
  const bucket = process.env.UTHO_S3_BUCKET?.trim() || process.env.R2_BUCKET_NAME?.trim() || '';
  const accessKeyId =
    process.env.UTHO_S3_ACCESS_KEY?.trim() || process.env.R2_ACCESS_KEY_ID?.trim() || '';
  const secretAccessKey =
    process.env.UTHO_S3_SECRET_KEY?.trim() || process.env.R2_SECRET_ACCESS_KEY?.trim() || '';
  const publicUrl = process.env.R2_PUBLIC_URL?.trim().replace(/\/+$/, '') || '';
  const isPublicBucket = process.env.UTHO_S3_PUBLIC_BUCKET?.trim() === 'true';

  return { endpoint, region, bucket, accessKeyId, secretAccessKey, publicUrl, isPublicBucket };
}

export function isR2Configured(): boolean {
  const cfg = getR2Config();
  return Boolean(cfg.endpoint && cfg.bucket && cfg.accessKeyId && cfg.secretAccessKey);
}

function getR2Client(): { client: S3Client; cfg: ReturnType<typeof getR2Config> } {
  const cfg = getR2Config();
  const client = new S3Client({
    region: cfg.region,
    endpoint: cfg.endpoint,
    forcePathStyle: true,
    credentials: {
      accessKeyId: cfg.accessKeyId,
      secretAccessKey: cfg.secretAccessKey,
    },
  });
  return { client, cfg };
}

export async function uploadToR2(params: {
  buffer: Buffer;
  filename: string;
  contentType: string;
  folder: 'gallery' | 'upcoming';
}): Promise<{ publicUrl: string; key: string }> {
  const { client, cfg } = getR2Client();
  const safeName = params.filename.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
  const key = `arohi-website/${params.folder}/${Date.now()}-${safeName}`;

  await client.send(
    new PutObjectCommand({
      Bucket: cfg.bucket,
      Key: key,
      Body: params.buffer,
      ContentType: params.contentType,
      ...(cfg.isPublicBucket ? { ACL: 'public-read' } : {}),
    })
  );

  const publicUrl =
    cfg.publicUrl && cfg.isPublicBucket ? `${cfg.publicUrl}/${key}` : `/api/media/${key}`;

  return { publicUrl, key };
}

export async function getFromR2(key: string) {
  const { client, cfg } = getR2Client();
  return client.send(
    new GetObjectCommand({
      Bucket: cfg.bucket,
      Key: key,
    })
  );
}
