'use client';

// app/(app)/settings/page.tsx

import { useState, useRef, useCallback, type KeyboardEvent } from 'react';
import { X, Check, AtSign, ChevronDown } from 'lucide-react';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type Niche =
  | 'Beauty'
  | 'Fitness'
  | 'Comedy'
  | 'Education'
  | 'Food'
  | 'Tech'
  | 'Fashion'
  | 'Gaming'
  | 'Travel'
  | 'Other';

type Tone =
  | 'Casual'
  | 'Professional'
  | 'Humorous'
  | 'Educational'
  | 'Motivational'
  | 'Edgy';

interface SettingsFormState {
  tiktokHandle: string;
  niche: Niche | '';
  tone: Tone | '';
  inspirationAccounts: string[];
  trendingHashtags: string[];
  contentPillars: string[];
  postsPerWeek: number;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const NICHES: Niche[] = [
  'Beauty', 'Fitness', 'Comedy', 'Education', 'Food',
  'Tech', 'Fashion', 'Gaming', 'Travel', 'Other',
];

const TONES: Tone[] = [
  'Casual', 'Professional', 'Humorous', 'Educational', 'Motivational', 'Edgy',
];

const INITIAL_STATE: SettingsFormState = {
  tiktokHandle: 'yourcreatorhandle',
  niche: 'Fitness',
  tone: 'Motivational',
  inspirationAccounts: ['charlidamelio', 'fitnesswithsoph', 'nutritionbykylie'],
  trendingHashtags: ['gymtok', 'morningroutine', 'wellness', 'selfimprovement'],
  contentPillars: ['Workout tutorials', 'Nutrition tips', 'Creator journey'],
  postsPerWeek: 5,
};

// ---------------------------------------------------------------------------
// TagInput component
// ---------------------------------------------------------------------------

interface TagInputProps {
  tags: string[];
  onAdd: (tag: string) => void;
  onRemove: (tag: string) => void;
  placeholder?: string;
  id: string;
}

function TagInput({ tags, onAdd, onRemove, placeholder = 'Type and press Enter...', id }: TagInputProps) {
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault();
      const trimmed = inputValue.trim().replace(/^[@#]/, '');
      if (trimmed && !tags.includes(trimmed)) {
        onAdd(trimmed);
      }
      setInputValue('');
    } else if (e.key === 'Backspace' && !inputValue && tags.length > 0) {
      onRemove(tags[tags.length - 1]);
    }
  }

  return (
    <div
      className="min-h-[44px] bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2 flex flex-wrap gap-1.5 cursor-text focus-within:border-pink-500/60 focus-within:ring-1 focus-within:ring-pink-500/30 transition-all duration-150"
      onClick={() => inputRef.current?.focus()}
    >
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 text-xs font-medium text-pink-300 bg-pink-950/50 border border-pink-800/40 rounded-full px-2.5 py-0.5"
        >
          {tag}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemove(tag);
            }}
            className="text-pink-400/60 hover:text-pink-300 transition-colors ml-0.5"
            aria-label={`Remove ${tag}`}
          >
            <X size={10} />
          </button>
        </span>
      ))}
      <input
        ref={inputRef}
        id={id}
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={tags.length === 0 ? placeholder : ''}
        className="flex-1 min-w-[120px] bg-transparent text-sm text-white placeholder:text-zinc-600 outline-none"
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Field wrapper
// ---------------------------------------------------------------------------

