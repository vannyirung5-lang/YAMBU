import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, FileText, Mail, MessageCircle, Paperclip, Share2, X } from 'lucide-react';
import { COMPANY } from '../data/catalog';
import { formatFileSize, type ClientAttachment } from './AttachmentDropzone';

interface WhatsAppModalProps {
  message: string | null;
  attachments?: ClientAttachment[];
  onClose: () => void;
}

export function WhatsAppModal({
  message,
  attachments = [],
  onClose,
}: WhatsAppModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [shareStatus, setShareStatus] = useState('');

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (message) {
      setCopied(false);
      setShareStatus('');
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [message]);

  // Previews for image attachments inside the confirmation modal
  const previews = useMemo(() => {
    const map: Record<string, string> = {};
    for (const item of attachments) {
      if (item.isImage) {
        map[item.id] = URL.createObjectURL(item.file);
      }
    }
    return map;
  }, [attachments]);

  useEffect(() => {
    return () => {
      Object.values(previews).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previews]);

  const rawFiles = useMemo(() => attachments.map((a) => a.file), [attachments]);

  const supportsNativeFileShare = useMemo(() => {
    if (typeof navigator === 'undefined' || !navigator.share || !navigator.canShare) {
      return false;
    }
    if (rawFiles.length === 0) return false;
    try {
      return navigator.canShare({ files: rawFiles });
    } catch {
      return false;
    }
  }, [rawFiles]);

  const handleNativeShare = async () => {
    if (!message || rawFiles.length === 0 || !navigator.share) return;
    try {
      await navigator.share({
        title: "Demande YAMBU'S BUSINESS SARL",
        text: message,
        files: rawFiles,
      });
      setShareStatus('Dossier et pièces jointes transmis avec succès.');
    } catch (err) {
      if ((err as Error)?.name !== 'AbortError') {
        setShareStatus(
          'Partage direct indisponible sur cet appareil — utilisez WhatsApp ou Email ci-dessous.',
        );
      }
    }
  };

  const handleCopy = async () => {
    if (!message) return;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = message;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } catch {
        // Ignore clipboard denial
      }
      document.body.removeChild(ta);
    }
  };

  const encoded = encodeURIComponent(message || '');

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto bg-transparent p-0 backdrop:bg-[#030811]/85 max-w-[94vw]"
    >
      <div className="w-[min(92vw,520px)] rounded-2xl bg-[#071426] border border-[#c9a34a]/40 p-6 text-white shadow-2xl">
        <div className="flex items-center justify-between mb-3">
          <span className="font-mono text-xs text-[#e6d4a3] tracking-wider">
            Transmission directe
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h3 className="font-display-wide text-xl font-bold text-white mb-3">
          Confirmer l&apos;envoi de votre demande
        </h3>

        <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#e6d4a3] bg-[#050d1a] border border-white/10 rounded-xl p-4 max-h-48 overflow-y-auto mb-4 leading-relaxed">
          {message}
        </pre>

        {/* Attached Files Summary inside Confirmation Modal */}
        {attachments.length > 0 && (
          <div className="mb-4 rounded-xl bg-[#050d1a] border border-[#c9a34a]/25 p-3.5">
            <div className="flex items-center justify-between gap-2 text-xs mb-2.5">
              <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                <Paperclip className="w-3.5 h-3.5 text-[#e6d4a3]" />
                <span>
                  {attachments.length}{' '}
                  {attachments.length > 1 ? 'pièces jointes prêtes' : 'pièce jointe prête'}
                </span>
              </span>
              <span className="font-mono text-[10px] text-[#9fb0c7]">
                {supportsNativeFileShare ? 'Partage direct actif' : 'À joindre dans la discussion'}
              </span>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {attachments.map((item) => {
                const thumb = previews[item.id];
                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-2 rounded-lg bg-[#071426] border border-white/10 px-2 py-1.5 shrink-0 max-w-[180px]"
                  >
                    {item.isImage && thumb ? (
                      <img
                        src={thumb}
                        alt={item.name}
                        className="w-8 h-8 rounded object-cover shrink-0"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded bg-[#0b2345] flex items-center justify-center text-[#e6d4a3] shrink-0">
                        <FileText className="w-3.5 h-3.5" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-white truncate">{item.name}</p>
                      <p className="font-mono text-[10px] text-[#9fb0c7] tabular-nums">
                        {formatFileSize(item.size)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {supportsNativeFileShare ? (
              <button
                type="button"
                onClick={handleNativeShare}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1557a6] hover:bg-[#1b67c2] py-2.5 px-4 text-xs font-bold text-white transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>Partager texte + fichiers joints (WhatsApp / Email)</span>
              </button>
            ) : (
              <p className="mt-2.5 text-[11px] text-[#b0bccb] leading-relaxed">
                Ouvrez WhatsApp ou Email ci-dessous : le message est déjà pré-rempli, il vous suffira d&apos;y glisser vos {attachments.length}{' '}
                {attachments.length > 1 ? 'fichiers sélectionnés' : 'fichier sélectionné'}.
              </p>
            )}

            {shareStatus && (
              <p role="status" className="mt-2 text-[11px] text-[#e6d4a3]">
                {shareStatus}
              </p>
            )}
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-3">
          <a
            href={`https://wa.me/${COMPANY.phones[0].raw}?text=${encoded}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="btn-sheen inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#c9a34a] to-[#e6d4a3] py-3 px-4 text-xs font-bold text-[#050d1a] hover:brightness-105 active:scale-[0.98] transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp (+243 977)</span>
          </a>
          <a
            href={`https://wa.me/${COMPANY.phones[1].raw}?text=${encoded}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#e6d4a3]/35 bg-[#0b2345] py-3 px-4 text-xs font-semibold text-white hover:border-[#e6d4a3] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp (+243 810)</span>
          </a>
        </div>

        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
          <a
            href={`mailto:${COMPANY.emails[0]}?subject=${encodeURIComponent("Demande YAMBU'S BUSINESS SARL")}&body=${encoded}`}
            className="inline-flex items-center gap-1.5 text-[#e6d4a3] hover:text-white underline"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Envoyer par Email</span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 text-[#cbd5e1] hover:text-white active:scale-95 transition-all cursor-pointer"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[#e6d4a3] scale-110 transition-transform" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span className={copied ? 'text-[#e6d4a3] font-medium' : ''}>
              {copied ? 'Message copié' : 'Copier le texte'}
            </span>
          </button>
        </div>
      </div>
    </dialog>
  );
}

interface LightboxModalProps {
  item: { src: string; caption: string; alt: string } | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (item) {
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [item]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto bg-transparent p-0 backdrop:bg-[#030811]/90 max-w-[95vw]"
    >
      {item && (
        <div className="w-[min(94vw,880px)] rounded-2xl bg-[#050d1a] border border-[#c9a34a]/35 p-4 text-white shadow-2xl">
          <div className="flex items-center justify-between gap-4 mb-3 px-1">
            <span className="font-display-wide font-bold text-sm sm:text-base text-[#e6d4a3]">
              {item.caption}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l'aperçu"
              className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <img
            src={item.src}
            alt={item.alt}
            referrerPolicy="no-referrer"
            className="w-full max-h-[75vh] object-contain rounded-xl bg-black"
          />
        </div>
      )}
    </dialog>
  );
}

interface LegalModalProps {
  open: boolean;
  onClose: () => void;
}

export function LegalModal({ open, onClose }: LegalModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open) {
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto bg-transparent p-0 backdrop:bg-[#030811]/85 max-w-[94vw]"
    >
      <div className="w-[min(92vw,540px)] rounded-2xl bg-[#071426] border border-[#c9a34a]/35 p-6 text-white shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <span className="font-mono text-xs text-[#e6d4a3] tracking-wider">
            Informations légales
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer les mentions légales"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h3 className="font-display-wide text-xl font-bold text-white mb-4">
          Mentions légales &amp; Confidentialité
        </h3>

        <div className="space-y-3 text-xs sm:text-sm text-[#b0bccb] leading-relaxed">
          <p>
            <strong className="text-white">Dénomination sociale :</strong> {COMPANY.name}
          </p>
          <p>
            <strong className="text-white">Direction générale :</strong> {COMPANY.director}
          </p>
          <p>
            <strong className="text-white">Siège social :</strong> {COMPANY.address}
          </p>
          <p>
            <strong className="text-white">Immatriculation RDC :</strong> RCCM / ID Nat / NIF disponibles sur facture officielle et au siège social de Likasi.
          </p>
          <p>
            <strong className="text-white">Contact officiel :</strong> {COMPANY.phones[0].display} /{' '}
            {COMPANY.phones[1].display} — {COMPANY.emails[0]}
          </p>
          <p>
            <strong className="text-white">Facturation &amp; Données :</strong> Les demandes et pièces jointes transmises via WhatsApp ou Email servent exclusivement au traitement de votre projet automobile. Aucun paiement par carte n&apos;est prélevé directement sur ce site ; tout règlement est effectué sur facture officielle après validation de commande.
          </p>
          <p>
            <strong className="text-white">Propriété intellectuelle :</strong> Toutes les marques et noms de constructeurs automobiles cités appartiennent à leurs propriétaires respectifs. {COMPANY.name} agit en qualité d&apos;importateur et prestataire indépendant.
          </p>
        </div>
      </div>
    </dialog>
  );
}
