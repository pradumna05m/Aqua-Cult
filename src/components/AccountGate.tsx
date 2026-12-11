
import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Lock,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import type { LocalAccount } from '../types';
import type { Translations } from '../i18n';
import {
  generateSaltHex,
  hashPinSha256,
  verifyPinSha256,
} from '../utils/crypto';

interface AccountGateProps {
  existingAccounts: LocalAccount[];
  initialTab?: 'create' | 'signin';
  embedded?: boolean;
  onBack?: () => void;
  backLabel?: string;
  nextLabel?: string;
  onAccountCreated: (account: LocalAccount) => void;
  onSignedIn: (account: LocalAccount) => void;
  t: Translations;
}

function normalizeMobile(raw: string): string {
  return raw.replace(/\D/g, '').slice(0, 10);
}

export function AccountGate({
  existingAccounts,
  initialTab,
  embedded = false,
  onBack,
  backLabel,
  nextLabel,
  onAccountCreated,
  onSignedIn,
  t,
}: AccountGateProps) {
  const defaultTab: 'create' | 'signin' =
    initialTab ?? (existingAccounts.length > 0 ? 'signin' : 'create');

  const [tab, setTab] = useState<'create' | 'signin'>(defaultTab);
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState(
    existingAccounts.length === 1 && defaultTab === 'signin'
      ? existingAccounts[0].mobile
      : ''
  );
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const selectedAccount = existingAccounts.find(
    (account) => account.mobile === normalizeMobile(mobile)
  );

  // Accounts created by the earlier password version remain supported.
  const isLegacyPasswordAccount =
    tab === 'signin' &&
    !!selectedAccount?.passwordSalt &&
    !!selectedAccount?.passwordHash &&
    !(selectedAccount.pinSalt && selectedAccount.pinHash);

  const switchTab = (next: 'create' | 'signin') => {
    setTab(next);
    setPin('');
    setError('');

    if (next === 'signin' && !mobile && existingAccounts.length === 1) {
      setMobile(existingAccounts[0].mobile);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (submitting) return;

    const cleanMobile = normalizeMobile(mobile);
    const cleanPin = pin;

    if (tab === 'create') {
      const trimmedName = fullName.trim();

      if (!trimmedName) {
        setError(t.account.errorName);
        return;
      }

      if (!/^\d{10}$/.test(cleanMobile)) {
        setError(t.account.errorMobile);
        return;
      }

      if (!/^\d{4}$/.test(cleanPin)) {
        setError('Please create a PIN containing exactly 4 digits.');
        return;
      }

      if (existingAccounts.some((acc) => acc.mobile === cleanMobile)) {
        setError(
          'An account already exists for this mobile number. Please sign in.'
        );
        return;
      }

      setSubmitting(true);
      setError('');

      try {
        const pinSalt = generateSaltHex();
        const pinHash = await hashPinSha256(cleanPin, pinSalt);

        const account: LocalAccount = {
          fullName: trimmedName,
          mobile: cleanMobile,
          pinSalt,
          pinHash,
          createdAt: Date.now(),
        };

        setPin('');
        onAccountCreated(account);
      } catch {
        setError(t.account.errorCrypto);
      } finally {
        setSubmitting(false);
      }

      return;
    }

    if (!/^\d{10}$/.test(cleanMobile)) {
      setError(t.account.errorMobile);
      return;
    }

    if (!cleanPin) {
      setError(
        isLegacyPasswordAccount
          ? 'Please enter your password.'
          : 'Please enter your 4-digit PIN.'
      );
      return;
    }

    const match = existingAccounts.find(
      (acc) => acc.mobile === cleanMobile
    );

    if (!match) {
      setError(t.account.errorNoAccount);
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      let isValid = false;

      // Verify the original PIN for PIN-based accounts.
      if (match.pinSalt && match.pinHash) {
        if (!/^\d{4}$/.test(cleanPin)) {
          setError('Your PIN must contain exactly 4 digits.');
          return;
        }

        isValid = await verifyPinSha256(
          cleanPin,
          match.pinSalt,
          match.pinHash
        );
      }
      // Keep accounts created using the previous password version working.
      else if (match.passwordSalt && match.passwordHash) {
        isValid = await verifyPinSha256(
          cleanPin,
          match.passwordSalt,
          match.passwordHash
        );
      }

      if (!isValid) {
        setError('Incorrect PIN or password. Please try again.');
        setPin('');
        return;
      }

      setPin('');
      onSignedIn(match);
    } catch {
      setError(t.account.errorCrypto);
    } finally {
      setSubmitting(false);
    }
  };

  const innerContent = (
    <div className="space-y-4">
      <div
        role="tablist"
        className="grid grid-cols-2 gap-1.5 p-1 rounded-full glass-subcard"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'create'}
          onClick={() => switchTab('create')}
          className={`min-h-[44px] px-3 rounded-full text-xs font-bold transition-all duration-150 cursor-pointer ${
            tab === 'create'
              ? 'bg-[#19d3da] text-[#031a2b] shadow-sm'
              : 'text-[#cfeaf0] hover:text-[#f2fbfd]'
          }`}
        >
          {t.account.createTab}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'signin'}
          onClick={() => switchTab('signin')}
          className={`min-h-[44px] px-3 rounded-full text-xs font-bold transition-all duration-150 cursor-pointer ${
            tab === 'signin'
              ? 'bg-[#19d3da] text-[#031a2b] shadow-sm'
              : 'text-[#cfeaf0] hover:text-[#f2fbfd]'
          }`}
        >
          {t.account.signInTab}
        </button>
      </div>

      <div>
        <h2 className="text-xl font-extrabold text-[#f2fbfd] font-display">
          {tab === 'create'
            ? t.account.createTitle
            : t.account.signInTitle}
        </h2>

        {tab === 'signin' && (
          <p className="text-xs text-[#cfeaf0] mt-1">
            {isLegacyPasswordAccount
              ? 'Sign in using your mobile number and existing password.'
              : 'Sign in using your registered mobile number and 4-digit PIN.'}
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {tab === 'create' && (
          <div>
            <label
              htmlFor="account-fullname"
              className="block text-sm font-semibold text-[#f2fbfd] mb-1.5"
            >
              {t.account.fullNameLabel}
            </label>

            <div className="relative">
              <User
                className="w-4 h-4 text-[#19d3da] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />

              <input
                id="account-fullname"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (error) setError('');
                }}
                placeholder={t.account.fullNamePlaceholder}
                className="w-full min-h-[48px] pl-10 pr-4 rounded-2xl glass-input text-sm"
              />
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor="account-mobile"
            className="block text-sm font-semibold text-[#f2fbfd] mb-1.5"
          >
            {t.account.mobileLabel}
          </label>

          <div className="relative">
            <Phone
              className="w-4 h-4 text-[#19d3da] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />

            <input
              id="account-mobile"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              autoComplete="tel-national"
              value={mobile}
              onChange={(e) => {
                setMobile(normalizeMobile(e.target.value));
                if (error) setError('');
              }}
              placeholder={t.account.mobilePlaceholder}
              className="w-full min-h-[48px] pl-10 pr-4 rounded-2xl glass-input text-sm tabular-nums"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="account-pin"
            className="block text-sm font-semibold text-[#f2fbfd] mb-1.5"
          >
            {tab === 'create'
              ? 'Create 4-digit PIN'
              : isLegacyPasswordAccount
                ? 'Password'
                : '4-digit PIN'}
          </label>

          <div className="relative">
            <Lock
              className="w-4 h-4 text-[#19d3da] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />

            <input
              id="account-pin"
              type="password"
              inputMode={
                tab === 'create' || !isLegacyPasswordAccount
                  ? 'numeric'
                  : 'text'
              }
              autoComplete={
                tab === 'create' ? 'new-password' : 'current-password'
              }
              maxLength={
                tab === 'create' || !isLegacyPasswordAccount ? 4 : 64
              }
              value={pin}
              onChange={(e) => {
                const value =
                  tab === 'create' || !isLegacyPasswordAccount
                    ? e.target.value.replace(/\D/g, '').slice(0, 4)
                    : e.target.value.slice(0, 64);

                setPin(value);
                if (error) setError('');
              }}
              placeholder={
                tab === 'create'
                  ? 'Create your 4-digit PIN'
                  : isLegacyPasswordAccount
                    ? 'Enter your existing password'
                    : 'Enter your 4-digit PIN'
              }
              className="w-full min-h-[48px] pl-10 pr-4 rounded-2xl glass-input text-sm tabular-nums"
            />
          </div>

          {tab === 'create' && (
            <p className="text-[11px] text-[#cfeaf0] mt-1.5">
              Remember this PIN. You will use the same PIN whenever you sign in.
            </p>
          )}
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-2xl bg-[#ff5d5d]/16 border border-[#ff5d5d]/40 px-3.5 py-2.5 flex items-start gap-2 text-xs font-medium text-[#ffd4d4]"
          >
            <AlertCircle
              className="w-4 h-4 shrink-0 mt-0.5 text-[#ff5d5d]"
              aria-hidden="true"
            />
            <span>{error}</span>
          </div>
        )}

        {onBack ? (
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={onBack}
              className="h-[56px] min-h-[56px] rounded-[18px] border border-white/22 bg-white/8 text-[#f2fbfd] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-white/14 transition-all duration-150 active:scale-[0.97] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{backLabel ?? t.farmSetup.back}</span>
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary-aqua h-[56px] min-h-[56px] text-sm flex items-center justify-center gap-2 transition-transform duration-150 active:scale-[0.97] disabled:opacity-60 cursor-pointer"
            >
              <span>
                {tab === 'create'
                  ? nextLabel ?? t.farmSetup.next
                  : t.account.signInButton}
              </span>

              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary-aqua w-full h-[56px] min-h-[56px] text-base flex items-center justify-center gap-2 transition-transform duration-150 active:scale-[0.97] disabled:opacity-60 cursor-pointer"
          >
            <span>
              {submitting
                ? 'Please wait...'
                : tab === 'create'
                  ? t.account.createButton
                  : t.account.signInButton}
            </span>
          </button>
        )}

        <p className="text-xs text-[#cfeaf0] flex items-center justify-center gap-1.5 text-center pt-1">
          <ShieldCheck
            className="w-4 h-4 text-[#2ee6a6] shrink-0"
            aria-hidden="true"
          />
          <span>{t.account.savedOnPhone}</span>
        </p>
      </form>
    </div>
  );

  if (embedded) {
    return innerContent;
  }

  return (
    <section className="animate-enter max-w-md mx-auto">
      <div className="glass-card p-5">{innerContent}</div>
    </section>
  );
}
