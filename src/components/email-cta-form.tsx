"use client";

import { useId, useState, type FormEvent } from "react";

/**
 * The hero/bottom-CTA email form, matching the live site's `CtaFormControl`:
 * a white pill (3px padding, 1px white border, 8px radius) containing a
 * floating-label input and a black 48px submit button. Submitting a valid
 * email continues to GitHub's signup flow, exactly like the real page.
 */
export function EmailCtaForm({ formId }: { formId: string }) {
  const uid = useId();
  const inputId = `${formId}-${uid}`;
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!value) {
      setError("Please enter your email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError("Sorry, that email doesn’t look valid. Please try again.");
      return;
    }
    setError(null);
    const params = new URLSearchParams({
      user_email: value,
      source: "form-home-signup",
    });
    window.location.href = `https://github.com/signup?${params.toString()}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      action="https://github.com/signup"
      method="get"
      aria-label="Sign up for GitHub"
      noValidate
      className="flex w-full flex-col items-start gap-4 md:w-auto md:flex-row md:items-end"
    >
      <div className="w-full md:w-auto">
        <div
          className="flex w-full flex-wrap items-center gap-1 rounded-brand-md p-[3px] max-md:[&>button]:w-full max-[460px]:flex-wrap"
          style={{
            border: "1px solid #ffffff",
            background:
              "linear-gradient(90deg, #fffffff2 0%, #ffffff91 300%)",
          }}
        >
          <div className="cta-field min-w-0 w-full flex-1 md:w-[260px]">
            <input
              id={inputId}
              name="user_email"
              type="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="you@domain.com"
              value={email}
              aria-invalid={error ? "true" : "false"}
              aria-describedby={error ? `${inputId}-error` : undefined}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(null);
              }}
              className="cta-input h-12 w-full rounded-brand-sm bg-transparent pb-[6px] pl-[18px] pr-3 pt-[22px] type-ui text-black outline-none"
            />
            <label htmlFor={inputId} className="cta-label type-ui">
              Enter your email
            </label>
          </div>
          <button
            type="submit"
            className="h-12 shrink-0 cursor-pointer rounded-[6px] border border-black bg-black px-6 type-ui fw-medium-brand text-white transition-[background-color] duration-100 hover:bg-[#353d37] active:bg-[#353d37]"
          >
            Sign up for GitHub
          </button>
        </div>
        <div
          id={`${inputId}-error`}
          role="status"
          aria-live="polite"
          className="min-h-6 pt-1.5 type-ui text-[#ff8182]"
        >
          {error}
        </div>
      </div>
      <a
        href="https://github.com/github-copilot/pro"
        className="inline-flex h-14 shrink-0 items-center justify-center rounded-brand-md border border-white bg-[#1f232866] px-7 type-ui fw-medium-brand text-white no-underline transition-[background-color] duration-100 hover:bg-[#1f232899] w-full md:w-auto"
      >
        Try GitHub Copilot
      </a>
    </form>
  );
}
