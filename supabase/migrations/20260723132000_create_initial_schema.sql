begin;

create function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.users (
  id uuid primary key default gen_random_uuid(),
  telegram_user_id bigint not null unique,
  telegram_username text,
  telegram_first_name text,
  telegram_last_name text,
  language_code text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  last_seen_at timestamptz,
  constraint users_telegram_user_id_positive
    check (telegram_user_id > 0)
);

create table public.user_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique
    references public.users(id) on delete cascade,
  display_name text not null,
  age integer not null,
  goal_body text not null,
  experience_level text not null,
  usual_workout_minutes integer not null,
  available_equipment jsonb not null,
  limitations jsonb,
  safety_history jsonb,
  outside_activity_level text,
  dairy_protein_tolerance text,
  drinks_protein_after_workout boolean,
  track_progress_photos boolean not null default false,
  track_measurements boolean not null default true,
  motivation_style text not null,
  onboarding_completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint user_profiles_age_valid
    check (age between 1 and 120),
  constraint user_profiles_experience_level_valid
    check (
      experience_level in (
        'beginner',
        'returning',
        'occasional',
        'confident'
      )
    ),
  constraint user_profiles_usual_workout_minutes_valid
    check (usual_workout_minutes in (30, 45, 60, 75, 90)),
  constraint user_profiles_available_equipment_array
    check (jsonb_typeof(available_equipment) = 'array'),
  constraint user_profiles_outside_activity_level_valid
    check (
      outside_activity_level is null
      or outside_activity_level in ('low', 'medium', 'high')
    ),
  constraint user_profiles_motivation_style_valid
    check (motivation_style in ('soft', 'standard', 'harder'))
);

create table public.body_parameters (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.users(id) on delete cascade,
  height_cm numeric,
  weight_kg numeric,
  source text not null,
  recorded_at timestamptz not null,
  notes text,
  created_at timestamptz not null default now(),
  constraint body_parameters_height_positive
    check (height_cm is null or height_cm > 0),
  constraint body_parameters_weight_positive
    check (weight_kg is null or weight_kg > 0),
  constraint body_parameters_source_valid
    check (source in ('onboarding', 'settings', 'measurement'))
);

create table public.body_measurements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.users(id) on delete cascade,
  measured_at date not null,
  weight_kg numeric,
  waist_cm numeric,
  hips_cm numeric,
  glutes_cm numeric,
  thigh_cm numeric,
  arm_cm numeric,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint body_measurements_weight_positive
    check (weight_kg is null or weight_kg > 0),
  constraint body_measurements_waist_positive
    check (waist_cm is null or waist_cm > 0),
  constraint body_measurements_hips_positive
    check (hips_cm is null or hips_cm > 0),
  constraint body_measurements_glutes_positive
    check (glutes_cm is null or glutes_cm > 0),
  constraint body_measurements_thigh_positive
    check (thigh_cm is null or thigh_cm > 0),
  constraint body_measurements_arm_positive
    check (arm_cm is null or arm_cm > 0)
);

create table public.progress_photos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.users(id) on delete cascade,
  photo_type text not null,
  storage_bucket text not null,
  storage_path text not null,
  taken_at date not null,
  notes text,
  is_private boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint progress_photos_photo_type_valid
    check (photo_type in ('front', 'side', 'back')),
  constraint progress_photos_private_only
    check (is_private)
);

create table public.training_schedules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.users(id) on delete cascade,
  day_of_week integer not null,
  preferred_time time,
  usual_duration_minutes integer not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint training_schedules_day_of_week_valid
    check (day_of_week between 1 and 7),
  constraint training_schedules_duration_valid
    check (usual_duration_minutes in (30, 45, 60, 75, 90))
);

create table public.weekly_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.users(id) on delete cascade,
  week_start_date date not null,
  week_end_date date not null,
  status text not null,
  planned_workouts_count integer not null,
  completed_workouts_count integer not null default 0,
  mini_days_count integer not null default 0,
  skipped_workouts_count integer not null default 0,
  generated_from text not null,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint weekly_plans_user_week_unique
    unique (user_id, week_start_date),
  constraint weekly_plans_dates_valid
    check (week_end_date >= week_start_date),
  constraint weekly_plans_status_valid
    check (status in ('active', 'completed', 'archived')),
  constraint weekly_plans_counts_nonnegative
    check (
      planned_workouts_count >= 0
      and completed_workouts_count >= 0
      and mini_days_count >= 0
      and skipped_workouts_count >= 0
    ),
  constraint weekly_plans_generated_from_valid
    check (generated_from in ('onboarding', 'schedule_update', 'manual'))
);

