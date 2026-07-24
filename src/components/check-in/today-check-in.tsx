"use client";

import { useMemo, useState, type ReactNode } from "react";
import { WorkoutPreviewCard } from "@/components/check-in/workout-preview-card";
import { ManualWorkoutBuilder } from "@/components/workout/manual-workout-builder";
import { WorkoutSession } from "@/components/workout/workout-session";
import { getWorkoutPreview } from "@/lib/workout-recommendation";
import type { WorkoutPreview } from "@/types/workout";
import {
  availableMinutesOptions,
  currentFeelingOptions,
  desiredFocusOptions,
  emptyTodayCheckIn,
  energyLevels,
  foodStatusOptions,
  sleepQualityOptions,
  sorenessLevels,
  sorenessZones,
  type CurrentFeeling,
  type SorenessLevel,
  type SorenessState,
  type SorenessZone,
  type TodayCheckInData,
  type TodayCheckInDraft
} from "@/types/check-in";
import {
  PageHeader,
  SectionTitle,
  StatusPill,
  SurfaceCard
} from "@/components/ui";

const sorenessZoneLabels: Record<SorenessZone, string> = {
  legs: "Ноги",
  glutes: "Ягодицы",
  back: "Спина",
  arms: "Руки",
  shoulders: "Плечи",
  core: "Пресс"
};

const sorenessLevelLabels: Record<SorenessLevel, string> = {
  none: "Нет",
  light: "Немного",
  strong: "Сильно"
};

const sleepQualityLabels = {
  poor: "Плохо",
  normal: "Нормально",
  good: "Хорошо"
} as const;

const foodStatusLabels = {
  ate_normal: "Поела нормально",
  ate_little: "Поела мало",
  did_not_eat: "Не ела"
} as const;

const currentFeelingLabels: Record<CurrentFeeling, string> = {
  normal: "Всё нормально",
  weakness: "Слабость",
  dizziness: "Головокружение",
  pain: "Боль",
  cold_sweat: "Холодный пот",
  near_fainting: "Предобморочное состояние"
};

const desiredFocusLabels = {
  planned: "По плану",
  lower_glutes: "Ноги и ягодицы",
  upper_body: "Верх тела",
  full_body: "Всё тело",
  recovery: "Восстановление",
  custom: "Сама выберу фокус"
} as const;

const sectionLabels = {
  energyLevel: "Энергия",
  availableMinutes: "Время",
  soreness: "Крепатура",
  sleepQuality: "Сон",
  foodStatus: "Еда",
  currentFeeling: "Самочувствие",
  desiredFocus: "Фокус"
} as const;

type SectionKey = keyof typeof sectionLabels;

