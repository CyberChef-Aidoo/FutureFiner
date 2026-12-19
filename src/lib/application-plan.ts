export const applicationSteps = [
  { id: 'source', label: 'Read the official listing', description: 'Confirm that the opportunity is still available.' },
  { id: 'eligibility', label: 'Check eligibility and the deadline', description: 'Confirm requirements and the provider’s time zone.' },
  { id: 'documents', label: 'Prepare the required documents', description: 'Tailor your CV, statements, references, or portfolio.' },
  { id: 'submitted', label: 'I submitted through the provider', description: 'Tick this only after you have sent your application.' },
] as const;

export type ApplicationStepId = (typeof applicationSteps)[number]['id'];
export const planChangedEvent = 'future-finder:application-plan-changed';
export function applicationPlanKey(slug: string) { return `future-finder:application-plan:${slug}`; }

export function parseApplicationPlan(value: string | null): ApplicationStepId[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return applicationSteps.filter(step => parsed.includes(step.id)).map(step => step.id);
  } catch { return []; }
}