create table public.workout_templates (
  id text primary key,
  workout_type text not null,
  template_level text not null,
  title_ru text not null,
  goal_ru text not null,
  default_duration_minutes integer not null,
  intensity_level integer not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint workout_templates_workout_type_valid
    check (
      workout_type in (
        'lower_glutes',
        'upper_body',
        'full_body',
        'recovery',
        'mini_day'
      )
    ),
  constraint workout_templates_level_valid
    check (template_level in ('standard', 'light', 'short', 'mini', 'recovery')),
  constraint workout_templates_duration_positive
    check (default_duration_minutes > 0),
  constraint workout_templates_intensity_valid
    check (intensity_level between 1 and 5)
);

create table public.exercise_library (
  id text primary key,
  name_ru text not null,
  category text not null,
  primary_zones jsonb not null,
  secondary_zones jsonb,
  equipment jsonb not null,
  difficulty_level integer not null,
  technique_tips_ru jsonb,
  common_mistakes_ru jsonb,
  contraindication_notes_ru text,
  alternatives jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint exercise_library_category_valid
    check (category in ('strength', 'mobility', 'cardio', 'activation')),
  constraint exercise_library_primary_zones_array
    check (jsonb_typeof(primary_zones) = 'array'),
  constraint exercise_library_equipment_array
    check (jsonb_typeof(equipment) = 'array'),
  constraint exercise_library_difficulty_valid
    check (difficulty_level between 1 and 5)
);

create table public.workout_template_exercises (
  id uuid primary key default gen_random_uuid(),
  template_id text not null
    references public.workout_templates(id) on delete cascade,
  exercise_id text not null
    references public.exercise_library(id),
  order_index integer not null,
  planned_sets integer not null,
  rep_min integer,
  rep_max integer,
  duration_seconds integer,
  intensity_hint text,
  is_optional boolean not null default false,
  notes_ru text,
  created_at timestamptz not null default now(),
  constraint workout_template_exercises_order_nonnegative
    check (order_index >= 0),
  constraint workout_template_exercises_sets_positive
    check (planned_sets > 0),
  constraint workout_template_exercises_reps_positive
    check (
      (rep_min is null or rep_min > 0)
      and (rep_max is null or rep_max > 0)
      and (rep_min is null or rep_max is null or rep_min <= rep_max)
    ),
  constraint workout_template_exercises_duration_positive
    check (duration_seconds is null or duration_seconds > 0),
  constraint workout_template_exercises_intensity_valid
    check (
      intensity_hint is null
      or intensity_hint in ('light', 'moderate', 'strong')
    )
);

create table public.user_exercise_preferences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.users(id) on delete cascade,
  exercise_id text not null
    references public.exercise_library(id),
  likes boolean,
  dislikes boolean,
  works_well boolean,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint user_exercise_preferences_user_exercise_unique
    unique (user_id, exercise_id)
);

create table public.readiness_checkins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.users(id) on delete cascade,
  planned_workout_id uuid,
  energy_level integer not null,
  available_minutes integer not null,
  soreness jsonb not null,
  sleep_quality text not null,
  wellbeing jsonb not null,
  food_status text not null,
  desired_focus text not null,
  readiness_level text not null,
  safety_status text not null,
  reason_codes jsonb not null,
  created_at timestamptz not null default now(),
  constraint readiness_checkins_energy_valid
    check (energy_level between 1 and 10),
  constraint readiness_checkins_available_minutes_valid
    check (available_minutes in (30, 45, 60, 75, 90)),
  constraint readiness_checkins_sleep_quality_valid
    check (sleep_quality in ('poor', 'normal', 'good')),
  constraint readiness_checkins_food_status_valid
    check (food_status in ('ate_normal', 'ate_little', 'did_not_eat')),
  constraint readiness_checkins_desired_focus_valid
    check (
      desired_focus in (
        'planned',
        'lower_glutes',
        'upper_body',
        'full_body',
        'recovery',
        'custom'
      )
    ),
  constraint readiness_checkins_readiness_level_valid
    check (readiness_level in ('green', 'yellow', 'orange', 'red')),
  constraint readiness_checkins_safety_status_valid
    check (safety_status in ('safe', 'caution', 'blocked')),
  constraint readiness_checkins_reason_codes_array
    check (jsonb_typeof(reason_codes) = 'array')
);

