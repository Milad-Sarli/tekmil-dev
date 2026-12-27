import { useState, type FormEvent } from "react";
import {
  BUDGET_IDS,
  CONTACT_EMAIL,
  PROJECT_TYPE_IDS,
  type BudgetId,
  type ProjectTypeId,
} from "../data";
import { useLanguage } from "../i18n/context";
import { copyText, isValidEmail } from "../lib";

type FormState = {
  name: string;
  email: string;
  projectType: ProjectTypeId | "";
  budget: BudgetId | "";
  summary: string;
};

type FormErrors = Partial<Record<keyof FormState, true>>;

const EMPTY: FormState = {
  name: "",
  email: "",
  projectType: "",
  budget: "",
  summary: "",
};

export function Contact() {
  const { t } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(next: FormState): FormErrors {
    const nextErrors: FormErrors = {};
    if (next.name.trim().length < 2) nextErrors.name = true;
    if (!isValidEmail(next.email)) nextErrors.email = true;
    if (!next.projectType) nextErrors.projectType = true;
    if (!next.budget) nextErrors.budget = true;
    if (next.summary.trim().length < 20) nextErrors.summary = true;
    return nextErrors;
  }

  function buildBrief(next: FormState): string {
    const typeLabel = next.projectType ? t.contact.types[next.projectType] : "";
    const budgetLabel = next.budget ? t.contact.budgets[next.budget] : "";
    return [
      `${t.contact.brief.name}: ${next.name.trim()}`,
      `${t.contact.brief.email}: ${next.email.trim()}`,
      `${t.contact.brief.projectType}: ${typeLabel}`,
      `${t.contact.brief.budget}: ${budgetLabel}`,
      "",
      `${t.contact.brief.summary}:`,
      next.summary.trim(),
    ].join("\n");
  }

  async function handleCopyEmail() {
    const ok = await copyText(CONTACT_EMAIL);
    if (!ok) return;
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  }

  async function handleCopyBrief() {
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    const ok = await copyText(buildBrief(values));
    if (!ok) return;
    setCopiedBrief(true);
    window.setTimeout(() => setCopiedBrief(false), 1800);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(`${t.contact.brief.subject} ${values.name.trim()}`);
    const body = encodeURIComponent(buildBrief(values));
    setSubmitted(true);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  return (
    <section id="contact" className="border-t border-[var(--color-line)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
        <div>
          <p className="kicker">{t.contact.kicker}</p>
          <h2 className="display mt-3 text-4xl text-[var(--color-paper)] sm:text-5xl">
            {t.contact.title}
          </h2>
          <p className="mt-4 max-w-md text-[var(--color-muted)]">{t.contact.body}</p>

          <div className="mt-8 rounded-2xl border border-[var(--color-line)] bg-[rgb(22_24_20_/_0.55)] p-5">
            <p className="font-mono text-[0.68rem] tracking-[0.16em] text-[var(--color-amber)]">
              {t.contact.studioEmail}
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-3 block text-2xl text-[var(--color-paper)] hover:text-[var(--color-amber-2)]"
            >
              {CONTACT_EMAIL}
            </a>
            <button
              type="button"
              className="btn btn-ghost mt-5"
              onClick={handleCopyEmail}
            >
              {copiedEmail ? t.contact.copied : t.contact.copyEmail}
            </button>
            <p className="mt-3 min-h-5 text-sm text-[var(--color-emerald)]" aria-live="polite">
              {copiedEmail ? t.contact.emailCopied : ""}
            </p>
          </div>
        </div>

        <form
          className="rounded-2xl border border-[var(--color-line)] bg-[rgb(22_24_20_/_0.55)] p-5 sm:p-7"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-2 block text-[var(--color-muted)]">{t.contact.name}</span>
              <input
                className="field"
                name="name"
                autoComplete="name"
                value={values.name}
                aria-invalid={Boolean(errors.name)}
                onChange={(event) => update("name", event.target.value)}
              />
              {errors.name ? <span className="mt-1 block text-xs text-[#d27a5a]">{t.contact.errors.name}</span> : null}
            </label>
            <label className="block text-sm">
              <span className="mb-2 block text-[var(--color-muted)]">{t.contact.email}</span>
              <input
                className="field"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                aria-invalid={Boolean(errors.email)}
                onChange={(event) => update("email", event.target.value)}
              />
              {errors.email ? <span className="mt-1 block text-xs text-[#d27a5a]">{t.contact.errors.email}</span> : null}
            </label>
            <label className="block text-sm">
              <span className="mb-2 block text-[var(--color-muted)]">{t.contact.projectType}</span>
              <select
                className="field"
                name="projectType"
                value={values.projectType}
                aria-invalid={Boolean(errors.projectType)}
                onChange={(event) => update("projectType", event.target.value as ProjectTypeId | "")}
              >
                <option value="">{t.contact.selectType}</option>
                {PROJECT_TYPE_IDS.map((id) => (
                  <option key={id} value={id}>
                    {t.contact.types[id]}
                  </option>
                ))}
              </select>
              {errors.projectType ? (
                <span className="mt-1 block text-xs text-[#d27a5a]">{t.contact.errors.projectType}</span>
              ) : null}
            </label>
            <label className="block text-sm">
              <span className="mb-2 block text-[var(--color-muted)]">{t.contact.budget}</span>
              <select
                className="field"
                name="budget"
                value={values.budget}
                aria-invalid={Boolean(errors.budget)}
                onChange={(event) => update("budget", event.target.value as BudgetId | "")}
              >
                <option value="">{t.contact.selectRange}</option>
                {BUDGET_IDS.map((id) => (
                  <option key={id} value={id}>
                    {t.contact.budgets[id]}
                  </option>
                ))}
              </select>
              {errors.budget ? <span className="mt-1 block text-xs text-[#d27a5a]">{t.contact.errors.budget}</span> : null}
            </label>
          </div>

          <label className="mt-4 block text-sm">
            <span className="mb-2 block text-[var(--color-muted)]">{t.contact.summary}</span>
            <textarea
              className="field"
              name="summary"
              value={values.summary}
              aria-invalid={Boolean(errors.summary)}
              onChange={(event) => update("summary", event.target.value)}
            />
            {errors.summary ? (
              <span className="mt-1 block text-xs text-[#d27a5a]">{t.contact.errors.summary}</span>
            ) : null}
          </label>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="submit" className="btn btn-primary">
              {t.contact.openDraft}
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleCopyBrief}>
              {copiedBrief ? t.contact.briefCopied : t.contact.copyBrief}
            </button>
          </div>
          <p className="mt-3 min-h-5 text-sm text-[var(--color-muted)]" aria-live="polite">
            {submitted
              ? t.contact.submittedHint
              : copiedBrief
                ? t.contact.briefCopiedLive
                : t.contact.submitHint}
          </p>
        </form>
      </div>
    </section>
  );
}
