import React, { useEffect, useState } from 'react';
import { AlertCircle, Calendar, Check, Users, X } from 'lucide-react';
import type { Pond } from '../types';
import type { Translations } from '../i18n';
import { getTodayDateInputValue } from '../utils/species';

interface StockPondModalProps {
  pond: Pond | null;
  onClose: () => void;
  onConfirmStock: (pondId: string, stockingDate: string, animalCount: number) => void;
  t: Translations;
}

export function StockPondModal({
  pond,
  onClose,
  onConfirmStock,
  t,
}: StockPondModalProps) {
  const [stockingDate, setStockingDate] = useState(getTodayDateInputValue());
  const [animalCountText, setAnimalCountText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!pond) return;
    setStockingDate(pond.stockingDate || getTodayDateInputValue());
    setAnimalCountText(
      pond.animalCount !== undefined && pond.animalCount > 0
        ? String(pond.animalCount)
        : ''
    );
    setError('');
  }, [pond?.id]);

  if (!pond) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(stockingDate)) {
      setError(t.culture.stockErrorDate);
      return;
    }
    const parsedCount = Number(animalCountText.trim());
    if (!Number.isFinite(parsedCount) || parsedCount < 1) {
      setError(t.culture.stockErrorCount);
      return;
    }

    onConfirmStock(pond.id, stockingDate, Math.round(parsedCount));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#02121e]/70 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stock-pond-title"
    >
      <div className="animate-enter glass-modal w-full sm:max-w-md rounded-t-[24px] sm:rounded-[24px] p-5 pb-7 sm:pb-5 text-[#f2fbfd]">
        <div className="w-10 h-1.5 bg-white/25 rounded-full mx-auto mb-4 sm:hidden" />

        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h2
              id="stock-pond-title"
              className="text-lg font-extrabold text-[#f2fbfd] font-display"
            >
              {t.culture.stockModalTitle}
            </h2>
            <p className="text-xs text-[#cfeaf0] mt-0.5">
              {t.culture.stockModalSubtitle(pond.name)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.detail.close}
            className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 flex items-center justify-center rounded-xl text-[#cfeaf0] hover:bg-white/10 hover:text-[#f2fbfd] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="stock-date-input"
              className="block text-sm font-semibold text-[#f2fbfd] mb-1.5"
            >
              {t.culture.stockDateLabel}
            </label>
            <div className="relative">
              <Calendar
                className="w-4 h-4 text-[#19d3da] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="stock-date-input"
                type="date"
                value={stockingDate}
                onChange={(e) => {
                  setStockingDate(e.target.value);
                  if (error) setError('');
                }}
                className="w-full min-h-[48px] pl-10 pr-4 rounded-2xl glass-input text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="stock-count-input"
              className="block text-sm font-semibold text-[#f2fbfd] mb-1.5"
            >
              {t.culture.animalCountLabel}
            </label>
            <div className="relative">
              <Users
                className="w-4 h-4 text-[#19d3da] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="stock-count-input"
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                placeholder={t.culture.animalCountPlaceholder}
                value={animalCountText}
                onChange={(e) => {
                  setAnimalCountText(e.target.value);
                  if (error) setError('');
                }}
                className="w-full min-h-[48px] pl-10 pr-4 rounded-2xl glass-input text-sm tabular-nums"
              />
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-2xl bg-[#ff5d5d]/16 border border-[#ff5d5d]/40 px-3.5 py-2.5 flex items-start gap-2 text-xs font-medium text-[#ffd4d4]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="h-[52px] min-h-[52px] rounded-[18px] border border-white/22 bg-white/8 text-[#f2fbfd] text-sm font-semibold hover:bg-white/14 cursor-pointer"
            >
              {t.addPond.cancel}
            </button>
            <button
              type="submit"
              className="btn-primary-aqua h-[52px] min-h-[52px] text-sm inline-flex items-center justify-center gap-1.5 active:scale-[0.97] cursor-pointer px-3"
            >
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{t.culture.iveStockedButton}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
