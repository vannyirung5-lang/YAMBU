import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { FileText, ImagePlus, Paperclip, Upload, X } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';

export interface ClientAttachment {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  isImage: boolean;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
}

/**
 * Compresses an uploaded image client-side into a lightweight data URL
 * so client review photos remain fast and fit safely inside localStorage.
 */
export function compressImageToDataUrl(
  file: File,
  maxDim = 720,
  quality = 0.78,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(objectUrl);
          reject(new Error('Canvas indisponible'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        URL.revokeObjectURL(objectUrl);
        resolve(dataUrl);
      } catch (err) {
        URL.revokeObjectURL(objectUrl);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Format image illisible'));
    };
    img.src = objectUrl;
  });
}

interface AttachmentDropzoneProps {
  label: string;
  hint: string;
  files: ClientAttachment[];
  onChange: (next: ClientAttachment[]) => void;
  maxFiles?: number;
  maxSizeMb?: number;
  imagesOnly?: boolean;
  compact?: boolean;
}

const DOC_ACCEPT = 'image/*,.pdf,.doc,.docx,application/pdf';
const IMG_ACCEPT = 'image/*';

export function AttachmentDropzone({
  label,
  hint,
  files,
  onChange,
  maxFiles = 4,
  maxSizeMb = 8,
  imagesOnly = false,
  compact = false,
}: AttachmentDropzoneProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');

  // Generate & safely revoke object URLs for image thumbnails
  const previews = useMemo(() => {
    const map: Record<string, string> = {};
    for (const item of files) {
      if (item.isImage) {
        map[item.id] = URL.createObjectURL(item.file);
      }
    }
    return map;
  }, [files]);

  useEffect(() => {
    return () => {
      Object.values(previews).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previews]);

  const addFiles = (incoming: FileList | File[]) => {
    setError('');
    const list = Array.from(incoming);
    if (!list.length) return;

    const maxBytes = maxSizeMb * 1024 * 1024;
    const accepted: ClientAttachment[] = [];
    let rejectedReason = '';

    for (const file of list) {
      if (files.length + accepted.length >= maxFiles) {
        rejectedReason = `Maximum ${maxFiles} ${imagesOnly ? 'photos' : 'fichiers'} autorisés par envoi.`;
        break;
      }

      const isImage = file.type.startsWith('image/');
      const isDoc =
        file.type === 'application/pdf' ||
        /\.(pdf|doc|docx)$/i.test(file.name);

      if (imagesOnly && !isImage) {
        rejectedReason = 'Veuillez sélectionner uniquement des images (JPG, PNG, WebP).';
        continue;
      }

      if (!imagesOnly && !isImage && !isDoc) {
        rejectedReason = 'Formats acceptés : photos (JPG, PNG, WebP) ou documents (PDF, DOC).';
        continue;
      }

      if (file.size > maxBytes) {
        rejectedReason = `Le fichier « ${file.name} » dépasse la limite de ${maxSizeMb} Mo.`;
        continue;
      }

      // Deduplicate same file name + size
      const duplicate =
        files.some((f) => f.name === file.name && f.size === file.size) ||
        accepted.some((f) => f.name === file.name && f.size === file.size);
      if (duplicate) continue;

      accepted.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        isImage,
      });
    }

    if (rejectedReason) setError(rejectedReason);
    if (accepted.length > 0) {
      onChange([...files, ...accepted]);
    }
  };

  const handleRemove = (id: string) => {
    setError('');
    onChange(files.filter((f) => f.id !== id));
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files?.length) {
      addFiles(e.dataTransfer.files);
    }
  };

  const canAddMore = files.length < maxFiles;

  return (
    <div>
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <label htmlFor={inputId} className="block text-xs font-medium text-[#cbd5e1]">
          {label}
        </label>
        <span className="font-mono text-[11px] text-[#9fb0c7] tabular-nums">
          {files.length}/{maxFiles} {imagesOnly ? 'photos' : 'fichiers'}
        </span>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (canAddMore) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`rounded-xl border border-dashed transition-colors ${
          dragging
            ? 'border-[#e6d4a3] bg-[#0b2345]/60'
            : 'border-white/20 bg-[#050d1a]/80 hover:border-[#c9a34a]/55'
        } ${compact ? 'p-3.5' : 'p-4'}`}
      >
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          multiple={maxFiles > 1}
          accept={imagesOnly ? IMG_ACCEPT : DOC_ACCEPT}
          onChange={(e) => {
            if (e.target.files) addFiles(e.target.files);
            e.target.value = '';
          }}
          className="sr-only"
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#0b2345] border border-white/10 flex items-center justify-center text-[#e6d4a3] shrink-0">
              {imagesOnly ? (
                <ImagePlus className="w-4 h-4" />
              ) : (
                <Paperclip className="w-4 h-4" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white leading-snug">
                {imagesOnly
                  ? 'Joindre une photo (véhicule, livraison, pièce…)'
                  : 'Joindre des photos ou documents (JPG, PNG, PDF)'}
              </p>
              <p className="text-[11px] text-[#9fb0c7] mt-0.5 leading-relaxed">
                {hint}
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={!canAddMore}
            onClick={() => inputRef.current?.click()}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              canAddMore
                ? 'border-[#c9a34a]/45 bg-[#0b2345]/80 text-[#e6d4a3] hover:border-[#e6d4a3] hover:text-white cursor-pointer'
                : 'border-white/10 bg-white/5 text-[#73859e] cursor-not-allowed'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{canAddMore ? 'Choisir' : 'Limite atteinte'}</span>
          </button>
        </div>

        <AnimatePresence initial={false}>
          {error && (
            <m.p
              key="attach-error"
              role="alert"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-2.5 text-[11px] text-red-300 overflow-hidden"
            >
              {error}
            </m.p>
          )}
        </AnimatePresence>

        {/* Attached Files Preview Strip */}
        <AnimatePresence initial={false}>
          {files.length > 0 && (
            <m.ul
              key="attach-list"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-3 pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2"
            >
              {files.map((item) => {
                const thumb = previews[item.id];
                return (
                  <li
                    key={item.id}
                    className="flex items-center gap-2.5 rounded-lg bg-[#071426] border border-white/10 p-2 min-w-0"
                  >
                    {item.isImage && thumb ? (
                      <img
                        src={thumb}
                        alt={item.name}
                        className="w-10 h-10 rounded-md object-cover shrink-0 border border-white/10"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-md bg-[#0b2345] border border-[#c9a34a]/30 flex items-center justify-center text-[#e6d4a3] shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-white truncate" title={item.name}>
                        {item.name}
                      </p>
                      <p className="font-mono text-[10px] text-[#9fb0c7] tabular-nums">
                        {formatFileSize(item.size)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemove(item.id)}
                      aria-label={`Retirer ${item.name}`}
                      className="w-7 h-7 rounded-md text-[#9fb0c7] hover:text-white hover:bg-white/10 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </li>
                );
              })}
            </m.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
