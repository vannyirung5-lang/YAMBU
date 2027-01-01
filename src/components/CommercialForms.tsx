import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { MARKETS } from '../data/catalog';
import {
  AttachmentDropzone,
  formatFileSize,
  type ClientAttachment,
} from './AttachmentDropzone';
import { ActionButton } from './MotionPrimitives';

export type FormTabKey = 'vehicule' | 'transport' | 'pieces' | 'location' | 'autre';

export interface FormSubmissionPayload {
  message: string;
  attachments: ClientAttachment[];
}

interface CommercialFormsProps {
  activeTab: FormTabKey;
  onTabChange: (tab: FormTabKey) => void;
  prefillBrand: string;
  prefillModel?: string;
  prefillCountry: string;
  prefillPart: string;
  prefillRentalCategory?: string;
  prefillRentalNote?: string;
  onSubmitPayload: (payload: FormSubmissionPayload) => void;
}

const TABS: Array<{ key: FormTabKey; label: string }> = [
  { key: 'vehicule', label: 'A. Véhicule' },
  { key: 'transport', label: 'B. Transport' },
  { key: 'pieces', label: 'C. Pièces' },
  { key: 'location', label: 'D. Location' },
  { key: 'autre', label: 'E. Autre' },
];

const ATTACHMENT_COPY: Record<FormTabKey, { label: string; hint: string }> = {
  vehicule: {
    label: 'Pièces jointes — Photos du modèle souhaité ou capture d’annonce (optionnel)',
    hint: 'Glissez-déposez jusqu’à 4 photos ou PDF (fiche technique, exemple de finition, devis concurrent).',
  },
  transport: {
    label: 'Pièces jointes — Bill of Lading (BL), facture ou photos au port (optionnel)',
    hint: 'Ajoutez votre Bill of Lading, facture d’achat ou photos du véhicule à Dar es Salaam (PDF, JPG, PNG).',
  },
  pieces: {
    label: 'Pièces jointes — Photo de la pièce, plaque châssis (VIN) ou carte grise',
    hint: 'Fortement recommandé : une photo nette de la pièce ou du VIN évite toute erreur de compatibilité.',
  },
  location: {
    label: 'Pièces jointes — Bon de commande, permis ou pièce d’identité (optionnel)',
    hint: 'Accélérez la réservation en joignant votre document ou programme de mission (JPG, PNG, PDF).',
  },
  autre: {
    label: 'Pièces jointes — Photos, factures, dossiers ou documents à transmettre',
    hint: 'Jusqu’à 4 fichiers (JPG, PNG, WebP, PDF, DOC — max 8 Mo chacun).',
  },
};

const INPUT_CLASS =
  'w-full rounded-xl bg-[#050d1a] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-[#9fb0c7] focus:border-[#c9a34a] focus:outline-none transition-colors';
const LABEL_CLASS = 'block text-xs font-medium text-[#cbd5e1] mb-1.5';

