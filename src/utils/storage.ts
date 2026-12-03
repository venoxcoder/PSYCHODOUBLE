import { Scenario, SessionRecord, StepOption } from '../types/simulator';

const CUSTOM_SCENARIOS_KEY = 'psycho_double_custom_scenarios_v1';
const SESSION_HISTORY_KEY = 'psycho_double_session_history_v1';

export function loadCustomScenarios(): Scenario[] {
  try {
    const raw = localStorage.getItem(CUSTOM_SCENARIOS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomScenarios(scenarios: Scenario[]): void {
  try {
    localStorage.setItem(CUSTOM_SCENARIOS_KEY, JSON.stringify(scenarios));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadSessionHistory(): SessionRecord[] {
  try {
    const raw = localStorage.getItem(SESSION_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSessionHistory(sessions: SessionRecord[]): void {
  try {
    localStorage.setItem(SESSION_HISTORY_KEY, JSON.stringify(sessions));
  } catch {
    // Ignore storage quota errors
  }
}

export function shuffleOptions(options: StepOption[]): StepOption[] {
  const copy = [...options];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