create table public.planned_workouts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.users(id) on delete cascade,
  weekly_plan_id uuid not null
    references public.weekly_plans(id) on delete cascade,
  scheduled_date date not null,
  original_workout_type text not null,
  final_workout_type text,
  template_id text
    references public.workout_templates(id),
  status text not null default 'planned',
  planned_duration_minutes integer not null,
  final_duration_minutes integer,
  readiness_checkin_id uuid
    references public.readiness_checkins(id)
    on delete set null
    deferrable initially deferred,
  adaptation_action text,
  readiness_level text,
  safety_status text,
  reason_codes jsonb,
  user_message text,
  rescheduled_from_id uuid
    references public.planned_workouts(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint planned_workouts_original_type_valid
    check (
      original_workout_type in (
        'lower_glutes',
        'upper_body',
        'full_body',
        'recovery',
        'mini_day'
      )
    ),
  constraint planned_workouts_final_type_valid
    check (
      final_workout_type is null
      or final_workout_type in (
        'lower_glutes',
        'upper_body',
        'full_body',
        'recovery',
        'mini_day'
      )
    ),
  constraint planned_workouts_status_valid
    check (
      status in (
        'planned',
        'in_progress',
        'completed',
        'rescheduled',
        'skipped',
        'replaced_by_mini_day',
        'cancelled'
      )
    ),
  constraint planned_workouts_duration_valid
    check (
      planned_duration_minutes > 0
      and (final_duration_minutes is null or final_duration_minutes > 0)
    ),
  constraint planned_workouts_adaptation_action_valid
    check (
      adaptation_action is null
      or adaptation_action in (
        'keep_plan',
        'reduce_volume',
        'reduce_intensity',
        'shorten_workout',
        'replace_exercises',
        'change_focus_upper',
        'change_focus_recovery',
        'mini_day',
        'reschedule_heavy_lower',
        'block_heavy_training'
      )
    ),
  constraint planned_workouts_readiness_level_valid
    check (
      readiness_level is null
      or readiness_level in ('green', 'yellow', 'orange', 'red')
    ),
  constraint planned_workouts_safety_status_valid
    check (
      safety_status is null
      or safety_status in ('safe', 'caution', 'blocked')
    ),
  constraint planned_workouts_reason_codes_array
    check (reason_codes is null or jsonb_typeof(reason_codes) = 'array'),
  constraint planned_workouts_not_rescheduled_from_self
    check (rescheduled_from_id is null or rescheduled_from_id <> id)
);

alter table public.readiness_checkins
  add constraint readiness_checkins_planned_workout_fk
  foreign key (planned_workout_id)
  references public.planned_workouts(id)
  on delete set null
  deferrable initially deferred;

create table public.planned_workout_exercises (
  id uuid primary key default gen_random_uuid(),
  planned_workout_id uuid not null
    references public.planned_workouts(id) on delete cascade,
  exercise_id text not null
    references public.exercise_library(id),
  order_index integer not null,
  planned_sets integer not null,
  rep_min integer,
  rep_max integer,
  planned_weight_kg numeric,
  intensity_hint text,
  status text not null default 'planned',
  replacement_for_id uuid
    references public.planned_workout_exercises(id) on delete set null,
  reason_codes jsonb,
  notes_ru text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint planned_workout_exercises_order_nonnegative
    check (order_index >= 0),
  constraint planned_workout_exercises_sets_positive
    check (planned_sets > 0),
  constraint planned_workout_exercises_reps_positive
    check (
      (rep_min is null or rep_min > 0)
      and (rep_max is null or rep_max > 0)
      and (rep_min is null or rep_max is null or rep_min <= rep_max)
    ),
  constraint planned_workout_exercises_weight_nonnegative
    check (planned_weight_kg is null or planned_weight_kg >= 0),
  constraint planned_workout_exercises_intensity_valid
    check (
      intensity_hint is null
      or intensity_hint in ('light', 'moderate', 'strong')
    ),
  constraint planned_workout_exercises_status_valid
    check (status in ('planned', 'removed', 'replaced')),
  constraint planned_workout_exercises_reason_codes_array
    check (reason_codes is null or jsonb_typeof(reason_codes) = 'array'),
  constraint planned_workout_exercises_not_replacement_for_self
    check (replacement_for_id is null or replacement_for_id <> id)
);

