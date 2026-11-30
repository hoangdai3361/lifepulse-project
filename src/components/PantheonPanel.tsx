import React, { useState } from 'react';
import { NEO_REALMS } from '../data/godhood';
import { l, t } from '../data/i18n';
import type { Language, LifeState, PantheonDemigod } from '../types';
import { ActionLogo } from './ActionIcons';

interface PantheonPanelProps {
  life: LifeState;
  lang: Language;
  onAnointChampion: (realmCode: 'VN' | 'US' | 'KR' | 'JP' | 'UK') => void;
  onResurrectLovedOne: (personId: string) => void;
  onInteractDemigod: (demigodId: string, action: 'bless' | 'strip' | 'banish') => void;
  onDuelRebelliousArchon: (demigod: PantheonDemigod) => void;
}

export const PantheonPanel: React.FC<PantheonPanelProps> = ({
  life,
  lang,
  onAnointChampion,
  onResurrectLovedOne,
  onInteractDemigod,
  onDuelRebelliousArchon,
}) => {
  const [selectedRealm, setSelectedRealm] = useState<'VN' | 'US' | 'KR' | 'JP' | 'UK'>('VN');
  const g = life.godhood;
  if (!g?.active) return null;

  const activeDemigods = g.pantheon.filter((p) => !p.banished);
  const resurrectedNames = new Set(activeDemigods.map((p) => p.name));
  const resurrectableLovedOnes = life.relationships.filter(
    (r) =>
      (r.role === 'spouse' ||
        r.role === 'partner' ||
        r.role === 'child' ||
        r.role === 'mother' ||
        r.role === 'father') &&
      !resurrectedNames.has(r.name)
  );

  return (
    <div className="space-y-4 text-indigo-50" data-testid="pantheon-panel">
      {/* Anoint Mortal Champion */}
      <div className="space-y-2.5 rounded-2xl border border-amber-400/40 bg-[#111022] p-3.5">
        <div className="flex items-center gap-2.5">
          <ActionLogo name="anointDemigod" size={38} />
          <div>
            <div className="text-xs font-extrabold text-amber-200">
              {t('anointChampionBtn', lang)}
            </div>
            <div className="text-[10px] text-indigo-300">
              {lang === 'vi'
                ? 'Chi phí: 600 tỷ Thần Lực · Bổ nhiệm Á Thần cai quản Tân Quốc Gia'
                : 'Cost: 600B Divine Power · Appoint an Immortal Archon over a Neo-Realm'}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {NEO_REALMS.map((r) => (
            <button
              key={r.countryCode}
              type="button"
              onClick={() => setSelectedRealm(r.countryCode)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                selectedRealm === r.countryCode
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-[#09090f] text-indigo-200 border border-indigo-500/30'
              }`}
            >
              {r.countryCode}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => onAnointChampion(selectedRealm)}
          data-testid="anoint-champion-btn"
          className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 px-3 py-2 text-xs font-extrabold text-slate-950 shadow hover:brightness-110"
        >
          {t('anointChampionBtn', lang)} ({selectedRealm})
        </button>
      </div>

      {/* Active Pantheon Roster */}
      <div className="space-y-2 rounded-2xl border border-indigo-500/30 bg-[#111022] p-3.5">
        <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
          {t('pantheonHubTitle', lang)} ({activeDemigods.length}/8)
        </div>
        {activeDemigods.length === 0 ? (
          <p className="text-xs text-indigo-300/80">
            {lang === 'vi'
              ? 'Chưa có Á Thần nào trong Điện Thần. Hãy phong thánh anh hùng phàm trần hoặc hồi sinh người thân.'
              : 'Your Pantheon hall stands silent. Anoint mortal champions or resurrect past loved ones below.'}
          </p>
        ) : (
          <div className="space-y-2.5">
            {activeDemigods.map((d) => (
              <div
                key={d.id}
                className={`rounded-xl border p-3 ${
                  d.rebellious
                    ? 'border-rose-500 bg-rose-950/40'
                    : 'border-indigo-500/25 bg-[#09090f]/80'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-xs font-extrabold text-amber-100">
                        {d.name}
                      </span>
                      <span className="rounded bg-indigo-900/70 px-1.5 py-0.5 text-[9px] font-bold text-indigo-200">
                        {d.realmCode} · R{d.divineRank}
                      </span>
                    </div>
                    <div className="text-[11px] text-indigo-300">{l(d.title, lang)}</div>
                  </div>
                  {d.rebellious && (
                    <span className="shrink-0 rounded bg-rose-600 px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                      {t('rebellionWarningBadge', lang)}
                    </span>
                  )}
                </div>

                {/* Devotion Bar */}
                <div className="mt-2">
                  <div className="flex justify-between text-[10px] font-bold text-indigo-200">
                    <span>{t('devotionLabel', lang)}</span>
                    <span>{d.devotion}%</span>
                  </div>
                  <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full ${
                        d.devotion >= 60
                          ? 'bg-amber-400'
                          : d.devotion >= 30
                          ? 'bg-orange-400'
                          : 'bg-rose-500'
                      }`}
                      style={{ width: `${d.devotion}%` }}
                    />
                  </div>
                </div>

                {/* Demigod Actions */}
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => onInteractDemigod(d.id, 'bless')}
                    className="rounded-lg bg-amber-500/20 px-2.5 py-1 text-[10px] font-bold text-amber-200 hover:bg-amber-500/30"
                  >
                    {t('blessArchonBtn', lang)} (250B)
                  </button>
                  <button
                    type="button"
                    onClick={() => onInteractDemigod(d.id, 'strip')}
                    className="rounded-lg bg-slate-800 px-2.5 py-1 text-[10px] font-bold text-slate-200 hover:bg-slate-700"
                  >
                    {t('stripArchonBtn', lang)}
                  </button>
                  <button
                    type="button"
                    onClick={() => onInteractDemigod(d.id, 'banish')}
                    className="rounded-lg bg-rose-950 px-2.5 py-1 text-[10px] font-bold text-rose-200 hover:bg-rose-900"
                  >
                    {t('banishArchonBtn', lang)}
                  </button>
                  {d.rebellious && (
                    <button
                      type="button"
                      onClick={() => onDuelRebelliousArchon(d)}
                      data-testid={`duel-archon-${d.id}`}
                      className="rounded-lg bg-rose-600 px-2.5 py-1 text-[10px] font-extrabold text-white hover:bg-rose-500"
                    >
                      {t('duelArchonBtn', lang)}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Resurrect Past Loved Ones */}
      {resurrectableLovedOnes.length > 0 && (
        <div className="space-y-2 rounded-2xl border border-pink-500/30 bg-[#111022] p-3.5">
          <div className="flex items-center gap-2">
            <ActionLogo name="resurrectLovedOne" size={32} />
            <div>
              <div className="text-xs font-extrabold text-pink-200">
                {t('resurrectLovedOneTitle', lang)}
              </div>
              <div className="text-[10px] text-indigo-300">
                {lang === 'vi' ? 'Chi phí: 900 tỷ Thần Lực' : 'Cost: 900B Divine Power'}
              </div>
            </div>
          </div>
          <div className="space-y-1.5">
            {resurrectableLovedOnes.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-xl border border-pink-500/20 bg-[#09090f]/80 px-2.5 py-2"
              >
                <div>
                  <div className="text-xs font-bold text-white">{p.name}</div>
                  <div className="text-[10px] capitalize text-pink-300">{p.role}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onResurrectLovedOne(p.id)}
                  data-testid={`resurrect-person-${p.id}`}
                  className="rounded-lg bg-pink-600 px-2.5 py-1 text-[10px] font-extrabold text-white hover:bg-pink-500"
                >
                  {t('resurrectBtn', lang)}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
