import React, { useState } from 'react';
import { Check, User as UserIcon } from 'lucide-react';
import { Language, ThemeMode, UserProfile } from '../types/simulator';
import { TRANSLATIONS } from '../data/translations';
import { ThemeSwitcher } from './ThemeSwitcher';

interface ProfileViewProps {
  lang: Language;
  profile: UserProfile;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  onUpdateProfile: (p: UserProfile) => void;
}

export function ProfileView({
  lang,
  profile,
  theme,
  onChangeTheme,
  onUpdateProfile,
}: ProfileViewProps) {
  const t = TRANSLATIONS[lang];

  const [name, setName] = useState(profile.name);
  const [title, setTitle] = useState(profile.title);
  const [org, setOrg] = useState(profile.organization);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      name: name.trim() || 'Aleksey Egorik',
      title: title.trim() || 'Senior Communications Specialist',
      organization: org.trim() || 'National Training Center',
      themePreference: theme,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#DCE4EC] bg-white p-6 md:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[#164E7A] text-white text-2xl font-bold dark:bg-amber-500 dark:text-slate-950">
            <UserIcon className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#0F2740] dark:text-white">{profile.name}</h1>
            <p className="text-xs text-[#164E7A] font-semibold dark:text-amber-400">
              {profile.title} · {profile.organization}
            </p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-[#DCE4EC] bg-white p-6 md:p-8 space-y-6 dark:border-slate-800 dark:bg-slate-900"
      >
        <div>
          <h2 className="text-lg font-bold text-[#0F2740] dark:text-white">{t.profile.title}</h2>
          <p className="text-xs text-[#4A5C6F] dark:text-slate-400">{t.profile.subtitle}</p>
        </div>

        {saved && (
          <div className="inline-flex items-center gap-2 rounded-lg bg-[#F4FAF7] px-4 py-2 text-xs font-semibold text-[#1E7E58] border border-[#BEE0CE] dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300">
            <Check className="h-4 w-4" />
            {t.profile.savedSuccess}
          </div>
        )}

        {/* Theme Appearance Selector Section */}
        <div className="rounded-xl border border-[#E5ECF2] bg-[#FAFBFD] p-5 dark:border-slate-800 dark:bg-slate-950/60">
          <ThemeSwitcher lang={lang} theme={theme} onChangeTheme={onChangeTheme} />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#324559] dark:text-slate-300">
              {t.profile.nameLabel}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-[#DCE4EC] px-3 py-2.5 text-sm text-[#152332] focus:border-[#164E7A] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-amber-400"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#324559] dark:text-slate-300">
              {t.profile.titleLabel}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border border-[#DCE4EC] px-3 py-2.5 text-sm text-[#152332] focus:border-[#164E7A] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-amber-400"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-[#324559] dark:text-slate-300">
              {t.profile.orgLabel}
            </label>
            <input
              type="text"
              value={org}
              onChange={(e) => setOrg(e.target.value)}
              className="w-full rounded-lg border border-[#DCE4EC] px-3 py-2.5 text-sm text-[#152332] focus:border-[#164E7A] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-amber-400"
            />
          </div>
        </div>

        <button
          type="submit"
          className="rounded-lg bg-[#164E7A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103B5E] dark:bg-amber-500 dark:text-slate-950 dark:hover:bg-amber-400"
        >
          {t.profile.saveBtn}
        </button>
      </form>
    </div>
  );
}