create table public.workout_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.users(id) on delete cascade,
  planned_workout_id uuid
    references public.planned_workouts(id) on delete set null,
  workout_type text not null,
  title_ru text not null,
  status text not null,
  logging_mode text not null,
  started_at timestamptz,
  completed_at timestamptz,
  duration_minutes integer,
  total_volume numeric,
  user_rating text,
  ai_summary text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint workout_sessions_workout_type_valid
    check (
      workout_type in (
        'lower_glutes',
        'upper_body',
        'full_body',
        'recovery',
        'mini_day'
      )
    ),
  constraint workout_sessions_status_valid
    check (status in ('in_progress', 'completed', 'abandoned')),
  constraint workout_sessions_logging_mode_valid
    check (logging_mode in ('during', 'after')),
  constraint workout_sessions_time_order_valid
    check (
      started_at is null
      or completed_at is null
      or completed_at >= started_at
    ),
  constraint workout_sessions_duration_nonnegative
    check (duration_minutes is null or duration_minutes >= 0),
  constraint workout_sessions_volume_nonnegative
    check (total_volume is null or total_volume >= 0),
  constraint workout_sessions_user_rating_valid
    check (
      user_rating is null
      or user_rating in ('easy', 'normal', 'hard', 'too_hard')
    )
);

create table public.workout_session_exercises (
  id uuid primary key default gen_random_uuid(),
  workout_session_id uuid not null
    references public.workout_sessions(id) on delete cascade,
  planned_workout_exercise_id uuid
    references public.planned_workout_exercises(id) on delete set null,
  exercise_id text not null
    references public.exercise_library(id),
  order_index integer not null,
  status text not null,
  skip_reason text,
  replaced_by_exercise_id text
    references public.exercise_library(id),
  user_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint workout_session_exercises_order_nonnegative
    check (order_index >= 0),
  constraint workout_session_exercises_status_valid
    check (
      status in (
        'planned',
        'completed',
        'skipped',
        'replaced',
        'added_by_user'
      )
    ),
  constraint workout_session_exercises_skip_reason_valid
    check (
      skip_reason is null
      or skip_reason in ('equipment', 'pain', 'time', 'did_not_want', 'other')
    )
);

create table public.workout_sets (
  id uuid primary key default gen_random_uuid(),
  workout_session_id uuid not null
    references public.workout_sessions(id) on delete cascade,
  workout_session_exercise_id uuid not null
    references public.workout_session_exercises(id) on delete cascade,
  exercise_id text not null
    references public.exercise_library(id),
  set_index integer not null,
  weight_kg numeric,
  reps integer,
  duration_seconds integer,
  technique_rating integer,
  difficulty_rating integer,
  comment text,
  is_warmup boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint workout_sets_set_index_positive
    check (set_index > 0),
  constraint workout_sets_weight_nonnegative
    check (weight_kg is null or weight_kg >= 0),
  constraint workout_sets_reps_positive
    check (reps is null or reps > 0),
  constraint workout_sets_duration_positive
    check (duration_seconds is null or duration_seconds > 0),
  constraint workout_sets_technique_rating_valid
    check (technique_rating is null or technique_rating between 1 and 5),
  constraint workout_sets_difficulty_rating_valid
    check (difficulty_rating is null or difficulty_rating between 1 and 10)
);

create table public.protein_checkins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.users(id) on delete cascade,
  workout_session_id uuid not null
    references public.workout_sessions(id) on delete cascade,
  status text not null,
  checked_at timestamptz not null,
  reminder_scheduled_at timestamptz,
  reminder_sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint protein_checkins_status_valid
    check (
      status in (
        'protein_drink',
        'protein_food',
        'remind_later',
        'skipped'
      )
    )
);

create table public.streaks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.users(id) on delete cascade,
  streak_type text not null,
  current_count integer not null default 0,
  longest_count integer not null default 0,
  last_activity_date date,
  metadata jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint streaks_type_valid
    check (
      streak_type in (
        'training',
        'weekly_stability',
        'protein',
        'comeback',
        'mini_day'
      )
    ),
  constraint streaks_counts_nonnegative
    check (current_count >= 0 and longest_count >= 0)
);

