import React from 'react';
import { X } from 'lucide-react';
import type { CulturedSpeciesId, Pond, PondStage } from '../types';
import type { Translations } from '../i18n';
import { AddPondForm, type AddPondInput, type PondDefaultLocation } from './AddPondForm';

interface AddPondModalProps {
  isOpen: boolean;
  isFirstPond?: boolean;
  editingPond?: Pond | null;
  farmerSpecies?: CulturedSpeciesId[];
  defaultLocation?: PondDefaultLocation | null;
  defaultStage?: PondStage;
  nextPondNumber?: number;
  onClose: () => void;
  onAdd: (pond: AddPondInput) => void;
  t: Translations;
}

export function AddPondModal({
  isOpen,
  isFirstPond = false,
  editingPond = null,
  farmerSpecies = [],
  defaultLocation = null,
  defaultStage = 'growing',
  nextPondNumber = 1,
  onClose,
  onAdd,
  t,
}: AddPondModalProps) {
  if (!isOpen) return null;

  const modalTitle = editingPond
    ? t.addPond.editTitle
    : isFirstPond
    ? t.addPond.firstPondTitle
    : t.addPond.title;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#02121e]/70 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-pond-title"
    >
      <div className="animate-enter glass-modal w-full sm:max-w-md max-h-[90vh] overflow-y-auto rounded-t-[24px] sm:rounded-[24px] p-5 pb-7 sm:pb-5 text-[#f2fbfd]">
        <div className="w-10 h-1.5 bg-white/25 rounded-full mx-auto mb-4 sm:hidden" />

        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h2
              id="add-pond-title"
              className="text-lg font-bold text-[#f2fbfd] font-display"
            >
              {modalTitle}
            </h2>
            <p className="text-xs text-[#cfeaf0] mt-0.5">
              {t.addPond.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.detail.close}
            className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 flex items-center justify-center rounded-xl text-[#cfeaf0] hover:bg-white/10 hover:text-[#f2fbfd] transition-colors duration-150 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <AddPondForm
          key={`${editingPond?.id ?? 'new'}-${defaultStage}`}
          farmerSpecies={farmerSpecies}
          nextPondNumber={nextPondNumber}
          prefill={!editingPond}
          initialPond={editingPond}
          defaultLocation={defaultLocation}
          defaultStage={defaultStage}
          onAdd={(pond) => {
            onAdd(pond);
            onClose();
          }}
          onCancel={onClose}
          t={t}
        />
      </div>
    </div>
  );
}