function FormField({
  label,
  hint,
  htmlFor,
  children,
}: {
  label: string;
  hint?: string;
  htmlFor?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-zinc-300">
        {label}
      </label>
      {children}
      {hint && <p className="text-xs text-zinc-600">{hint}</p>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Section card wrapper
// ---------------------------------------------------------------------------

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
      <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-widest mb-5">{title}</h2>
      <div className="space-y-5">{children}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Select
// ---------------------------------------------------------------------------

interface SelectProps<T extends string> {
  id: string;
  value: T | '';
  onChange: (val: T) => void;
  options: T[];
  placeholder?: string;
}

function Select<T extends string>({ id, value, onChange, options, placeholder }: SelectProps<T>) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="w-full appearance-none bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pink-500/60 focus:ring-1 focus:ring-pink-500/30 transition-all duration-150 cursor-pointer"
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-zinc-900 text-white">
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown
        size={14}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function SettingsPage() {
  const [form, setForm] = useState<SettingsFormState>(INITIAL_STATE);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Tag helpers
  const addTag = useCallback(
    (field: 'inspirationAccounts' | 'trendingHashtags' | 'contentPillars') =>
      (tag: string) =>
        setForm((prev) => ({
          ...prev,
          [field]: [...prev[field], tag],
        })),
    []
  );

  const removeTag = useCallback(
    (field: 'inspirationAccounts' | 'trendingHashtags' | 'contentPillars') =>
      (tag: string) =>
        setForm((prev) => ({
          ...prev,
          [field]: prev[field].filter((t) => t !== tag),
        })),
    []
  );

  function handleSave() {
    setIsSaving(true);
    setSavedAt(null);
    // Mock async save
    setTimeout(() => {
      setIsSaving(false);
      setSavedAt(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
      // Auto-dismiss after 4s
      setTimeout(() => setSavedAt(null), 4000);
    }, 900);
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 lg:py-12">

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Settings</h1>
          <p className="mt-1.5 text-sm text-zinc-400">Configure your creator profile</p>
        </div>

        {/* Form */}
        <div className="space-y-5">

          {/* Profile Section */}
          <SectionCard title="Profile">
            <FormField label="TikTok Handle" htmlFor="tiktok-handle">
              <div className="relative">
                <AtSign
                  size={14}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"
                />
                <input
                  id="tiktok-handle"
                  type="text"
                  value={form.tiktokHandle}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, tiktokHandle: e.target.value }))
                  }
                  placeholder="yourcreatorhandle"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-pink-500/60 focus:ring-1 focus:ring-pink-500/30 transition-all duration-150"
                />
              </div>
            </FormField>

            <FormField label="Niche" htmlFor="niche">
              <Select<Niche>
                id="niche"
                value={form.niche}
                onChange={(val) => setForm((prev) => ({ ...prev, niche: val }))}
                options={NICHES}
                placeholder="Select your niche..."
              />
            </FormField>

            <FormField label="Tone" htmlFor="tone">
              <Select<Tone>
                id="tone"
                value={form.tone}
                onChange={(val) => setForm((prev) => ({ ...prev, tone: val }))}
                options={TONES}
                placeholder="Select your tone..."
              />
            </FormField>
          </SectionCard>

          {/* Content Strategy Section */}
          <SectionCard title="Content Strategy">
            <FormField
              label="Inspiration Accounts"
              htmlFor="inspiration-accounts"
              hint="Creators you want to study and learn from. Press Enter to add."
            >
              <TagInput
                id="inspiration-accounts"
                tags={form.inspirationAccounts}
                onAdd={addTag('inspirationAccounts')}
                onRemove={removeTag('inspirationAccounts')}
                placeholder="e.g. charlidamelio..."
              />
            </FormField>

            <FormField
              label="Trending Hashtags"
              htmlFor="trending-hashtags"
              hint="Hashtags relevant to your niche. Press Enter to add."
            >
              <TagInput
                id="trending-hashtags"
                tags={form.trendingHashtags}
                onAdd={addTag('trendingHashtags')}
                onRemove={removeTag('trendingHashtags')}
                placeholder="e.g. gymtok..."
              />
            </FormField>

            <FormField
              label="Content Pillars"
              htmlFor="content-pillars"
              hint="The core topics your content rotates around. Press Enter to add."
            >
              <TagInput
                id="content-pillars"
                tags={form.contentPillars}
                onAdd={addTag('contentPillars')}
                onRemove={removeTag('contentPillars')}
                placeholder="e.g. Workout tutorials..."
              />
            </FormField>

            <FormField
              label="Posts Per Week"
              htmlFor="posts-per-week"
              hint="How many times you aim to post each week (1–14)."
            >
              <div className="flex items-center gap-3">
                <input
                  id="posts-per-week"
                  type="number"
                  min={1}
                  max={14}
                  value={form.postsPerWeek}
                  onChange={(e) => {
                    const val = Math.min(14, Math.max(1, parseInt(e.target.value, 10) || 1));
                    setForm((prev) => ({ ...prev, postsPerWeek: val }));
                  }}
                  className="w-24 bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-white text-center focus:outline-none focus:border-pink-500/60 focus:ring-1 focus:ring-pink-500/30 transition-all duration-150 tabular-nums"
                />
                <span className="text-sm text-zinc-500">
                  {form.postsPerWeek === 1 ? 'post' : 'posts'} per week
                </span>
              </div>
            </FormField>
          </SectionCard>

          {/* Actions */}
          <div className="flex items-center gap-4 pt-2">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 bg-gradient-to-r from-pink-600 to-rose-500 hover:from-pink-500 hover:to-rose-400 shadow-lg shadow-pink-500/20 hover:shadow-pink-500/30 active:scale-[0.98]"
            >
              {isSaving ? (
                <>
                  <span className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Settings'
              )}
            </button>

            {/* Success toast */}
            {savedAt && (
              <div className="flex items-center gap-1.5 text-sm font-medium text-emerald-400 animate-fade-in">
                <Check size={14} />
                <span>Saved at {savedAt}</span>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
