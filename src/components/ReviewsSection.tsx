import React, { useEffect, useState } from 'react';
import { Camera, Star } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { DEFAULT_REVIEWS, type ReviewItem } from '../data/catalog';
import {
  AttachmentDropzone,
  compressImageToDataUrl,
  type ClientAttachment,
} from './AttachmentDropzone';
import { LightboxModal } from './Modals';
import { MagneticButton, SpotlightCard } from './MotionPrimitives';

const STORAGE_KEY = 'yambus_reviews_v2';

export function ReviewsSection() {
  const [reviews, setReviews] = useState<ReviewItem[]>(DEFAULT_REVIEWS);
  const [rating, setRating] = useState(5);
  const [name, setName] = useState('');
  const [city, setCity] = useState('Likasi');
  const [service, setService] = useState('Achat véhicule');
  const [comment, setComment] = useState('');
  const [attachedPhotos, setAttachedPhotos] = useState<ClientAttachment[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [lightboxItem, setLightboxItem] = useState<{
    src: string;
    caption: string;
    alt: string;
  } | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setReviews(parsed as ReviewItem[]);
        }
      }
    } catch {
      // Ignore storage access errors in private browsing modes
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanComment = comment.trim();
    if (!cleanName || !cleanComment || submitting) return;

    setSubmitting(true);
    setFeedback('');

    const compressedPhotos: string[] = [];
    for (const item of attachedPhotos.slice(0, 2)) {
      try {
        const dataUrl = await compressImageToDataUrl(item.file, 720, 0.76);
        compressedPhotos.push(dataUrl);
      } catch {
        // Skip unreadable image silently
      }
    }

    const entry: ReviewItem = {
      id: `rev-${Date.now()}`,
      name: cleanName.slice(0, 60),
      city,
      service,
      rating: Math.max(1, Math.min(5, rating)),
      comment: cleanComment.slice(0, 420),
      date: 'Enregistré sur cet appareil',
      photos: compressedPhotos.length > 0 ? compressedPhotos : undefined,
    };

    const next = [entry, ...reviews].slice(0, 16);
    setReviews(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Fallback: save without photos if storage quota is tight
      try {
        const light = next.map((r, i) => (i > 4 ? { ...r, photos: undefined } : r));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(light));
      } catch {
        // Ignore quota errors
      }
    }

    setName('');
    setComment('');
    setRating(5);
    setAttachedPhotos([]);
    setSubmitting(false);
    setFeedback(
      compressedPhotos.length > 0
        ? 'Merci ! Votre avis et vos photos sont publiés sur cet appareil.'
        : 'Merci pour votre retour. Votre avis est enregistré dans votre navigateur.',
    );
  };

  return (
    <>
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs text-[#e6d4a3] tracking-[0.16em]">Retours clients</p>
          <h2 className="font-display-wide font-bold text-3xl sm:text-4xl text-white mt-2">
            Partagez votre expérience
          </h2>
          <p className="text-sm text-[#b0bccb] mt-3 mb-6 leading-relaxed">
            Vous avez commandé un véhicule, un transport depuis Dar es Salaam ou des pièces avec YAMBU&apos;S BUSINESS SARL ? Laissez votre note et ajoutez jusqu&apos;à 2 photos de votre livraison.
          </p>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-[#071426] border border-white/10 p-6 space-y-4"
          >
            <fieldset>
              <legend className="text-xs font-medium text-[#cbd5e1] mb-2">
                Note attribuée ({rating} sur 5)
              </legend>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = star <= rating;
                  return (
                    <m.button
                      key={star}
                      type="button"
                      whileHover={{ scale: 1.18 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setRating(star)}
                      aria-label={`Noter ${star} sur 5`}
                      aria-pressed={active}
                      className="p-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 transition-colors duration-200 ${
                          active ? 'fill-[#e6d4a3] text-[#e6d4a3]' : 'text-[#73859e]'
                        }`}
                      />
                    </m.button>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label htmlFor="rev-name" className="block text-xs font-medium text-[#cbd5e1] mb-1.5">
                Votre nom <span className="text-[#e6d4a3]">*</span>
              </label>
              <input
                id="rev-name"
                type="text"
                required
                maxLength={60}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex. Patrick M."
                className="w-full rounded-xl bg-[#050d1a] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-[#9fb0c7] focus:border-[#c9a34a] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="rev-city" className="block text-xs font-medium text-[#cbd5e1] mb-1.5">
                  Ville
                </label>
                <select
                  id="rev-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl bg-[#050d1a] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-[#c9a34a] focus:outline-none"
                >
                  <option value="Likasi">Likasi</option>
                  <option value="Lubumbashi">Lubumbashi</option>
                  <option value="Kolwezi">Kolwezi</option>
                  <option value="Autre ville">Autre ville</option>
                </select>
              </div>
              <div>
                <label htmlFor="rev-service" className="block text-xs font-medium text-[#cbd5e1] mb-1.5">
                  Service utilisé
                </label>
                <select
                  id="rev-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl bg-[#050d1a] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-[#c9a34a] focus:outline-none"
                >
                  <option value="Achat véhicule">Achat véhicule</option>
                  <option value="Transport">Transport</option>
                  <option value="Pièces">Pièces</option>
                  <option value="Location">Location</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="rev-comment" className="block text-xs font-medium text-[#cbd5e1] mb-1.5">
                Votre commentaire <span className="text-[#e6d4a3]">*</span>
              </label>
              <textarea
                id="rev-comment"
                rows={3}
                required
                maxLength={420}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Décrivez votre expérience avec notre équipe..."
                className="w-full rounded-xl bg-[#050d1a] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-[#9fb0c7] focus:border-[#c9a34a] focus:outline-none"
              />
            </div>

            <AttachmentDropzone
              label="Photos de votre véhicule ou livraison (optionnel)"
              hint="JPG, PNG ou WebP · max 2 photos (compression automatique)."
              files={attachedPhotos}
              onChange={setAttachedPhotos}
              maxFiles={2}
              maxSizeMb={6}
              imagesOnly
              compact
            />

            <MagneticButton
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#c9a34a] to-[#e6d4a3] py-3 text-xs font-bold uppercase tracking-wider text-[#050d1a] hover:brightness-105 transition-all cursor-pointer"
            >
              {submitting ? 'Publication en cours…' : 'Publier mon avis'}
            </MagneticButton>

            <AnimatePresence>
              {feedback && (
                <m.p
                  role="status"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-xs text-[#e6d4a3] text-center"
                >
                  {feedback}
                </m.p>
              )}
            </AnimatePresence>
          </form>
        </div>

        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
          <AnimatePresence initial={false}>
            {reviews.map((item) => (
              <m.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="flex"
              >
                <SpotlightCard
                  as="article"
                  className="w-full rounded-2xl bg-[#071426] border border-white/10 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`Note ${item.rating} sur 5`}
                      >
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${
                              s <= item.rating
                                ? 'fill-[#e6d4a3] text-[#e6d4a3]'
                                : 'text-[#60728c]'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-mono text-[11px] text-[#b0bccb]">{item.city}</span>
                    </div>

                    <p className="text-sm text-white/90 leading-relaxed">
                      &laquo; {item.comment} &raquo;
                    </p>

                    {item.photos && item.photos.length > 0 && (
                      <div className="mt-4 flex items-center gap-2">
                        {item.photos.map((photoSrc, idx) => (
                          <button
                            key={`${item.id}-photo-${idx}`}
                            type="button"
                            onClick={() =>
                              setLightboxItem({
                                src: photoSrc,
                                caption: `Photo client · ${item.name} (${item.city})`,
                                alt: `Photo partagée par ${item.name} — ${item.service}`,
                              })
                            }
                            aria-label={`Agrandir la photo ${idx + 1} de ${item.name}`}
                            className="group relative w-20 h-16 rounded-lg overflow-hidden border border-white/15 hover:border-[#c9a34a]/70 transition-colors cursor-pointer"
                          >
                            <img
                              src={photoSrc}
                              alt={`Photo client ${item.name}`}
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute bottom-1 right-1 w-5 h-5 rounded bg-black/65 flex items-center justify-center text-[#e6d4a3]"
                            >
                              <Camera className="w-3 h-3" />
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#b0bccb]">
                    <strong className="text-white font-semibold">{item.name}</strong>
                    <span>{item.service}</span>
                  </div>
                </SpotlightCard>
              </m.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
