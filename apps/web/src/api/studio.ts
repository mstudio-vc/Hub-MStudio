import { http } from './http';
import { invalidate, useResource } from './resource';
import type { ActivityEvent, GeneralSettings, Member, NotificationPref, Onboarding, SourceKey, SourcesSettings } from './types';

export const useActivity = () => useResource<ActivityEvent[]>('/activity');

export const useGeneralSettings = () => useResource<GeneralSettings>('/settings/general');
export async function saveGeneralSettings(settings: GeneralSettings): Promise<void> {
  await http.put('/settings/general', settings);
  invalidate('/settings/general');
}

export const useMembers = () => useResource<Member[]>('/settings/members');

export const useNotificationPrefs = () => useResource<NotificationPref[]>('/settings/notifications');
export async function saveNotificationPref(key: string, pref: { email: boolean; inApp: boolean }): Promise<void> {
  await http.put(`/settings/notifications/${key}`, pref);
  invalidate('/settings/notifications');
}

export const useSourcesSettings = () => useResource<SourcesSettings>('/settings/sources');
export async function saveSourceAssociation(source: SourceKey, startup: string, value: string): Promise<void> {
  await http.put(`/settings/sources/${source}/associations`, { startup, value });
  invalidate('/settings/sources');
}

export const useOnboarding = () => useResource<Onboarding>('/onboarding/sources');
export async function saveOnboardingSource(source: SourceKey, change: { connected?: boolean; root?: string }): Promise<void> {
  await http.put(`/onboarding/sources/${source}`, change);
  invalidate('/onboarding/sources');
}
