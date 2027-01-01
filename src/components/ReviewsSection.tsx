import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, FileText, MapPin, Star } from 'lucide-react';
import { m } from 'motion/react';
import { COMPANY } from '../data/catalog';
import {
  AttachmentDropzone,
  formatFileSize,
  type ClientAttachment,
} from './AttachmentDropzone';
import type { FormSubmissionPayload } from './CommercialForms';

interface ReviewsSectionProps {
  onSubmitFeedback: (payload: FormSubmissionPayload) => void;
}

export function ReviewsSection({ onSubmitFeedback }: ReviewsSectionProps) {
  const [rating, setRating] = useState(5);
  const [name, setName] = useState('');
  const [city, setCity] = useState('Likasi');
  const [service, setService] = useState('Achat véhicule');
  const [comment, setComment] = useState('');
  const [attachedPhotos, setAttachedPhotos] = useState<ClientAttachment[]>([]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanComment = comment.trim();
    if (!cleanName || !cleanComment) return;

    const lines = [
      "Bonjour YAMBU'S BUSINESS SARL,",
      'Objet : RETOUR D’EXPÉRIENCE CLIENT',
      '',
      `• Nom : ${cleanName.slice(0, 60)}`,
      `• Ville : ${city}`,
      `• Service utilisé : ${service}`,
      `• Note : ${rating}/5`,
      `• Témoignage : ${cleanComment.slice(0, 420)}`,
    ];

    if (attachedPhotos.length > 0) {
      lines.push('');
      lines.push(
        `• Photos de livraison préparées (${attachedPhotos.length}) : ${attachedPhotos
          .map((f) => `${f.name} (${formatFileSize(f.size)})`)
          .join(', ')}`,
      );
    }

    onSubmitFeedback({
      message: lines.join('\n').slice(0, 1500),
      attachments: attachedPhotos,
    });
  };

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-6 min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e6d4a3]">
          Retours clients
        </p>
        <h2 className="font-display-wide font-bold text-3xl sm:text-4xl text-white mt-2">
          Votre avis compte pour nos futurs clients
        </h2>
        <p className="text-sm sm:text-base text-[#b0bccb] mt-3 leading-relaxed">
          Vous avez commandé un véhicule, un transit depuis Dar es Salaam ou une pièce de rechange avec {COMPANY.name} ? Envoyez-nous votre retour et, si vous le souhaitez, une photo de votre véhicule.
        </p>

        <div className="mt-8 space-y-4">
          <div className="rounded-xl bg-[#071426] border border-white/10 p-5 flex items-start gap-3.5">
            <CheckCircle2 className="w-5 h-5 text-[#c9a34a] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display-wide text-sm font-bold text-white">
                Zéro avis artificiel
              </h3>
              <p className="text-xs sm:text-sm text-[#b0bccb] mt-1 leading-relaxed">
                Les témoignages sont transmis directement à notre équipe via WhatsApp ou e-mail et validés auprès du client avant toute mise en ligne.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#071426] border border-white/10 p-5 flex items-start gap-3.5">
            <FileText className="w-5 h-5 text-[#c9a34a] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display-wide text-sm font-bold text-white">
                Facturation claire avant paiement
              </h3>
              <p className="text-xs sm:text-sm text-[#b0bccb] mt-1 leading-relaxed">
                Chaque commande fait l&apos;objet d&apos;un devis détaillé et d&apos;une facture officielle {COMPANY.name}.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#071426] border border-white/10 p-5 flex items-start gap-3.5">
            <MapPin className="w-5 h-5 text-[#c9a34a] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display-wide text-sm font-bold text-white">
                Bureau physique à Likasi
              </h3>
              <p className="text-xs sm:text-sm text-[#b0bccb] mt-1 leading-relaxed">
                {COMPANY.address}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-6 min-w-0">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-[#071426] border border-white/10 p-6 sm:p-7 space-y-4"
        >
          <div>
            <h3 className="font-display-wide text-lg font-bold text-white">
              Envoyer un témoignage à notre équipe
            </h3>
            <p className="text-xs text-[#b0bccb] mt-1">
              Prépare un message structuré pour WhatsApp ou Email (avec vos photos si souhaité).
            </p>
          </div>

          <fieldset>
            <legend className="text-xs font-medium text-[#cbd5e1] mb-2">
              Note attribuée ({rating} sur 5)
            </legend>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => {
                const active = star <= rating;
                return (
                  <m.button
                    key={star}
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setRating(star)}
                    aria-label={`Noter ${star} sur 5`}
                    aria-pressed={active}
                    className="w-11 h-11 rounded-lg hover:bg-white/5 inline-flex items-center justify-center transition-colors cursor-pointer"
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
              placeholder="Votre nom complet"
              className="w-full rounded-xl bg-[#050d1a] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-[#9fb0c7] focus:border-[#c9a34a] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
              <label
                htmlFor="rev-service"
                className="block text-xs font-medium text-[#cbd5e1] mb-1.5"
              >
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
            <label
              htmlFor="rev-comment"
              className="block text-xs font-medium text-[#cbd5e1] mb-1.5"
            >
              Votre retour <span className="text-[#e6d4a3]">*</span>
            </label>
            <textarea
              id="rev-comment"
              rows={3}
              required
              maxLength={420}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Partagez votre expérience avec notre équipe..."
              className="w-full rounded-xl bg-[#050d1a] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-[#9fb0c7] focus:border-[#c9a34a] focus:outline-none"
            />
          </div>

          <AttachmentDropzone
            label="Photos de votre véhicule reçu (optionnel)"
            hint="JPG, PNG ou WebP · jusqu’à 2 photos."
            files={attachedPhotos}
            onChange={setAttachedPhotos}
            maxFiles={2}
            maxSizeMb={6}
            imagesOnly
            compact
          />

          <button
            type="submit"
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c9a34a] hover:bg-[#d8b45d] py-3 px-5 text-xs font-bold uppercase tracking-wider text-[#050d1a] transition-colors cursor-pointer"
          >
            <span>Envoyer mon avis via WhatsApp / Email</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