export function CommercialForms({
  activeTab,
  onTabChange,
  prefillBrand,
  prefillModel,
  prefillCountry,
  prefillPart,
  prefillRentalCategory,
  prefillRentalNote,
  onSubmitPayload,
}: CommercialFormsProps) {
  const [vBrand, setVBrand] = useState('');
  const [vModel, setVModel] = useState('');
  const [vCountry, setVCountry] = useState('');
  const [pPart, setPPart] = useState('');
  const [lCategory, setLCategory] = useState('Camion Benne 8x4 (SHACMAN F3000 / HOWO 371)');
  const [lNotes, setLNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [attachmentsByTab, setAttachmentsByTab] = useState<
    Record<FormTabKey, ClientAttachment[]>
  >({
    vehicule: [],
    transport: [],
    pieces: [],
    location: [],
    autre: [],
  });

  useEffect(() => {
    if (prefillBrand) setVBrand(prefillBrand);
  }, [prefillBrand]);

  useEffect(() => {
    if (prefillModel !== undefined) setVModel(prefillModel);
  }, [prefillModel]);

  useEffect(() => {
    if (prefillCountry) setVCountry(prefillCountry);
  }, [prefillCountry]);

  useEffect(() => {
    if (prefillPart) setPPart(`${prefillPart} — `);
  }, [prefillPart]);

  useEffect(() => {
    if (prefillRentalCategory) setLCategory(prefillRentalCategory);
  }, [prefillRentalCategory]);

  useEffect(() => {
    if (prefillRentalNote !== undefined) setLNotes(prefillRentalNote);
  }, [prefillRentalNote]);

  const currentAttachments = attachmentsByTab[activeTab];

  const updateAttachments = (tab: FormTabKey, next: ClientAttachment[]) => {
    setAttachmentsByTab((prev) => ({ ...prev, [tab]: next }));
  };

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>,
    title: string,
    tab: FormTabKey,
  ) => {
    e.preventDefault();
    setFormError('');

    const formData = new FormData(e.currentTarget);
    const phone = String(formData.get('Téléphone') || '').trim();
    if (phone.replace(/\D/g, '').length < 8) {
      setFormError(
        'Veuillez renseigner un numéro de téléphone ou WhatsApp valide (au moins 8 chiffres).',
      );
      return;
    }

    const lines = ["Bonjour YAMBU'S BUSINESS SARL,", `Objet : ${title}`, ''];
    for (const [key, value] of formData.entries()) {
      if (typeof value !== 'string') continue;
      const clean = value.trim();
      if (clean) {
        lines.push(`• ${key} : ${clean}`);
      }
    }

    const files = attachmentsByTab[tab];
    if (files.length > 0) {
      lines.push('');
      lines.push(
        `• Pièces jointes préparées (${files.length}) : ${files
          .map((f) => `${f.name} (${formatFileSize(f.size)})`)
          .join(', ')}`,
      );
    }

    onSubmitPayload({
      message: lines.join('\n').slice(0, 1550),
      attachments: files,
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e6d4a3]">
          Espace Commercial
        </p>
        <h2 className="font-display-wide font-bold text-3xl sm:text-4xl lg:text-5xl text-white mt-2">
          Initiez votre demande
        </h2>
        <p className="text-sm sm:text-base text-[#b0bccb] mt-3 max-w-2xl mx-auto">
          Sélectionnez votre besoin et joignez directement vos photos ou documents (modèle souhaité, photo de pièce, Bill of Lading, bon de commande). Un récapitulatif complet est préparé immédiatement pour WhatsApp ou Email.
        </p>
      </div>

      {/* Interactive segmented tab selector */}
      <div
        role="tablist"
        aria-label="Type de demande commerciale"
        className="grid grid-cols-2 sm:grid-cols-5 gap-2 p-1.5 rounded-2xl bg-[#071426] border border-white/10 mb-6"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab.key;
          const fileCount = attachmentsByTab[tab.key].length;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setFormError('');
                onTabChange(tab.key);
              }}
              className={`relative min-h-[44px] py-2.5 px-3 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                active ? 'text-[#050d1a]' : 'text-[#cbd5e1] hover:text-white'
              }`}
            >
              {active && (
                <m.span
                  layoutId="commercial-tab-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[#c9a34a]"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <span>{tab.label}</span>
                {fileCount > 0 && (
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      active ? 'text-[#050d1a]/80' : 'text-[#e6d4a3]'
                    }`}
                  >
                    ({fileCount})
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-[#071426] border border-white/10 p-6 sm:p-8 overflow-hidden">
        <AnimatePresence initial={false}>
          {formError && (
            <m.div
              key="form-error"
              role="alert"
              initial={{ opacity: 0, y: -6, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -6, height: 0 }}
              transition={{ duration: 0.22 }}
              className="mb-5 rounded-xl bg-red-950/60 border border-red-400/40 px-4 py-3 text-xs sm:text-sm text-red-200 overflow-hidden"
            >
              {formError}
            </m.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <m.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeTab === 'vehicule' && (
              <form
                onSubmit={(e) => handleSubmit(e, 'DEMANDE DE VÉHICULE', 'vehicule')}
                className="space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="v-nom" className={LABEL_CLASS}>
                      Nom complet <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="v-nom"
                      name="Nom"
                      type="text"
                      required
                      maxLength={80}
                      autoComplete="name"
                      placeholder="Ex. Jean-Paul Katumba"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor="v-tel" className={LABEL_CLASS}>
                      Téléphone / WhatsApp <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="v-tel"
                      name="Téléphone"
                      type="tel"
                      required
                      maxLength={30}
                      autoComplete="tel"
                      placeholder="Ex. +243 977 000 000"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="v-marque" className={LABEL_CLASS}>
                      Marque souhaitée <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="v-marque"
                      name="Marque"
                      type="text"
                      required
                      maxLength={50}
                      value={vBrand}
                      onChange={(e) => setVBrand(e.target.value)}
                      placeholder="Ex. Toyota"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor="v-modele" className={LABEL_CLASS}>
                      Modèle <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="v-modele"
                      name="Modèle"
                      type="text"
                      required
                      maxLength={60}
                      value={vModel}
                      onChange={(e) => setVModel(e.target.value)}
                      placeholder="Ex. Land Cruiser Prado"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor="v-pays" className={LABEL_CLASS}>
                      Marché d&apos;origine <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <select
                      id="v-pays"
                      name="Marché"
                      required
                      value={vCountry}
                      onChange={(e) => setVCountry(e.target.value)}
                      className={INPUT_CLASS}
                    >
                      <option value="">Sélectionner un marché</option>
                      {MARKETS.map((market) => (
                        <option key={market.code} value={market.name}>
                          {market.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="v-details" className={LABEL_CLASS}>
                    Précisions (année, budget indicatif, ville de livraison)
                  </label>
                  <textarea
                    id="v-details"
                    name="Détails"
                    rows={3}
                    maxLength={500}
                    placeholder="Ex. Année 2019+, boîte automatique, livraison souhaitée à Likasi..."
                    className={INPUT_CLASS}
                  />
                </div>

                <AttachmentDropzone
                  label={ATTACHMENT_COPY.vehicule.label}
                  hint={ATTACHMENT_COPY.vehicule.hint}
                  files={currentAttachments}
                  onChange={(next) => updateAttachments('vehicule', next)}
                />

                <ActionButton
                  type="submit"
                  className="group min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c9a34a] hover:bg-[#d8b45d] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#050d1a] transition-colors cursor-pointer w-full sm:w-auto"
                >
                  <span>Transmettre via WhatsApp / Email</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </ActionButton>
              </form>
            )}

            {activeTab === 'transport' && (
              <form
                onSubmit={(e) => handleSubmit(e, 'DEMANDE DE TRANSPORT', 'transport')}
                className="space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="t-nom" className={LABEL_CLASS}>
                      Nom complet <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="t-nom"
                      name="Nom"
                      type="text"
                      required
                      maxLength={80}
                      autoComplete="name"
                      placeholder="Votre nom complet"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor="t-tel" className={LABEL_CLASS}>
                      Téléphone / WhatsApp <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="t-tel"
                      name="Téléphone"
                      type="tel"
                      required
                      maxLength={30}
                      autoComplete="tel"
                      placeholder="+243 ..."
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label htmlFor="t-vehicule" className={LABEL_CLASS}>
                      Type de véhicule <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="t-vehicule"
                      name="Véhicule"
                      type="text"
                      required
                      maxLength={80}
                      placeholder="Ex. SUV Toyota RAV4"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor="t-origine" className={LABEL_CLASS}>
                      Point de départ <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="t-origine"
                      name="Origine"
                      type="text"
                      required
                      maxLength={80}
                      defaultValue="Port de Dar es Salaam"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor="t-douane" className={LABEL_CLASS}>
                      Poste douanier
                    </label>
                    <select id="t-douane" name="Poste douanier" className={INPUT_CLASS}>
                      <option value="Mokambo ou Kasenga (selon axe)">Mokambo ou Kasenga</option>
                      <option value="Douane de Mokambo">Douane de Mokambo</option>
                      <option value="Douane de Kasenga">Douane de Kasenga</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="t-dest" className={LABEL_CLASS}>
                      Ville d&apos;acheminement <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <select id="t-dest" name="Destination" required className={INPUT_CLASS}>
                      <option value="Lubumbashi">Lubumbashi</option>
                      <option value="Likasi">Likasi</option>
                      <option value="Kolwezi">Kolwezi</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="t-notes" className={LABEL_CLASS}>
                    Date d&apos;arrivée au port et documents disponibles
                  </label>
                  <textarea
                    id="t-notes"
                    name="Précisions"
                    rows={3}
                    maxLength={500}
                    placeholder="Ex. Bill of Lading disponible, arrivée estimée la semaine prochaine..."
                    className={INPUT_CLASS}
                  />
                </div>

                <AttachmentDropzone
                  label={ATTACHMENT_COPY.transport.label}
                  hint={ATTACHMENT_COPY.transport.hint}
                  files={currentAttachments}
                  onChange={(next) => updateAttachments('transport', next)}
                />

                <ActionButton
                  type="submit"
                  className="group min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c9a34a] hover:bg-[#d8b45d] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#050d1a] transition-colors cursor-pointer w-full sm:w-auto"
                >
                  <span>Transmettre la demande de transport</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </ActionButton>
              </form>
            )}

            {activeTab === 'pieces' && (
              <form
                onSubmit={(e) => handleSubmit(e, 'DEMANDE DE PIÈCE', 'pieces')}
                className="space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="p-nom" className={LABEL_CLASS}>
                      Nom complet <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="p-nom"
                      name="Nom"
                      type="text"
                      required
                      maxLength={80}
                      autoComplete="name"
                      placeholder="Votre nom"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor="p-tel" className={LABEL_CLASS}>
                      Téléphone / WhatsApp <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="p-tel"
                      name="Téléphone"
                      type="tel"
                      required
                      maxLength={30}
                      autoComplete="tel"
                      placeholder="+243 ..."
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="p-marque" className={LABEL_CLASS}>
                      Marque <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="p-marque"
                      name="Marque"
                      type="text"
                      required
                      maxLength={50}
                      placeholder="Ex. Toyota"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor="p-modele" className={LABEL_CLASS}>
                      Modèle <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="p-modele"
                      name="Modèle"
                      type="text"
                      required
                      maxLength={50}
                      placeholder="Ex. Hilux"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor="p-annee" className={LABEL_CLASS}>
                      Année <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="p-annee"
                      name="Année"
                      type="text"
                      required
                      maxLength={10}
                      placeholder="Ex. 2018"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="p-piece" className={LABEL_CLASS}>
                    Pièce recherchée <span className="text-[#e6d4a3]">*</span>
                  </label>
                  <input
                    id="p-piece"
                    name="Pièce recherchée"
                    type="text"
                    required
                    maxLength={120}
                    value={pPart}
                    onChange={(e) => setPPart(e.target.value)}
                    placeholder="Ex. Kit d'amortisseurs avant, injecteurs diesel..."
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="p-vin" className={LABEL_CLASS}>
                    Numéro de châssis (VIN) ou détails techniques
                  </label>
                  <textarea
                    id="p-vin"
                    name="VIN / Détails"
                    rows={2}
                    maxLength={300}
                    placeholder="Le numéro VIN (17 caractères) garantit une compatibilité exacte."
                    className={INPUT_CLASS}
                  />
                </div>

                <AttachmentDropzone
                  label={ATTACHMENT_COPY.pieces.label}
                  hint={ATTACHMENT_COPY.pieces.hint}
                  files={currentAttachments}
                  onChange={(next) => updateAttachments('pieces', next)}
                />

                <ActionButton
                  type="submit"
                  className="group min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c9a34a] hover:bg-[#d8b45d] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#050d1a] transition-colors cursor-pointer w-full sm:w-auto"
                >
                  <span>Transmettre la demande de pièce</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </ActionButton>
              </form>
            )}

            {activeTab === 'location' && (
              <form
                onSubmit={(e) => handleSubmit(e, 'DEMANDE DE LOCATION', 'location')}
                className="space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="l-nom" className={LABEL_CLASS}>
                      Nom complet <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="l-nom"
                      name="Nom"
                      type="text"
                      required
                      maxLength={80}
                      autoComplete="name"
                      placeholder="Votre nom complet"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor="l-tel" className={LABEL_CLASS}>
                      Téléphone / WhatsApp <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="l-tel"
                      name="Téléphone"
                      type="tel"
                      required
                      maxLength={30}
                      autoComplete="tel"
                      placeholder="+243 ..."
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="l-cat" className={LABEL_CLASS}>
                      Catégorie
                    </label>
                    <select
                      id="l-cat"
                      name="Catégorie"
                      value={lCategory}
                      onChange={(e) => setLCategory(e.target.value)}
                      className={INPUT_CLASS}
                    >
                      <option value="Camion Benne 8x4 (SHACMAN F3000 / HOWO 371)">
                        Camion Benne 8×4 (SHACMAN / HOWO)
                      </option>
                      <option value="Berline de direction">Berline de direction</option>
                      <option value="SUV / 4x4">SUV / 4x4</option>
                      <option value="MPV / Van Familial (7-9 places)">MPV / Van Familial</option>
                      <option value="Pick-up Mission">Pick-up Mission</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="l-ville" className={LABEL_CLASS}>
                      Ville de prise en charge
                    </label>
                    <select id="l-ville" name="Ville" className={INPUT_CLASS}>
                      <option value="Likasi">Likasi</option>
                      <option value="Lubumbashi">Lubumbashi</option>
                      <option value="Kolwezi">Kolwezi</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="l-duree" className={LABEL_CLASS}>
                      Durée estimée <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="l-duree"
                      name="Durée"
                      type="text"
                      required
                      maxLength={40}
                      placeholder="Ex. 15 jours / 3 mois"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="l-notes" className={LABEL_CLASS}>
                    Options souhaitées (modèle, nombre de camions, avec ou sans chauffeur)
                  </label>
                  <textarea
                    id="l-notes"
                    name="Notes"
                    rows={2}
                    maxLength={400}
                    value={lNotes}
                    onChange={(e) => setLNotes(e.target.value)}
                    placeholder="Ex. 2 camions bennes SHACMAN F3000 400 avec chauffeurs sur Likasi → Kolwezi..."
                    className={INPUT_CLASS}
                  />
                </div>

                <AttachmentDropzone
                  label={ATTACHMENT_COPY.location.label}
                  hint={ATTACHMENT_COPY.location.hint}
                  files={currentAttachments}
                  onChange={(next) => updateAttachments('location', next)}
                />

                <ActionButton
                  type="submit"
                  className="group min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c9a34a] hover:bg-[#d8b45d] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#050d1a] transition-colors cursor-pointer w-full sm:w-auto"
                >
                  <span>Transmettre la demande de location</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </ActionButton>
              </form>
            )}

            {activeTab === 'autre' && (
              <form
                onSubmit={(e) => handleSubmit(e, 'DEMANDE & TRANSMISSION DE DOSSIER', 'autre')}
                className="space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="a-nom" className={LABEL_CLASS}>
                      Nom complet ou société <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="a-nom"
                      name="Nom"
                      type="text"
                      required
                      maxLength={80}
                      autoComplete="name"
                      placeholder="Votre nom ou raison sociale"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor="a-tel" className={LABEL_CLASS}>
                      Téléphone / WhatsApp <span className="text-[#e6d4a3]">*</span>
                    </label>
                    <input
                      id="a-tel"
                      name="Téléphone"
                      type="tel"
                      required
                      maxLength={30}
                      autoComplete="tel"
                      placeholder="+243 ..."
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="a-sujet" className={LABEL_CLASS}>
                    Objet de votre démarche <span className="text-[#e6d4a3]">*</span>
                  </label>
                  <select id="a-sujet" name="Sujet" required className={INPUT_CLASS}>
                    <option value="Suivi de dossier / Dédouanement">
                      Suivi de dossier / Dédouanement
                    </option>
                    <option value="Partenariat entreprise / Flotte minière">
                      Partenariat entreprise / Flotte minière
                    </option>
                    <option value="Transmission de justificatif ou facture">
                      Transmission de justificatif ou facture
                    </option>
                    <option value="Autre demande automobile">Autre demande automobile</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="a-msg" className={LABEL_CLASS}>
                    Votre message <span className="text-[#e6d4a3]">*</span>
                  </label>
                  <textarea
                    id="a-msg"
                    name="Message"
                    rows={3}
                    required
                    maxLength={500}
                    placeholder="Expliquez votre besoin ou les documents transmis..."
                    className={INPUT_CLASS}
                  />
                </div>

                <AttachmentDropzone
                  label={ATTACHMENT_COPY.autre.label}
                  hint={ATTACHMENT_COPY.autre.hint}
                  files={currentAttachments}
                  onChange={(next) => updateAttachments('autre', next)}
                />

                <ActionButton
                  type="submit"
                  className="group min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#c9a34a] hover:bg-[#d8b45d] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#050d1a] transition-colors cursor-pointer w-full sm:w-auto"
                >
                  <span>Envoyer le dossier à notre équipe</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </ActionButton>
              </form>
            )}
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
