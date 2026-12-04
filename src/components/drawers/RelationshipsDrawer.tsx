import React, { useState } from 'react';
import { PET_CATALOG } from '../../data/assets';
import { l, ROLE_LABELS, t } from '../../data/i18n';
import {
  DATING_ACTIONS,
  DATING_CHANNELS,
  getCountryRetirementSpec,
  MURDER_METHODS,
  PERSONALITY_TRAIT_LABELS,
  RING_TIERS,
  type DatingCandidate,
  type DatingChannelId,
  type MurderMethodId,
  type RingTierId,
} from '../../data/romanceRetirement';
import {
  calculateEstateTaxPreview,
  generateDatingCandidates,
  getAnnualRentUsd,
  getMurderMethodCostUsd,
  getParentRentApprovalChance,
  MAX_PARENT_RENT_YEARS,
  MIN_PARENT_RENT_YEARS,
  RENTAL_HOUSING_TIERS,
} from '../../game/engine';
import type { Person, RentalHousingTierId } from '../../types';
import { formatCurrency, formatCurrencyExact } from '../../utils/format';
import { ActionLogo } from '../ActionIcons';
import { AskMoneyModal } from '../AskMoneyModal';
import { NepoPanel } from '../NepoPanel';
import { NpcAvatar } from '../PlayerAvatar';
import { RivalsPanel } from '../RivalsPanel';
import { type ActionDrawerProps, SocialActionBtn } from './shared';

function getParentBondStatusBadge(relationship: number): {
  label: { en: string; vi: string };
  className: string;
} {
  if (relationship < 30) {
    return {
      label: { en: 'Estranged', vi: 'Xa cách' },
      className: 'bg-rose-100 border-rose-200 text-rose-800',
    };
  }
  if (relationship < 70) {
    return {
      label: { en: 'Strained', vi: 'Rạn nứt' },
      className: 'bg-amber-100 border-amber-200 text-amber-800',
    };
  }
  return {
    label: { en: 'Close', vi: 'Thân thiết' },
    className: 'bg-emerald-100 border-emerald-200 text-emerald-800',
  };
}

