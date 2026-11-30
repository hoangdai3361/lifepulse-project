import React from 'react';
import { l, t } from '../data/i18n';
import type { RivalActionId } from '../game/engine';
import type { Gender, Language, LifeState } from '../types';
import { ActionLogo } from './ActionIcons';
import { NpcAvatar } from './PlayerAvatar';

function rivalGenderFromId(id: string): Gender {
  let acc = 0;
  for (let i = 0; i < id.length; i += 1) {
    acc = (acc * 31 + id.charCodeAt(i)) >>> 0;
  }
  return acc % 2 === 0 ? 'male' : 'female';
}

interface RivalsPanelProps {
  life: LifeState;
  lang: Language;
  onInteractRival: (rivalId: string, action: RivalActionId) => void;
}

export const RivalsPanel: React.FC<RivalsPanelProps> = ({
  life,
  lang,
  onInteractRival,
}) => {
  const activeRivals = (life.rivals ?? []).filter((r) => !r.defeated);

  return (
    <section className="space-y-2.5">
      <h3 className="text-xs font-extrabold text-orange-800 uppercase tracking-wide">
        {t('rivalsSectionTitle', lang)}
      </h3>

      {activeRivals.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-[11px] text-slate-500">
          {t('noRivalsHint', lang)}
        </div>
      ) : (
        <div className="space-y-2.5">
          {activeRivals.map((rival) => {
            const acted = Boolean(life.actedThisYear[`rival_${rival.id}`]);
            return (
              <div
                key={rival.id}
                className="rounded-2xl border border-orange-200 bg-orange-50/60 p-3 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <NpcAvatar
                      npc={{
                        id: rival.id,
                        name: rival.name,
                        gender: rivalGenderFromId(rival.id),
                        age: rival.age,
                        looks: 62,
                      }}
                      countryCode={life.countryCode}
                      lang={lang}
                      sizeClassName="w-10 h-10"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold text-slate-900 truncate">
                        {rival.name}
                      </div>
                      <div className="text-[11px] font-semibold text-orange-800 truncate">
                        {l(rival.title, lang)} · {t('ageLabel', lang)} {rival.age}
                      </div>
                    </div>
                  </div>
                  <div className="text-right text-[10px] font-bold font-mono-nums shrink-0 space-y-0.5">
                    <div className="text-rose-700">
                      {t('rivalHostilityLabel', lang)}: {rival.hostility}%
                    </div>
                    <div className="text-slate-700">
                      {t('rivalPowerLabel', lang)}: {rival.powerScore}%
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    disabled={acted}
                    onClick={() => onInteractRival(rival.id, 'sabotage')}
                    className="flex items-center gap-1.5 rounded-xl bg-white border border-rose-200 px-2 py-1.5 text-[11px] font-bold text-rose-800 hover:bg-rose-50 disabled:opacity-45"
                  >
                    <ActionLogo name="sabotage" size={22} />
                    <span className="truncate">{t('rivalSabotageBtn', lang)}</span>
                  </button>
                  <button
                    type="button"
                    disabled={acted}
                    onClick={() => onInteractRival(rival.id, 'poach')}
                    className="flex items-center gap-1.5 rounded-xl bg-white border border-amber-200 px-2 py-1.5 text-[11px] font-bold text-amber-900 hover:bg-amber-50 disabled:opacity-45"
                  >
                    <ActionLogo name="rival" size={22} />
                    <span className="truncate">{t('rivalPoachBtn', lang)}</span>
                  </button>
                  <button
                    type="button"
                    disabled={acted || life.cash < 50_000}
                    onClick={() => onInteractRival(rival.id, 'outbid')}
                    className="flex items-center gap-1.5 rounded-xl bg-white border border-emerald-200 px-2 py-1.5 text-[11px] font-bold text-emerald-800 hover:bg-emerald-50 disabled:opacity-45"
                  >
                    <ActionLogo name="investments" size={22} />
                    <span className="truncate">{t('rivalOutbidBtn', lang)}</span>
                  </button>
                  <button
                    type="button"
                    disabled={acted}
                    onClick={() => onInteractRival(rival.id, 'challenge')}
                    className="flex items-center gap-1.5 rounded-xl bg-white border border-purple-200 px-2 py-1.5 text-[11px] font-bold text-purple-800 hover:bg-purple-50 disabled:opacity-45"
                  >
                    <ActionLogo name="martialArts" size={22} />
                    <span className="truncate">{t('rivalChallengeBtn', lang)}</span>
                  </button>
                  <button
                    type="button"
                    disabled={acted}
                    onClick={() => onInteractRival(rival.id, 'peace')}
                    className="col-span-2 flex items-center justify-center gap-1.5 rounded-xl bg-white border border-slate-200 px-2 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-45"
                  >
                    <ActionLogo name="relationships" size={22} />
                    <span className="truncate">{t('rivalPeaceBtn', lang)}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