create table public.achievements (
  id text primary key,
  title_ru text not null,
  description_ru text not null,
  achievement_type text not null,
  condition_key text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  constraint achievements_type_valid
    check (achievement_type in ('workout', 'protein', 'comeback', 'consistency'))
);

create table public.user_achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.users(id) on delete cascade,
  achievement_id text not null
    references public.achievements(id),
  unlocked_at timestamptz not null default now(),
  related_entity_type text,
  related_entity_id text,
  metadata jsonb,
  created_at timestamptz not null default now(),
  constraint user_achievements_user_achievement_unique
    unique (user_id, achievement_id)
);

create table public.notification_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.users(id) on delete cascade,
  notification_type text not null,
  related_entity_type text,
  related_entity_id text,
  message_text text,
  scheduled_for timestamptz,
  sent_at timestamptz,
  status text not null,
  error_message text,
  telegram_message_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint notification_logs_type_valid
    check (
      notification_type in (
        'training_reminder',
        'protein_reminder',
        'comeback',
        'motivation'
      )
    ),
  constraint notification_logs_status_valid
    check (status in ('scheduled', 'sent', 'failed', 'cancelled'))
);

create table public.ai_coach_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null
    references public.users(id) on delete cascade,
  message_type text not null,
  related_entity_type text,
  related_entity_id text,
  input_context jsonb not null,
  system_decision jsonb,
  response_text text not null,
  model text,
  safety_status text not null,
  language text not null default 'ru',
  tokens_used integer,
  fallback_used boolean not null default false,
  created_at timestamptz not null default now(),
  constraint ai_coach_messages_type_valid
    check (
      message_type in (
        'explain_plan',
        'explain_adaptation',
        'analyze_workout',
        'suggest_replacement_text',
        'explain_technique',
        'write_motivation',
        'write_protein_reminder',
        'weekly_progress_summary'
      )
    ),
  constraint ai_coach_messages_safety_status_valid
    check (safety_status in ('safe', 'blocked', 'fallback')),
  constraint ai_coach_messages_language_ru
    check (language = 'ru'),
  constraint ai_coach_messages_tokens_nonnegative
    check (tokens_used is null or tokens_used >= 0)
);

create table public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid
    references public.users(id) on delete set null,
  session_id text,
  event_name text not null,
  properties jsonb,
  created_at timestamptz not null default now()
);

create trigger users_set_updated_at
before update on public.users
for each row execute function public.set_updated_at();

create trigger user_profiles_set_updated_at
before update on public.user_profiles
for each row execute function public.set_updated_at();

create trigger body_measurements_set_updated_at
before update on public.body_measurements
for each row execute function public.set_updated_at();

create trigger progress_photos_set_updated_at
before update on public.progress_photos
for each row execute function public.set_updated_at();

create trigger training_schedules_set_updated_at
before update on public.training_schedules
for each row execute function public.set_updated_at();

create trigger weekly_plans_set_updated_at
before update on public.weekly_plans
for each row execute function public.set_updated_at();

create trigger workout_templates_set_updated_at
before update on public.workout_templates
for each row execute function public.set_updated_at();

create trigger exercise_library_set_updated_at
before update on public.exercise_library
for each row execute function public.set_updated_at();

create trigger user_exercise_preferences_set_updated_at
before update on public.user_exercise_preferences
for each row execute function public.set_updated_at();

create trigger planned_workouts_set_updated_at
before update on public.planned_workouts
for each row execute function public.set_updated_at();

create trigger planned_workout_exercises_set_updated_at
before update on public.planned_workout_exercises
for each row execute function public.set_updated_at();

create trigger workout_sessions_set_updated_at
before update on public.workout_sessions
for each row execute function public.set_updated_at();

create trigger workout_session_exercises_set_updated_at
before update on public.workout_session_exercises
for each row execute function public.set_updated_at();

create trigger workout_sets_set_updated_at
before update on public.workout_sets
for each row execute function public.set_updated_at();

create trigger protein_checkins_set_updated_at
before update on public.protein_checkins
for each row execute function public.set_updated_at();

create trigger streaks_set_updated_at
before update on public.streaks
for each row execute function public.set_updated_at();

create trigger notification_logs_set_updated_at
before update on public.notification_logs
for each row execute function public.set_updated_at();

commit;