export const RelationshipsPanel: React.FC<ActionDrawerProps> = ({
  life,
  lang,
  currency,
  onSocialAction,
  onMeetNew,
  onAdoptPet,
  onAskParentMoney,
  onAskParentRent,
  onSiphonTax,
  onNepoRigJob,
  onNepoBailOut,
  onNepoCoverTracks,
  onInteractRival,
  onParentingAction,
  onDivorceSpouse,
  onUpdateWill,
  onChargeDatingChannelFee,
  onStartDating,
  onDatingAction,
  onProposeMarriage,
  onToggleStayAtHome,
  onPromoteBestFriend,
  onAttemptMurderNpc,
  onMentorHeir,
  onEstablishFamilyTrust,
}) => {
  type RelCategoryId =
    | 'lover'
    | 'parents'
    | 'children'
    | 'bestFriends'
    | 'friends'
    | 'acquaintances';
  const [relCat, setRelCat] = useState<RelCategoryId>('lover');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showPets, setShowPets] = useState(false);
  const [showNepoBox, setShowNepoBox] = useState(false);
  const [showMurderMenu, setShowMurderMenu] = useState(false);
  const [selectedRingId, setSelectedRingId] = useState<RingTierId>('classic_gold');
  const [datingChannel, setDatingChannel] = useState<DatingChannelId>('social_circle');
  const [candidates, setCandidates] = useState<DatingCandidate[]>([]);
  const [matchError, setMatchError] = useState<string | null>(null);
  const [askMoneyParent, setAskMoneyParent] = useState<Person | null>(null);
  const [askRentParent, setAskRentParent] = useState<Person | null>(null);
  const [askRentYears, setAskRentYears] = useState<number>(1);
  const hasPriorMultiYearRentSupport =
    (life.housing?.parentRentCompletedMultiYearTerms ?? 0) > 0;

  const retSpec = getCountryRetirementSpec(life.countryCode);
  const estatePreview = calculateEstateTaxPreview(life);
  const selectedPerson: Person | undefined = life.relationships.find(
    (p) => p.id === selectedId
  );

  if (selectedPerson) {
    const isRomantic =
      selectedPerson.role === 'partner' || selectedPerson.role === 'spouse';
    const isPet = selectedPerson.role === 'pet';
    const isParent =
      selectedPerson.role === 'mother' || selectedPerson.role === 'father';
    const isAdultHuman = !isPet && selectedPerson.age >= 18;
    const isEmployed = Boolean(life.career && !life.career.retired);
    const canPropose =
      selectedPerson.role === 'partner' &&
      life.age >= 18 &&
      selectedPerson.relationship >= 75 &&
      (selectedPerson.yearsDated ?? 0) >= 1;
    const isTutorAgeLocked = selectedPerson.role === 'child' && selectedPerson.age < 6;

    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => {
            setSelectedId(null);
            setShowMurderMenu(false);
          }}
          className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1"
        >
          ← {t('backBtn', lang)}
        </button>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold text-rose-700 flex items-center gap-1.5 flex-wrap">
                <span>
                  {l(ROLE_LABELS[selectedPerson.role], lang)}
                  {selectedPerson.petSpecies
                    ? ` · ${l(selectedPerson.petSpecies, lang)}`
                    : ''}
                </span>
                {selectedPerson.personalityTrait && (
                  <span className="px-1.5 py-0.5 rounded bg-white border border-rose-200 text-[10px] font-bold text-rose-800">
                    {l(PERSONALITY_TRAIT_LABELS[selectedPerson.personalityTrait], lang)}
                  </span>
                )}
              </div>
              <div className="text-lg font-extrabold text-slate-900">
                {selectedPerson.name}
              </div>
              <div className="text-xs text-slate-500">
                {t('ageLabel', lang)} {selectedPerson.age}
                {selectedPerson.role === 'partner' && (selectedPerson.yearsDated ?? 0) > 0
                  ? ` · ${selectedPerson.yearsDated} ${t('yearsShort', lang)}`
                  : ''}
              </div>
              {selectedPerson.jobTitle && !selectedPerson.officialTitle && (
                <div className="mt-1 text-xs font-bold text-indigo-700">
                  {t('parentJobLabel', lang)}: {l(selectedPerson.jobTitle, lang)}
                </div>
              )}
              {selectedPerson.officialTitle && (
                <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-amber-100 border border-amber-300 px-2 py-0.5 text-[10px] font-bold text-amber-950">
                  <span>{l(selectedPerson.officialTitle, lang)}</span>
                  {selectedPerson.officialRetired && (
                    <span className="text-rose-700">
                      · {t('nepoOfficialRetiredBadge', lang)}
                    </span>
                  )}
                </div>
              )}
              {isParent && selectedPerson.alive && (() => {
                const badge = getParentBondStatusBadge(selectedPerson.relationship);
                return (
                  <div
                    data-testid="parent-bond-status-badge"
                    className={`mt-1.5 inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-extrabold ${badge.className}`}
                  >
                    {l(badge.label, lang)}
                  </div>
                );
              })()}
              {selectedPerson.role === 'spouse' && selectedPerson.alive && (
                <div className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-emerald-100 border border-emerald-300 px-2 py-0.5 text-[10px] font-extrabold text-emerald-900">
                  {selectedPerson.stayAtHomeParent
                    ? l({ en: 'Stay-at-Home Parent', vi: 'Nội trợ Chăm sóc Gia đình' }, lang)
                    : t('dualIncomeBadge', lang)}
                </div>
              )}
            </div>
            {isPet ? (
              <ActionLogo name="pet" size={44} />
            ) : (
              <NpcAvatar
                person={selectedPerson}
                countryCode={life.countryCode}
                lang={lang}
                sizeClassName="w-14 h-14"
              />
            )}
          </div>

          {(isParent || isRomantic) && selectedPerson.alive && (
            <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-rose-200/70">
              <div className="rounded-xl bg-white/80 p-2 border border-rose-100">
                <div className="text-[10px] font-semibold text-slate-500">
                  {t('parentIncomeLabel', lang)}
                </div>
                <div className="text-xs font-extrabold font-mono-nums text-slate-900">
                  {formatCurrency(selectedPerson.annualIncome ?? 0, currency, lang)}
                </div>
              </div>
              <div className="rounded-xl bg-white/80 p-2 border border-rose-100">
                <div className="text-[10px] font-semibold text-slate-500">
                  {t('parentNetWorthLabel', lang)}
                </div>
                <div className="text-xs font-extrabold font-mono-nums text-emerald-700">
                  {formatCurrency(selectedPerson.netWorth ?? 0, currency, lang)}
                </div>
              </div>
            </div>
          )}

          <div className="mt-3">
            <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
              <span>{t('actionRelationships', lang)}</span>
              <span className="font-mono-nums">{selectedPerson.relationship}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-rose-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-rose-500 transition-all"
                style={{ width: `${selectedPerson.relationship}%` }}
              />
            </div>
          </div>
        </div>

        {/* Romantic Partner / Spouse Dedicated Actions & Proposal Hub */}
        {isRomantic && selectedPerson.alive && (
          <div className="rounded-2xl border border-pink-200 bg-pink-50/60 p-3.5 space-y-2.5">
            <div className="text-xs font-extrabold text-pink-950">
              {t('datingActionsTitle', lang)}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {DATING_ACTIONS.map((act) => (
                <button
                  key={act.id}
                  type="button"
                  disabled={
                    Boolean(life.actedThisYear[`date_${act.id}_${selectedPerson.id}`]) ||
                    life.cash < act.baseCostUsd
                  }
                  onClick={() => onDatingAction(selectedPerson.id, act.id)}
                  className="flex items-center gap-2 rounded-xl border border-pink-200 bg-white p-2 text-left text-[11px] font-bold text-slate-800 hover:bg-pink-50 disabled:opacity-45"
                >
                  <ActionLogo name={act.icon} size={26} />
                  <div className="min-w-0">
                    <div className="truncate">{l(act.label, lang)}</div>
                    <div className="text-[10px] font-mono-nums text-slate-500">
                      {formatCurrency(act.baseCostUsd, currency, lang)}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {selectedPerson.role === 'partner' && life.age >= 18 && (
              <div className="pt-2 border-t border-pink-200 space-y-2">
                <div className="flex items-center justify-between text-xs font-extrabold text-pink-950">
                  <span>{t('proposeMarriageTitle', lang)}</span>
                  {!canPropose && (
                    <span className="text-[10px] font-semibold text-pink-700">
                      {l({ en: 'Requires 75%+ & 1+ yr', vi: 'Cần ≥75% & ≥1 năm' }, lang)}
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {RING_TIERS.map((ring) => (
                    <button
                      key={ring.id}
                      type="button"
                      onClick={() => setSelectedRingId(ring.id)}
                      className={`rounded-xl border px-2 py-1.5 text-left text-[10px] font-bold transition ${
                        selectedRingId === ring.id
                          ? 'border-pink-500 bg-pink-100 text-pink-950'
                          : 'border-pink-200 bg-white text-slate-700'
                      }`}
                    >
                      <div className="truncate">{l(ring.name, lang)}</div>
                      <div className="font-mono-nums text-emerald-700">
                        {formatCurrency(ring.costUsd, currency, lang)}
                      </div>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  disabled={
                    !canPropose ||
                    life.cash <
                      (RING_TIERS.find((r) => r.id === selectedRingId)?.costUsd ?? 0)
                  }
                  onClick={() => onProposeMarriage(selectedPerson.id, selectedRingId)}
                  data-testid="propose-marriage-btn"
                  className="w-full h-9 rounded-xl bg-pink-600 text-white text-xs font-extrabold hover:bg-pink-700 disabled:opacity-45 flex items-center justify-center gap-2"
                >
                  <ActionLogo name="ring" size={20} />
                  <span>{t('proposeBtn', lang)}</span>
                </button>
              </div>
            )}

            {selectedPerson.role === 'spouse' && life.age >= 18 && (
              <div className="pt-2 border-t border-pink-200 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onToggleStayAtHome(selectedPerson.id)}
                  className="flex items-center gap-2 rounded-xl border border-indigo-200 bg-white p-2 text-left text-[11px] font-bold text-indigo-900 hover:bg-indigo-50"
                >
                  <ActionLogo name="stayAtHome" size={24} />
                  <span className="leading-tight">
                    {selectedPerson.stayAtHomeParent
                      ? t('stayAtHomeActiveBtn', lang)
                      : t('stayAtHomeToggleBtn', lang)}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDivorceSpouse(selectedPerson.id);
                    setSelectedId(null);
                  }}
                  className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-2 text-left text-[11px] font-bold text-rose-800 hover:bg-rose-100"
                >
                  <ActionLogo name="prenup" size={24} />
                  <span className="leading-tight">
                    {t('divorceBtn', lang)}
                    {selectedPerson.hasPrenup ? ` (${t('prenupActiveBadge', lang)})` : ''}
                  </span>
                </button>
              </div>
            )}
          </div>
        )}

        {selectedPerson.alive ? (
          <div className="grid grid-cols-2 gap-2.5">
            {isParent && (
              <SocialActionBtn
                icon="askMoney"
                label={t('askParentMoneyBtn', lang)}
                onClick={() => setAskMoneyParent(selectedPerson)}
              />
            )}
            {isParent && life.age >= 18 && (
              <SocialActionBtn
                icon="askRent"
                label={t('askParentRentBtn', lang)}
                onClick={() => {
                  setAskRentYears(1);
                  setAskRentParent(selectedPerson);
                }}
              />
            )}
            {selectedPerson.role === 'friend' &&
              !selectedPerson.isBestFriend &&
              selectedPerson.relationship >= 75 && (
                <SocialActionBtn
                  icon="bestFriend"
                  label={t('makeBestFriendBtn', lang)}
                  onClick={() => onPromoteBestFriend(selectedPerson.id)}
                />
              )}
            <SocialActionBtn
              icon="relationships"
              label={t('spendTime', lang)}
              onClick={() => onSocialAction(selectedPerson.id, 'spendTime')}
            />
            <SocialActionBtn
              icon="talk"
              label={t('compliment', lang)}
              onClick={() => onSocialAction(selectedPerson.id, 'compliment')}
            />
            {!isPet && (
              <SocialActionBtn
                icon="heartToHeart"
                label={t('heartToHeart', lang)}
                onClick={() => onSocialAction(selectedPerson.id, 'heartToHeart')}
              />
            )}
            {!isPet && (
              <SocialActionBtn
                icon="vacation"
                label={t('vacationTogether', lang)}
                onClick={() => onSocialAction(selectedPerson.id, 'vacationTogether')}
              />
            )}
            <SocialActionBtn
              icon="gift"
              label={t('giftSmall', lang)}
              onClick={() => onSocialAction(selectedPerson.id, 'giftSmall')}
            />
            <SocialActionBtn
              icon="gift"
              label={t('giftLuxury', lang)}
              onClick={() => onSocialAction(selectedPerson.id, 'giftLuxury')}
            />
            <SocialActionBtn
              icon="gift"
              label={t('giftExtravagant', lang)}
              onClick={() => onSocialAction(selectedPerson.id, 'giftExtravagant')}
            />
            {isAdultHuman && life.age >= 18 && (
              <SocialActionBtn
                icon="businessTogether"
                label={t('businessTogether', lang)}
                onClick={() => onSocialAction(selectedPerson.id, 'businessTogether')}
              />
            )}
            {isAdultHuman && life.age >= 18 && isEmployed && (
              <SocialActionBtn
                icon="jobReferral"
                label={t('jobReferral', lang)}
                onClick={() => onSocialAction(selectedPerson.id, 'jobReferral')}
              />
            )}
            {selectedPerson.role === 'child' && selectedPerson.age <= 17 && (
              <>
                <SocialActionBtn
                  icon="tutor"
                  disabled={isTutorAgeLocked || life.cash < retSpec.tutorFeeUsd}
                  testId="child-private-tutor-btn"
                  label={
                    isTutorAgeLocked
                      ? `${t('childTutorBtn', lang)} · ${t('tutorLockedAge6', lang)}`
                      : `${t('childTutorBtn', lang)} (${formatCurrency(retSpec.tutorFeeUsd, currency, lang)})`
                  }
                  onClick={() => onParentingAction(selectedPerson.id, 'tutor')}
                />
                <SocialActionBtn
                  icon="martialArts"
                  label={`${t('childMartialBtn', lang)} (${formatCurrency(800, currency, lang)})`}
                  onClick={() => onParentingAction(selectedPerson.id, 'martial_arts')}
                />
                <SocialActionBtn
                  icon="education"
                  label={t('childPushTrackBtn', lang)}
                  onClick={() => onParentingAction(selectedPerson.id, 'push_track')}
                />
                <SocialActionBtn
                  icon="gift"
                  label={`${t('childAllowanceBtn', lang)} (${formatCurrency(500, currency, lang)})`}
                  onClick={() => onParentingAction(selectedPerson.id, 'allowance')}
                />
              </>
            )}
            {selectedPerson.role === 'child' && life.age >= 60 && selectedPerson.age >= 16 && (
              <SocialActionBtn
                icon="mentorHeir"
                disabled={Boolean(life.actedThisYear[`mentor_${selectedPerson.id}`])}
                label={t('mentorHeirBtn', lang)}
                onClick={() => onMentorHeir(selectedPerson.id)}
              />
            )}
            {isRomantic && life.age >= 18 && (
              <SocialActionBtn
                icon="baby"
                label={t('haveBaby', lang)}
                onClick={() => onSocialAction(selectedPerson.id, 'haveBaby')}
              />
            )}
            {!isPet && (
              <SocialActionBtn
                icon="rumor"
                label={t('spreadRumor', lang)}
                onClick={() => onSocialAction(selectedPerson.id, 'spreadRumor')}
              />
            )}
            {!isPet && (
              <SocialActionBtn
                icon="activities"
                label={t('argue', lang)}
                onClick={() => onSocialAction(selectedPerson.id, 'argue')}
              />
            )}
            {!isPet && !isParent && (
              <SocialActionBtn
                icon="resign"
                label={t('cutTies', lang)}
                onClick={() => {
                  onSocialAction(selectedPerson.id, 'cutTies');
                  setSelectedId(null);
                }}
              />
            )}
            {selectedPerson.role === 'partner' && (
              <SocialActionBtn
                icon="crime"
                label={t('breakUp', lang)}
                onClick={() => {
                  onSocialAction(selectedPerson.id, 'breakUp');
                  setSelectedId(null);
                }}
              />
            )}
          </div>
        ) : (
          <div className="rounded-xl bg-slate-100 p-3 text-xs text-slate-600 text-center">
            {t('deceasedLabel', lang)}
          </div>
        )}

        {/* Murder / Assassination Submenu (Any Living Human NPC, Age 16+) */}
        {!isPet && selectedPerson.alive && life.age >= 16 && (
          <div className="rounded-2xl border border-rose-300 bg-rose-50/70 p-3 space-y-2">
            <button
              type="button"
              data-testid="npc-murder-toggle"
              onClick={() => setShowMurderMenu((v) => !v)}
              className="w-full flex items-center justify-between gap-2 text-left"
            >
              <div className="flex items-center gap-2">
                <ActionLogo name="murderAmbush" size={28} />
                <span className="text-xs font-black text-rose-900">
                  {t('murderMenuTitle', lang)}
                </span>
              </div>
              <span className="text-xs font-bold text-rose-700">
                {showMurderMenu ? '▲' : '▼'}
              </span>
            </button>
            {showMurderMenu && (
              <div className="space-y-2 pt-1">
                <p className="text-[10px] text-rose-800 leading-snug">
                  {t('murderWarningNote', lang)}
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {MURDER_METHODS.map((m) => {
                    const cost = getMurderMethodCostUsd(m.id, selectedPerson);
                    return (
                      <button
                        key={m.id}
                        type="button"
                        disabled={life.cash < cost}
                        data-testid={`npc-murder-${m.id}`}
                        onClick={() => {
                          onAttemptMurderNpc(selectedPerson.id, m.id);
                          setShowMurderMenu(false);
                        }}
                        className="flex items-center gap-2 rounded-xl border border-rose-200 bg-white p-2 text-left text-[11px] font-bold text-rose-950 hover:bg-rose-100 disabled:opacity-45"
                      >
                        <ActionLogo name={m.icon} size={24} />
                        <div className="min-w-0">
                          <div className="truncate">{l(m.name, lang)}</div>
                          <div className="text-[10px] font-mono-nums text-rose-700">
                            {cost > 0 ? formatCurrency(cost, currency, lang) : t('freeLabel', lang)}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {askMoneyParent && (
          <AskMoneyModal
            life={life}
            parent={askMoneyParent}
            lang={lang}
            currency={currency}
            onRequest={(parentId, amountUsd) => {
              onAskParentMoney(parentId, amountUsd);
              setAskMoneyParent(null);
            }}
            onClose={() => setAskMoneyParent(null)}
          />
        )}

        {askRentParent && (
          <div
            className="rounded-2xl border border-amber-300 bg-amber-50 p-3.5 space-y-2.5"
            data-testid="rel-ask-parent-rent-panel"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <ActionLogo name="askRent" size={28} />
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-amber-950 truncate">
                    {t('askParentRentTitle', lang)} · {askRentParent.name}
                  </div>
                  <div className="text-[10px] text-amber-800">
                    {t('parentNetWorthShortLabel', lang)}:{' '}
                    <span className="font-mono-nums font-bold">
                      {formatCurrency(
                        askRentParent.netWorth ?? 0,
                        lang === 'vi' || currency === 'VND' ? 'VND' : currency,
                        lang
                      )}
                    </span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAskRentParent(null);
                  setAskRentYears(1);
                }}
                className="text-xs font-bold text-slate-600 hover:text-slate-900 px-2 py-1"
              >
                ✕
              </button>
            </div>

            {hasPriorMultiYearRentSupport && (
              <div className="inline-block px-2 py-0.5 rounded bg-rose-100 border border-rose-300 text-[10px] font-extrabold text-rose-800">
                {t('parentRentRepeatPenaltyBadge', lang)}
              </div>
            )}

            <div className="rounded-xl bg-white border border-amber-200 p-2.5 space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-slate-700">
                  {t('parentRentYearsLabel', lang)}
                </span>
                <span
                  data-testid="rel-parent-rent-years-value"
                  className="font-mono-nums font-extrabold text-amber-900"
                >
                  {askRentYears}{' '}
                  {askRentYears === 1
                    ? t('parentRentYearsUnit', lang)
                    : t('parentRentYearsPluralUnit', lang)}
                </span>
              </div>
              <input
                type="range"
                min={MIN_PARENT_RENT_YEARS}
                max={MAX_PARENT_RENT_YEARS}
                step={1}
                value={askRentYears}
                data-testid="rel-parent-rent-years-slider"
                onChange={(e) => setAskRentYears(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
              <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono-nums">
                <span>
                  {MIN_PARENT_RENT_YEARS} {t('parentRentYearsUnit', lang)}
                </span>
                <span>{t('askParentRentHint', lang)}</span>
                <span>
                  {MAX_PARENT_RENT_YEARS} {t('parentRentYearsPluralUnit', lang)}
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              {RENTAL_HOUSING_TIERS.map((tier) => {
                const rentUsd = getAnnualRentUsd(tier.id, life.countryCode);
                const totalCostUsd = rentUsd * askRentYears;
                const oddsPct = Math.round(
                  getParentRentApprovalChance(askRentParent, rentUsd, life, askRentYears) * 100
                );
                const alreadyAsked = Boolean(
                  life.actedThisYear[`askRent_${askRentParent.id}`]
                );
                const displayCur = lang === 'vi' || currency === 'VND' ? 'VND' : currency;
                return (
                  <div
                    key={tier.id}
                    className="rounded-xl bg-white border border-amber-200 p-2.5 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <ActionLogo name={tier.icon} size={30} />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 truncate">
                          {l(tier.name, lang)}
                        </div>
                        <div className="text-[10px] font-mono-nums text-slate-600">
                          {formatCurrency(totalCostUsd, displayCur, lang)} ({askRentYears}
                          {lang === 'vi' ? 'n' : 'y'}) · {t('approvalOddsLabel', lang)}:{' '}
                          <span
                            data-testid={`rel-rent-odds-${tier.id}`}
                            className={
                              oddsPct >= 55
                                ? 'text-emerald-700 font-bold'
                                : oddsPct >= 25
                                ? 'text-amber-700 font-bold'
                                : 'text-rose-700 font-bold'
                            }
                          >
                            {oddsPct}%
                          </span>
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={alreadyAsked}
                      onClick={() => {
                        onAskParentRent(askRentParent.id, tier.id, askRentYears);
                        setAskRentParent(null);
                        setAskRentYears(1);
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold shrink-0 disabled:opacity-40"
                    >
                      {t('sendRentRequestBtn', lang)}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  const isEmployed = Boolean(life.career && !life.career.retired);

  // Partition relationships into 6 clean categories
  const loverList = life.relationships.filter(
    (p) => p.role === 'partner' || p.role === 'spouse'
  );
  const parentsList = life.relationships.filter(
    (p) => p.role === 'mother' || p.role === 'father'
  );
  const childrenList = life.relationships.filter((p) => p.role === 'child');
  const bestFriendsList = life.relationships.filter(
    (p) => p.role === 'friend' && (p.isBestFriend || (p.alive && p.relationship >= 85))
  );
  const friendsList = life.relationships.filter(
    (p) => p.role === 'friend' && !(p.isBestFriend || (p.alive && p.relationship >= 85))
  );
  const acquaintancesList = life.relationships.filter(
    (p) =>
      p.role !== 'partner' &&
      p.role !== 'spouse' &&
      p.role !== 'mother' &&
      p.role !== 'father' &&
      p.role !== 'child' &&
      p.role !== 'friend'
  );
  const rivalsCount = (life.rivals ?? []).filter((r) => !r.defeated).length;

  const relCategories: Array<{ id: RelCategoryId; label: string; count: number }> = [
    { id: 'lover', label: t('relCatLover', lang), count: loverList.length },
    { id: 'parents', label: t('relCatParents', lang), count: parentsList.length },
    { id: 'children', label: t('relCatChildren', lang), count: childrenList.length },
    { id: 'bestFriends', label: t('relCatBestFriends', lang), count: bestFriendsList.length },
    { id: 'friends', label: t('relCatFriends', lang), count: friendsList.length },
    {
      id: 'acquaintances',
      label: t('relCatAcquaintances', lang),
      count: acquaintancesList.length + rivalsCount,
    },
  ];

  const activeCategoryPeople =
    relCat === 'lover'
      ? loverList
      : relCat === 'parents'
        ? parentsList
        : relCat === 'children'
          ? childrenList
          : relCat === 'bestFriends'
            ? bestFriendsList
            : relCat === 'friends'
              ? friendsList
              : acquaintancesList;

  const emptyCategoryMsg =
    relCat === 'lover'
      ? t('relEmptyLover', lang)
      : relCat === 'parents'
        ? t('relEmptyParents', lang)
        : relCat === 'children'
          ? t('relEmptyChildren', lang)
          : relCat === 'bestFriends'
            ? t('relEmptyBestFriends', lang)
            : relCat === 'friends'
              ? t('relEmptyFriends', lang)
              : t('relEmptyAcquaintances', lang);

  const handleSearchCandidates = (channelId: DatingChannelId) => {
    setDatingChannel(channelId);
    const res = generateDatingCandidates(life, channelId);
    if (res.error) {
      setMatchError(l(res.error, lang));
      setCandidates([]);
      return;
    }
    setMatchError(null);
    if (res.life.cash !== life.cash) {
      onChargeDatingChannelFee(res.life);
    }
    setCandidates(res.candidates);
  };

  return (
    <div className="space-y-4">
      {/* 6 Categorized Relationship Tabs with Live Count Badges */}
      <div
        className="flex items-center gap-1.5 overflow-x-auto pb-1 life-scroll"
        role="tablist"
        data-testid="rel-category-tabs"
      >
        {relCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={relCat === cat.id}
            data-testid={`rel-cat-${cat.id}`}
            onClick={() => setRelCat(cat.id)}
            className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[11px] font-extrabold border transition-colors ${
              relCat === cat.id
                ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span>{cat.label}</span>
            <span
              className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono-nums leading-none ${
                relCat === cat.id
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {cat.count}
            </span>
          </button>
        ))}
      </div>

      {/* Quick Connect Actions */}
      <div className={`grid gap-2 ${isEmployed ? 'grid-cols-3' : 'grid-cols-2'}`}>
        <button
          type="button"
          onClick={() => onMeetNew('friend')}
          className="flex flex-col items-center gap-1.5 rounded-2xl border border-slate-200 p-2.5 bg-slate-50 hover:bg-slate-100 transition-colors"
        >
          <ActionLogo name="talk" size={30} />
          <span className="text-[11px] font-bold text-slate-800 text-center leading-tight">
            {t('makeFriend', lang)}
          </span>
        </button>
        {isEmployed && (
          <button
            type="button"
            onClick={() => onMeetNew('coworker')}
            className="flex flex-col items-center gap-1.5 rounded-2xl border border-cyan-200 p-2.5 bg-cyan-50/70 hover:bg-cyan-100/70 transition-colors"
          >
            <ActionLogo name="coworker" size={30} />
            <span className="text-[11px] font-bold text-cyan-950 text-center leading-tight">
              {t('meetCoworker', lang)}
            </span>
          </button>
        )}
        <button
          type="button"
          onClick={() => setShowPets((v) => !v)}
          className="flex flex-col items-center gap-1.5 rounded-2xl border border-slate-200 p-2.5 bg-slate-50 hover:bg-slate-100 transition-colors"
        >
          <ActionLogo name="pet" size={30} />
          <span className="text-[11px] font-bold text-slate-800 text-center leading-tight">
            {t('adoptPet', lang)}
          </span>
        </button>
      </div>

      {showPets && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3 space-y-2">
          {PET_CATALOG.map((pet) => (
            <div
              key={pet.id}
              className="flex items-center justify-between gap-2 bg-white rounded-xl p-2.5 border border-amber-100"
            >
              <div className="flex items-center gap-2.5">
                <ActionLogo name="pet" size={30} />
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    {l(pet.species, lang)}
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono-nums">
                    {formatCurrency(pet.adoptionFee, currency, lang)}
                  </div>
                </div>
              </div>
              <button
                type="button"
                disabled={life.cash < pet.adoptionFee}
                onClick={() => {
                  onAdoptPet(pet.id);
                  setShowPets(false);
                }}
                className="h-8 px-3 rounded-lg bg-amber-500 text-white text-xs font-bold disabled:opacity-40"
              >
                {t('buyBtn', lang)}
              </button>
            </div>
          ))}
        </div>
      )}

      {relCat === 'parents' && life.nepo?.isNepoBaby && (
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => setShowNepoBox((v) => !v)}
            className="w-full flex items-center justify-between gap-2.5 rounded-2xl border border-amber-300 bg-amber-50 p-3 text-left hover:bg-amber-100/70 transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <ActionLogo name="nepoCrown" size={34} />
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-amber-950">
                  {t('nepoPanelTitle', lang)}
                </div>
                <div className="text-[11px] text-amber-800 truncate">
                  {life.nepo.protectionActive
                    ? t('nepoProtectionActive', lang)
                    : t('nepoProtectionLost', lang)}
                </div>
              </div>
            </div>
            <span className="text-xs font-bold text-amber-900 shrink-0">
              {showNepoBox ? '▲' : '▼'}
            </span>
          </button>
          {showNepoBox && (
            <NepoPanel
              life={life}
              lang={lang}
              currency={currency}
              onSiphonTax={onSiphonTax}
              onRigCareer={onNepoRigJob}
              onBailOut={onNepoBailOut}
              onCoverTracks={onNepoCoverTracks}
            />
          )}
        </div>
      )}

      {/* Active Category NPC Cards */}
      {activeCategoryPeople.length === 0 ? (
        <div
          className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 text-center"
          data-testid={`rel-empty-${relCat}`}
        >
          {emptyCategoryMsg}
        </div>
      ) : (
        <div className="space-y-2">
          {activeCategoryPeople.map((person) => {
            const isParent = person.role === 'mother' || person.role === 'father';
            const isChild = person.role === 'child';
            const isTutorLocked = isChild && person.age < 6;
            return (
              <div
                key={person.id}
                className="rounded-2xl border border-slate-200 bg-white p-3 hover:border-rose-300 transition-colors space-y-2"
              >
                <div className="flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedId(person.id)}
                    className="flex items-center gap-3 min-w-0 flex-1 text-left"
                  >
                    {person.role === 'pet' ? (
                      <ActionLogo name="pet" size={36} />
                    ) : (
                      <NpcAvatar
                        person={person}
                        countryCode={life.countryCode}
                        lang={lang}
                        sizeClassName="w-11 h-11"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold text-slate-900 truncate flex items-center gap-1.5">
                        <span className="truncate">{person.name}</span>
                        {isParent && person.alive && (() => {
                          const badge = getParentBondStatusBadge(person.relationship);
                          return (
                            <span
                              className={`px-1.5 py-0.5 rounded border text-[9px] font-extrabold shrink-0 ${badge.className}`}
                            >
                              {l(badge.label, lang)}
                            </span>
                          );
                        })()}
                        {person.role === 'spouse' && person.alive && (
                          <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-[9px] font-extrabold text-emerald-800 shrink-0">
                            {person.stayAtHomeParent
                              ? l({ en: 'Home', vi: 'Nội trợ' }, lang)
                              : '50/50'}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500">
                        {l(ROLE_LABELS[person.role], lang)} · {t('ageLabel', lang)}{' '}
                        {person.age}
                        {!person.alive ? ` · ${t('deceasedLabel', lang)}` : ''}
                      </div>
                      {person.officialTitle && (
                        <div className="text-[11px] font-bold text-amber-800 mt-0.5 leading-snug">
                          {l(person.officialTitle, lang)}
                          {person.officialRetired
                            ? ` (${t('nepoOfficialRetiredBadge', lang)})`
                            : ''}
                        </div>
                      )}
                      {(isParent || person.role === 'partner' || person.role === 'spouse') &&
                        person.jobTitle &&
                        !person.officialTitle && (
                          <div className="text-[11px] font-bold text-indigo-700 mt-0.5 truncate">
                            {l(person.jobTitle, lang)}
                          </div>
                        )}
                      {isParent && person.alive && (
                        <div className="text-[11px] font-mono-nums font-semibold text-emerald-700 mt-0.5 truncate">
                          {t('parentNetWorthLabel', lang)}: {formatCurrency(person.netWorth ?? 0, currency, lang)}
                        </div>
                      )}
                    </div>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    {isParent && person.alive && (
                      <button
                        type="button"
                        onClick={() => setAskMoneyParent(person)}
                        title={t('askParentMoneyBtn', lang)}
                        className="h-8 px-2 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-800 hover:bg-emerald-100 flex items-center gap-1"
                      >
                        <ActionLogo name="askMoney" size={18} />
                        <span className="hidden sm:inline">{t('askParentMoneyBtn', lang)}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedId(person.id)}
                      className="w-16 shrink-0 text-right"
                    >
                      <div className="text-[11px] font-bold font-mono-nums text-slate-700 mb-1">
                        {person.alive ? `${person.relationship}%` : '—'}
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            person.relationship >= 60 ? 'bg-emerald-500' : 'bg-rose-500'
                          }`}
                          style={{ width: `${person.alive ? person.relationship : 0}%` }}
                        />
                      </div>
                    </button>
                  </div>
                </div>

                {/* Inline Age-Gated Private Tutor Status on Child Cards */}
                {isChild && person.alive && person.age <= 17 && (
                  <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-100">
                    <button
                      type="button"
                      disabled={isTutorLocked || life.cash < retSpec.tutorFeeUsd}
                      data-testid={`child-card-tutor-${person.id}`}
                      onClick={() => onParentingAction(person.id, 'tutor')}
                      className="flex-1 h-8 px-2.5 rounded-lg border border-sky-200 bg-sky-50 text-[11px] font-bold text-sky-900 hover:bg-sky-100 disabled:opacity-55 disabled:bg-slate-100 disabled:text-slate-500 disabled:border-slate-200 truncate"
                    >
                      {isTutorLocked
                        ? `${t('childTutorBtn', lang)} · ${t('tutorLockedAge6', lang)}`
                        : `${t('childTutorBtn', lang)} (${formatCurrency(retSpec.tutorFeeUsd, currency, lang)})`}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Find Love 3-Channel Matchmaking Hub (Inside Lover Category) */}
      {relCat === 'lover' && loverList.filter((p) => p.alive).length === 0 && (
        <div
          className="rounded-2xl border border-pink-200 bg-pink-50/70 p-3.5 space-y-3"
          data-testid="find-love-hub"
        >
          <div className="flex items-center gap-2.5">
            <ActionLogo name="findLove" size={34} />
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-pink-950">
                {t('findLoveTitle', lang)}
              </div>
              <div className="text-[10px] text-pink-800">
                {life.age < 16
                  ? t('findLoveUnderageNote', lang)
                  : l(
                      {
                        en: 'Choose a search channel to meet local, country-authentic romantic candidates.',
                        vi: 'Chọn kênh kết nối để làm quen các đối tượng phù hợp tại địa phương.',
                      },
                      lang
                    )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {DATING_CHANNELS.map((ch) => {
              const disabled = life.age < ch.minAge || life.cash < ch.baseFeeUsd;
              return (
                <div
                  key={ch.id}
                  className={`rounded-xl border bg-white p-2.5 flex items-center justify-between gap-2 ${
                    datingChannel === ch.id ? 'border-pink-400' : 'border-pink-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ActionLogo name={ch.icon} size={32} />
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold text-slate-900 truncate">
                        {l(ch.name, lang)}
                      </div>
                      <div className="text-[10px] text-slate-500 leading-snug">
                        {l(ch.description, lang)}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={disabled}
                    data-testid={`dating-channel-${ch.id}`}
                    onClick={() => handleSearchCandidates(ch.id)}
                    className="shrink-0 h-8 px-2.5 rounded-lg bg-pink-600 text-white text-[10px] font-extrabold hover:bg-pink-700 disabled:opacity-40 font-mono-nums"
                  >
                    {ch.baseFeeUsd > 0
                      ? formatCurrency(ch.baseFeeUsd, currency, lang)
                      : t('searchCandidatesBtn', lang)}
                  </button>
                </div>
              );
            })}
          </div>

          {matchError && (
            <div className="text-[11px] font-bold text-rose-700 text-center">{matchError}</div>
          )}

          {candidates.length > 0 && (
            <div className="space-y-2 pt-1">
              {candidates.map((cand) => (
                <div
                  key={cand.id}
                  className="rounded-xl border border-pink-200 bg-white p-2.5 flex items-center justify-between gap-2.5"
                >
                  <NpcAvatar
                    npc={{
                      id: cand.id,
                      name: cand.name,
                      gender: cand.gender,
                      age: cand.age,
                      looks: cand.looks,
                      race: cand.race,
                      skinTone: cand.skinTone,
                      hairColor: cand.hairColor,
                      eyeColor: cand.eyeColor,
                    }}
                    countryCode={life.countryCode}
                    lang={lang}
                    sizeClassName="w-11 h-11"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-extrabold text-slate-900 truncate">
                        {cand.name}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        ({cand.age})
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-pink-100 text-[9px] font-extrabold text-pink-900">
                        {l(PERSONALITY_TRAIT_LABELS[cand.personalityTrait], lang)}
                      </span>
                    </div>
                    <div className="text-[10px] font-bold text-indigo-700 truncate">
                      {l(cand.occupation, lang)}
                    </div>
                    <div className="text-[10px] font-mono-nums text-slate-600 mt-0.5">
                      {t('netPayLabel', lang)}: {formatCurrency(cand.netAnnualIncomeUsd, currency, lang)} ·{' '}
                      {t('netWorth', lang)}: {formatCurrency(cand.netWorthUsd, currency, lang)}
                    </div>
                    <div className="text-[10px] text-slate-500">
                      {t('statLooks', lang)} {cand.looks}% · {t('statSmarts', lang)} {cand.smarts}%
                    </div>
                  </div>
                  <button
                    type="button"
                    data-testid={`ask-out-${cand.id}`}
                    onClick={() => {
                      onStartDating(cand);
                      setCandidates([]);
                    }}
                    className="shrink-0 h-8 px-2.5 rounded-lg bg-rose-600 text-white text-[11px] font-extrabold hover:bg-rose-700"
                  >
                    {t('startDatingBtn', lang)}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Rivals live cleanly under Acquaintances */}
      {relCat === 'acquaintances' && life.age >= 10 && (
        <RivalsPanel
          life={life}
          lang={lang}
          onInteractRival={onInteractRival}
        />
      )}

      {/* Will, Country Estate Tax Preview & Family Trust Planner */}
      {life.age >= 18 && (
        <div
          className="rounded-2xl border border-purple-200 bg-purple-50/70 p-3.5 space-y-2.5"
          data-testid="will-testament-section"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <ActionLogo name="willDoc" size={34} />
              <div className="text-xs font-black text-purple-950">
                {t('willSectionTitle', lang)}
              </div>
            </div>
            {life.will?.familyTrustEstablished && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-[9px] font-black text-white">
                {t('familyTrustActiveBadge', lang)} (-{estatePreview.trustShieldPct}%)
              </span>
            )}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { mode: 'equal' as const, label: t('willEqual', lang) },
                { mode: 'single_heir' as const, label: t('willSingleHeir', lang) },
                { mode: 'charity' as const, label: t('willCharity', lang) },
              ] as const
            ).map((opt) => {
              const active = (life.will?.mode ?? 'equal') === opt.mode;
              return (
                <button
                  key={opt.mode}
                  type="button"
                  onClick={() => {
                    const firstChild = life.relationships.find((p) => p.role === 'child' && p.alive);
                    onUpdateWill({
                      ...life.will,
                      mode: opt.mode,
                      chosenHeirId:
                        opt.mode === 'single_heir'
                          ? life.will?.chosenHeirId ?? firstChild?.id ?? null
                          : null,
                    });
                  }}
                  className={`rounded-xl border px-2 py-2 text-[10px] font-extrabold text-center leading-tight transition ${
                    active
                      ? 'bg-purple-700 text-white border-purple-700 shadow-xs'
                      : 'bg-white text-purple-900 border-purple-200 hover:bg-purple-100'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          {life.will?.mode === 'single_heir' && (
            <select
              value={life.will.chosenHeirId ?? ''}
              onChange={(e) =>
                onUpdateWill({
                  ...life.will,
                  mode: 'single_heir',
                  chosenHeirId: e.target.value || null,
                })
              }
              className="w-full h-9 rounded-xl border border-purple-300 bg-white px-2.5 text-xs font-bold text-slate-800"
            >
              {life.relationships
                .filter((p) => p.role === 'child' && p.alive)
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({t('ageLabel', lang)} {c.age})
                  </option>
                ))}
            </select>
          )}

          {/* Country Estate Tax & Family Trust Planner */}
          <div className="rounded-xl border border-purple-200 bg-white p-2.5 space-y-1.5 text-[11px]">
            <div className="font-extrabold text-purple-950 flex items-center justify-between gap-2">
              <span>{t('estateTaxPreviewTitle', lang)}</span>
              <span className="font-mono-nums text-rose-700">
                -{formatCurrency(estatePreview.estimatedTaxUsd, currency, lang)} ({estatePreview.effectiveTaxRatePct}%)
              </span>
            </div>
            <div className="text-[10px] text-slate-600">{l(estatePreview.label, lang)}</div>
            {life.age >= 60 && !life.will?.familyTrustEstablished && (
              <button
                type="button"
                disabled={life.cash < estatePreview.trustSetupFeeUsd}
                data-testid="establish-family-trust-btn"
                onClick={onEstablishFamilyTrust}
                className="w-full h-8 rounded-lg bg-purple-700 text-white text-[11px] font-extrabold hover:bg-purple-800 disabled:opacity-45 flex items-center justify-center gap-1.5"
              >
                <ActionLogo name="familyTrust" size={18} />
                <span>
                  {t('familyTrustBtn', lang)} ({formatCurrency(estatePreview.trustSetupFeeUsd, currency, lang)})
                </span>
              </button>
            )}
          </div>
        </div>
      )}

      {askMoneyParent && (
        <AskMoneyModal
          life={life}
          parent={askMoneyParent}
          lang={lang}
          currency={currency}
          onRequest={(parentId, amountUsd) => {
            onAskParentMoney(parentId, amountUsd);
            setAskMoneyParent(null);
          }}
          onClose={() => setAskMoneyParent(null)}
        />
      )}
    </div>
  );
};