function SelectButton({
  children,
  selected,
  onClick,
  compact = false
}: {
  children: ReactNode;
  selected: boolean;
  onClick: () => void;
  compact?: boolean;
}) {
  return (
    <button
      aria-pressed={selected}
      className={`min-h-12 rounded-2xl border px-3 text-sm font-bold outline-none transition active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
        compact ? "min-w-0" : "w-full"
      } ${
        selected
          ? "border-[var(--accent)] bg-[linear-gradient(105deg,rgba(185,92,255,0.22),rgba(255,95,200,0.14))] text-[var(--accent-soft)] shadow-[0_8px_24px_rgba(112,44,161,0.16)]"
          : "border-white/[0.08] bg-white/[0.035] text-[var(--soft)] hover:bg-white/[0.06]"
      }`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

function FieldSection({
  children,
  description,
  error,
  title
}: {
  children: ReactNode;
  description?: string;
  error: boolean;
  title: string;
}) {
  return (
    <SurfaceCard className={error ? "border-[var(--warning)]/60" : ""}>
      <fieldset className="space-y-4">
        <legend className="sr-only">{title}</legend>
        <div className="space-y-1">
          <SectionTitle>{title}</SectionTitle>
          {description ? (
            <p className="text-xs leading-5 text-[var(--muted)]">{description}</p>
          ) : null}
        </div>
        {children}
        {error ? (
          <p className="text-xs font-semibold text-[#e8cfac]">
            Выбери ответ, чтобы продолжить.
          </p>
        ) : null}
      </fieldset>
    </SurfaceCard>
  );
}

function getMissingSections(draft: TodayCheckInDraft): SectionKey[] {
  const missing: SectionKey[] = [];

  if (draft.energyLevel === null) missing.push("energyLevel");
  if (draft.availableMinutes === null) missing.push("availableMinutes");
  if (sorenessZones.some((zone) => draft.soreness[zone] === undefined)) {
    missing.push("soreness");
  }
  if (draft.sleepQuality === null) missing.push("sleepQuality");
  if (draft.foodStatus === null) missing.push("foodStatus");
  if (draft.currentFeeling === null) missing.push("currentFeeling");
  if (draft.desiredFocus === null) missing.push("desiredFocus");

  return missing;
}

function toCompletedCheckIn(
  draft: TodayCheckInDraft
): TodayCheckInData | null {
  if (getMissingSections(draft).length > 0) return null;

  return {
    energyLevel: draft.energyLevel!,
    availableMinutes: draft.availableMinutes!,
    soreness: draft.soreness as SorenessState,
    sleepQuality: draft.sleepQuality!,
    foodStatus: draft.foodStatus!,
    currentFeeling: draft.currentFeeling!,
    desiredFocus: draft.desiredFocus!
  };
}

function SummaryRow({
  label,
  value
}: {
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="flex min-h-13 items-start justify-between gap-5 border-b border-white/[0.07] py-3 last:border-0">
      <span className="text-sm text-[var(--muted)]">{label}</span>
      <span className="max-w-[62%] text-right text-sm font-bold text-[var(--foreground)]">
        {value}
      </span>
    </div>
  );
}

function CheckInSummary({
  data,
  onEdit
}: {
  data: TodayCheckInData;
  onEdit: () => void;
}) {
  const [activeWorkoutPreview, setActiveWorkoutPreview] =
    useState<WorkoutPreview | null>(null);
  const workoutPreview = getWorkoutPreview({
    checkIn: data,
    plannedFocus: "upper_body"
  });
  const sorenessSummary = sorenessZones
    .filter((zone) => data.soreness[zone] !== "none")
    .map(
      (zone) =>
        `${sorenessZoneLabels[zone].toLowerCase()} — ${
          sorenessLevelLabels[data.soreness[zone]]
        }`
    );

  if (activeWorkoutPreview) {
    return (
      <WorkoutSession
        onClose={() => {
          setActiveWorkoutPreview(null);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        preview={activeWorkoutPreview}
      />
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        description="Теперь выбери упражнения сама или возьми готовую подсказку."
        eyebrow="Проверка готова"
        title="Твой темп понятен"
      />

      <SurfaceCard highlighted>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <StatusPill tone="accent">Локально</StatusPill>
            <h2 className="text-xl font-black">Сверим главное</h2>
          </div>
          <span aria-hidden="true" className="text-3xl text-[var(--accent-soft)]">
            ✦
          </span>
        </div>
      </SurfaceCard>

      <SurfaceCard>
        <SummaryRow label="Энергия" value={`${data.energyLevel} из 10`} />
        <SummaryRow label="Время" value={`${data.availableMinutes} минут`} />
        <SummaryRow
          label="Крепатура"
          value={
            sorenessSummary.length > 0
              ? sorenessSummary.join(", ")
              : "Нет крепатуры"
          }
        />
        <SummaryRow
          label="Сон"
          value={sleepQualityLabels[data.sleepQuality]}
        />
        <SummaryRow label="Еда" value={foodStatusLabels[data.foodStatus]} />
        <SummaryRow
          label="Самочувствие"
          value={currentFeelingLabels[data.currentFeeling]}
        />
        <SummaryRow
          label="Фокус"
          value={desiredFocusLabels[data.desiredFocus]}
        />
      </SurfaceCard>

      <SurfaceCard className="border-dashed bg-transparent">
        <p className="text-sm leading-6 text-[var(--muted)]">
          Ответы и предпросмотр не отправляются на сервер. После завершения
          сохранится только агрегированная сводка тренировки.
        </p>
      </SurfaceCard>

      <ManualWorkoutBuilder
        basePreview={workoutPreview}
        onStart={(manualPreview) => {
          setActiveWorkoutPreview(manualPreview);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      <details className="group rounded-[1.75rem] border border-white/10 bg-white/[0.025] p-5">
        <summary className="cursor-pointer list-none text-sm font-extrabold outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">
          <span className="flex items-center justify-between gap-3">
            Или посмотреть подсказку по правилам
            <span
              aria-hidden="true"
              className="text-[var(--accent)] transition group-open:rotate-45"
            >
              +
            </span>
          </span>
        </summary>
        <div className="mt-5">
          <WorkoutPreviewCard
            onStart={() => {
              setActiveWorkoutPreview(workoutPreview);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            preview={workoutPreview}
          />
        </div>
      </details>

      <button
        className="min-h-13 w-full rounded-2xl border border-white/10 bg-white/[0.05] px-5 text-sm font-extrabold text-[var(--foreground)] outline-none hover:bg-white/[0.08] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        onClick={onEdit}
        type="button"
      >
        Изменить ответы
      </button>
    </div>
  );
}

export function TodayCheckIn() {
  const [draft, setDraft] = useState<TodayCheckInDraft>(
    emptyTodayCheckIn
  );
  const [completed, setCompleted] = useState<TodayCheckInData | null>(null);
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const missingSections = useMemo(() => getMissingSections(draft), [draft]);
  const completedSections = 7 - missingSections.length;
  const hasSafetySignal =
    draft.currentFeeling !== null && draft.currentFeeling !== "normal";

  function updateSoreness(zone: SorenessZone, level: SorenessLevel) {
    setDraft((current) => ({
      ...current,
      soreness: { ...current.soreness, [zone]: level }
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttemptedSubmit(true);

    const data = toCompletedCheckIn(draft);
    if (!data) return;

    setCompleted(data);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (completed) {
    return (
      <CheckInSummary
        data={completed}
        onEdit={() => {
          setCompleted(null);
          setAttemptedSubmit(false);
        }}
      />
    );
  }

  return (
    <form className="space-y-6" noValidate onSubmit={handleSubmit}>
      <PageHeader
        description="7 быстрых ответов. Ничего не отправляем и не сохраняем."
        eyebrow="Перед стартом"
        title="Проверим твой темп"
      />

      <SurfaceCard highlighted>
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <h2 className="text-xl font-black">Быстрая проверка</h2>
              <p className="text-sm leading-6 text-[var(--muted)]">
                Ответы соберут демо-план по фиксированным правилам.
              </p>
            </div>
            <StatusPill tone="accent">
              {completedSections} из 7
            </StatusPill>
          </div>
          <div
            aria-label={`Заполнено ${completedSections} из 7 разделов`}
            aria-valuemax={7}
            aria-valuemin={0}
            aria-valuenow={completedSections}
            className="bratz-progress-track"
            role="progressbar"
          >
            <span style={{ width: `${(completedSections / 7) * 100}%` }} />
          </div>
          <p className="text-xs leading-5 text-[var(--muted)]">
            В рабочей версии финальное решение по безопасности останется на
            сервере.
          </p>
        </div>
      </SurfaceCard>

      {attemptedSubmit && missingSections.length > 0 ? (
        <div
          className="rounded-2xl border border-[var(--warning)]/50 bg-[var(--warning)]/10 px-4 py-3"
          role="alert"
        >
          <p className="text-sm font-bold text-[#e8cfac]">
            Заполни ещё:{" "}
            {missingSections.map((section) => sectionLabels[section]).join(", ")}.
          </p>
        </div>
      ) : null}

      <FieldSection
        description="1–3 — бережно, 4–6 — средний темп, 7–10 — рабочий режим."
        error={attemptedSubmit && missingSections.includes("energyLevel")}
        title="Энергия"
      >
        <div className="grid grid-cols-5 gap-2">
          {energyLevels.map((level) => (
            <SelectButton
              compact
              key={level}
              onClick={() =>
                setDraft((current) => ({ ...current, energyLevel: level }))
              }
              selected={draft.energyLevel === level}
            >
              {level}
            </SelectButton>
          ))}
        </div>
      </FieldSection>

      <FieldSection
        error={attemptedSubmit && missingSections.includes("availableMinutes")}
        title="Время сегодня"
      >
        <div className="grid grid-cols-3 gap-2">
          {availableMinutesOptions.map((minutes) => (
            <SelectButton
              compact
              key={minutes}
              onClick={() =>
                setDraft((current) => ({
                  ...current,
                  availableMinutes: minutes
                }))
              }
              selected={draft.availableMinutes === minutes}
            >
              {minutes} мин
            </SelectButton>
          ))}
        </div>
      </FieldSection>

      <FieldSection
        description="Выбери уровень для каждой зоны."
        error={attemptedSubmit && missingSections.includes("soreness")}
        title="Крепатура"
      >
        <div className="space-y-4">
          {sorenessZones.map((zone) => (
            <div className="space-y-2" key={zone}>
              <p className="text-sm font-bold text-[var(--soft)]">
                {sorenessZoneLabels[zone]}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {sorenessLevels.map((level) => (
                  <SelectButton
                    compact
                    key={level}
                    onClick={() => updateSoreness(zone, level)}
                    selected={draft.soreness[zone] === level}
                  >
                    {sorenessLevelLabels[level]}
                  </SelectButton>
                ))}
              </div>
            </div>
          ))}
        </div>
      </FieldSection>

      <FieldSection
        error={attemptedSubmit && missingSections.includes("sleepQuality")}
        title="Сон"
      >
        <div className="grid grid-cols-3 gap-2">
          {sleepQualityOptions.map((quality) => (
            <SelectButton
              compact
              key={quality}
              onClick={() =>
                setDraft((current) => ({
                  ...current,
                  sleepQuality: quality
                }))
              }
              selected={draft.sleepQuality === quality}
            >
              {sleepQualityLabels[quality]}
            </SelectButton>
          ))}
        </div>
      </FieldSection>

      <FieldSection
        error={attemptedSubmit && missingSections.includes("foodStatus")}
        title="Еда"
      >
        <div className="grid gap-2">
          {foodStatusOptions.map((status) => (
            <SelectButton
              key={status}
              onClick={() =>
                setDraft((current) => ({ ...current, foodStatus: status }))
              }
              selected={draft.foodStatus === status}
            >
              {foodStatusLabels[status]}
            </SelectButton>
          ))}
        </div>
      </FieldSection>

      <FieldSection
        error={attemptedSubmit && missingSections.includes("currentFeeling")}
        title="Самочувствие"
      >
        <div className="grid gap-2">
          {currentFeelingOptions.map((feeling) => (
            <SelectButton
              key={feeling}
              onClick={() =>
                setDraft((current) => ({
                  ...current,
                  currentFeeling: feeling
                }))
              }
              selected={draft.currentFeeling === feeling}
            >
              {currentFeelingLabels[feeling]}
            </SelectButton>
          ))}
        </div>
        {hasSafetySignal ? (
          <div className="rounded-2xl border border-[var(--warning)]/45 bg-[var(--warning)]/10 p-4">
            <p className="text-sm font-bold text-[#e8cfac]">
              Тяжёлую нагрузку сегодня не форсируем.
            </p>
            <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
              Это предупреждение, не медицинский вывод и не финальное решение.
              Сначала безопасность, потом амбиции.
            </p>
          </div>
        ) : null}
      </FieldSection>

      <FieldSection
        description="Это пожелание — правила проверят безопасность."
        error={attemptedSubmit && missingSections.includes("desiredFocus")}
        title="Фокус на сегодня"
      >
        <div className="grid gap-2">
          {desiredFocusOptions.map((focus) => (
            <SelectButton
              key={focus}
              onClick={() =>
                setDraft((current) => ({ ...current, desiredFocus: focus }))
              }
              selected={draft.desiredFocus === focus}
            >
              {desiredFocusLabels[focus]}
            </SelectButton>
          ))}
        </div>
      </FieldSection>

      <button
        className="bratz-primary-action min-h-14 w-full rounded-2xl px-5 text-sm font-extrabold text-white outline-none transition focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
        type="submit"
      >
        Собрать мой план
      </button>

      <p className="px-2 text-center text-xs leading-5 text-[var(--muted)]">
        Только на этом экране. После обновления ответы исчезнут.
      </p>
    </form>
  );
}
