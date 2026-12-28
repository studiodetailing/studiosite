'use client';

import { useState } from 'react';
import { Upload } from 'lucide-react';
import type { MediaType } from '@/lib/types';

export function MediaUploader({
  folder,
  mediaUrl,
  mediaType,
  onChange,
}: {
  folder: 'gallery' | 'upcoming';
  mediaUrl: string;
  mediaType: MediaType;
  onChange: (url: string, type: MediaType) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError('');
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', folder);

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) {
        setUploadError(data.error || 'Upload failed.');
        return;
      }

      const detectedType: MediaType = file.type.startsWith('video/') ? 'VIDEO' : 'IMAGE';
      onChange(data.publicUrl, detectedType);
    } catch {
      setUploadError('Upload error. You can also paste an image/video URL below.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  return (
    <div className="space-y-3 rounded-xl border border-[#2c2c30] bg-[#151517] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#232326] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#ff7a3d] hover:text-black">
          <Upload className="h-4 w-4" />
          {uploading ? 'Uploading to R2...' : 'Upload Image or Video'}
          <input
            type="file"
            accept="image/*,video/mp4,video/webm,video/quicktime"
            onChange={handleFileSelect}
            disabled={uploading}
            className="hidden"
          />
        </label>

        <div className="flex gap-1.5">
          {(['IMAGE', 'VIDEO'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onChange(mediaUrl, t)}
              className={`rounded px-2.5 py-1 text-xs font-semibold ${
                mediaType === t ? 'bg-[#ff7a3d] text-black' : 'bg-[#232326] text-[#a8a6a1]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <input
        type="text"
        value={mediaUrl}
        onChange={(e) => onChange(e.target.value, mediaType)}
        placeholder="Or paste image/video URL (e.g. https://... or /gallery/...)"
        className="w-full rounded-lg border border-[#2c2c30] bg-[#0d0d0f] px-3 py-2 text-xs text-white outline-none focus:border-[#ff7a3d]"
      />

      {uploadError && <p className="text-xs text-[#ef5350]">{uploadError}</p>}
    </div>
  );
}
