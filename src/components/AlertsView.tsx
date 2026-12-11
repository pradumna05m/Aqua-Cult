import React from 'react';
import { CheckCircle2, Droplets, TrendingUp } from 'lucide-react';
import type { Pond } from '../types';
import type { Translations } from '../i18n';
import { formatTimeSince } from '../i18n';
import { formatRupees, getPondLatestState } from '../utils/ammonia';
import {
  predictLatestPondRisk,
  type TrainedForest,
} from '../utils/randomForest';
import { SectionHeading, SpeciesIcon, StatusPill } from './Icons';

interface AlertsViewProps {
  ponds: Pond[];
  forest: TrainedForest | null;
  t: Translations;
  onAcknowledge: (pondId: string) => void;
  onRetest: (pondId: string) => void;
}

export function AlertsView({
  ponds,
  forest,
  t,
  onAcknowledge,
  onRetest,
}: AlertsViewProps) {
  const flagged = ponds
    .map((pond) => {
      const base = getPondLatestState(pond);
      const pred = predictLatestPondRisk(forest, pond);
      return {
        pond,
        state: {
          ...base,
          status: pred ? pred.status : base.status,
        },
        hasData: pred !== null,
      };
    })
    .filter((item) => item.hasData && item.state.status !== 'safe')
    .sort((a, b) => {
      if (a.state.status === b.state.status) {
        return b.state.nh3 - a.state.nh3;
      }
      return a.state.status === 'danger' ? -1 : 1;
    });

  return (
    <section className="stagger-children space-y-4">
      <div>
        <SectionHeading title={t.alerts.title} />
        <p className="text-xs text-[#cfeaf0] mt-1">
          {t.alerts.subtitle}
        </p>
      </div>

      {flagged.length === 0 ? (
        <div className="glass-card p-6 text-center">
          <div className="w-12 h-12 rounded-full bg-[#2ee6a6]/16 border border-[#2ee6a6]/35 text-[#6ef2c4] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="font-display text-base font-bold text-[#f2fbfd] mt-3">
            {t.alerts.allClearTitle}
          </h3>
          <p className="text-sm text-[#cfeaf0] mt-1">
            {t.alerts.allClearBody}
          </p>
        </div>
      ) : (
        <div className="stagger-children space-y-3.5">
          {flagged.map(({ pond, state }) => {
            const isDanger = state.status === 'danger';
            const steps = isDanger ? t.alerts.dangerSteps : t.alerts.watchSteps;
            const isAck =
              typeof pond.acknowledgedAt === 'number' &&
              state.latestReading !== null &&
              pond.acknowledgedAt >= state.latestReading.time;

            return (
              <article
                key={pond.id}
                className={`glass-card p-4 space-y-3 ${
                  isDanger ? 'border-[#ff5d5d]/50 shadow-[0_0_22px_rgba(255,93,93,0.22)]' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border ${
                        isDanger
                          ? 'bg-[#ff5d5d]/16 border-[#ff5d5d]/45 text-[#ff9494]'
                          : 'bg-[#ffb84d]/16 border-[#ffb84d]/45 text-[#ffd07b]'
                      }`}
                    >
                      <SpeciesIcon species={pond.species} className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-[#f2fbfd] truncate">
                        {pond.name}
                      </h3>
                      <div className="text-xs text-[#cfeaf0] flex items-center gap-1.5">
                        <span>{t.species[pond.species]}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {t.alerts.stockRisk}: {formatRupees(pond.stockValueInr)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <StatusPill status={state.status} label={t.status[state.status]} />
                </div>

                <div className="glass-subcard rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="text-[#cfeaf0]">
                      {t.home.nh3Label}:{' '}
                    </span>
                    <span className="font-bold tabular-nums text-[#f2fbfd]">
                      {state.nh3.toFixed(3)} mg/L
                    </span>
                    <span className="text-[#cfeaf0]/80 ml-1.5">
                      ({formatTimeSince(state.latestReading?.time ?? null, t)})
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-[#cfeaf0] shrink-0">
                    <TrendingUp className="w-3.5 h-3.5 text-[#4fd8e8]" aria-hidden="true" />
                    <span>
                      {state.trendDelta > 0.015 ? t.alerts.risingFast : t.alerts.steadyWatch}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-[#f2fbfd] mb-1.5">
                    {t.alerts.actionSteps}
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#cfeaf0]">
                    {steps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-bold text-[#4fd8e8] tabular-nums">
                          {idx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onAcknowledge(pond.id)}
                    className={`h-[56px] min-h-[56px] rounded-[18px] border text-xs font-semibold transition-transform duration-150 active:scale-[0.97] cursor-pointer ${
                      isAck
                        ? 'bg-[#2ee6a6]/16 border-[#2ee6a6]/45 text-[#6ef2c4]'
                        : 'border-white/25 text-[#f2fbfd] hover:bg-white/10'
                    }`}
                  >
                    {isAck ? t.alerts.acknowledged : t.alerts.acknowledge}
                  </button>
                  <button
                    type="button"
                    onClick={() => onRetest(pond.id)}
                    className="btn-primary-aqua h-[56px] min-h-[56px] text-xs inline-flex items-center justify-center gap-1.5 transition-transform duration-150 active:scale-[0.97] cursor-pointer"
                  >
                    <Droplets className="w-4 h-4" aria-hidden="true" />
                    <span>{t.alerts.testNow}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
