export const energyLevels = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;
export type EnergyLevel = (typeof energyLevels)[number];

export const availableMinutesOptions = [30, 45, 60, 75, 90] as const;
export type AvailableMinutes = (typeof availableMinutesOptions)[number];

export const sorenessZones = [
  "legs",
  "glutes",
  "back",
  "arms",
  "shoulders",
  "core"
] as const;
export type SorenessZone = (typeof sorenessZones)[number];

export const sorenessLevels = ["none", "light", "strong"] as const;
export type SorenessLevel = (typeof sorenessLevels)[number];
export type SorenessState = Record<SorenessZone, SorenessLevel>;

export const sleepQualityOptions = ["poor", "normal", "good"] as const;
export type SleepQuality = (typeof sleepQualityOptions)[number];

export const foodStatusOptions = [
  "ate_normal",
  "ate_little",
  "did_not_eat"
] as const;
export type FoodStatus = (typeof foodStatusOptions)[number];

export const currentFeelingOptions = [
  "normal",
  "weakness",
  "dizziness",
  "pain",
  "cold_sweat",
  "near_fainting"
] as const;
export type CurrentFeeling = (typeof currentFeelingOptions)[number];

export const desiredFocusOptions = [
  "planned",
  "lower_glutes",
  "upper_body",
  "full_body",
  "recovery",
  "custom"
] as const;
export type DesiredFocus = (typeof desiredFocusOptions)[number];

export interface TodayCheckInData {
  energyLevel: EnergyLevel;
  availableMinutes: AvailableMinutes;
  soreness: SorenessState;
  sleepQuality: SleepQuality;
  foodStatus: FoodStatus;
  currentFeeling: CurrentFeeling;
  desiredFocus: DesiredFocus;
}

export interface TodayCheckInDraft {
  energyLevel: EnergyLevel | null;
  availableMinutes: AvailableMinutes | null;
  soreness: Partial<SorenessState>;
  sleepQuality: SleepQuality | null;
  foodStatus: FoodStatus | null;
  currentFeeling: CurrentFeeling | null;
  desiredFocus: DesiredFocus | null;
}

export const emptyTodayCheckIn: TodayCheckInDraft = {
  energyLevel: null,
  availableMinutes: null,
  soreness: {},
  sleepQuality: null,
  foodStatus: null,
  currentFeeling: null,
  desiredFocus: null
};
