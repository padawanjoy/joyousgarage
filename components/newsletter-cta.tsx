"use client";

import { useState } from "react";

type State =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

export function NewsletterCTA() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state.kind === "submitting") return;
    const trimmed = email.trim();
    if (!trimmed) {
      setState({ kind: "error", message: "이메일 주소를 입력해 주세요." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setState({ kind: "error", message: "올바른 이메일 주소를 입력해 주세요." });
      return;
    }

    setState({ kind: "submitting" });
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      if (!res.ok) {
        setState({ kind: "error", message: "문제가 발생했어요. 잠시 후 다시 시도해 주세요." });
        return;
      }
      setState({ kind: "success" });
      setEmail("");
    } catch {
      setState({ kind: "error", message: "인터넷 연결을 확인한 뒤 다시 시도해 주세요." });
    }
  }

  const submitting = state.kind === "submitting";

  return (
    <section className="row cta" id="newsletter" aria-labelledby="newsletter-title">
      <div className="row-head">
        <h2 id="newsletter-title" className="row-title">
          Builder&apos;s Letter
        </h2>
      </div>
      <div className="row-body cta-form-area">
        <p className="cta-desc">아직 뉴스레터를 준비하고 있어요. 첫 소식은 준비되는 대로 이메일로 보내 드릴게요.</p>
        {state.kind === "success" ? (
          <div className="cta-success" role="status">
            <span className="cta-success-icon" aria-hidden="true">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <span className="cta-success-text">
              <strong>확인 메일을 보냈어요</strong>
              <small>메일이 보이지 않으면 스팸함도 확인해 주세요.</small>
            </span>
          </div>
        ) : (
          <>
            <form className="cta-form" onSubmit={handleSubmit} noValidate>
              <input
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                spellCheck={false}
                required
                placeholder="이메일 주소"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitting}
                aria-label="이메일 주소"
              />
              <button type="submit" disabled={submitting}>
                {submitting ? "확인 메일 보내는 중…" : "구독하기"}
              </button>
            </form>
            <div className="cta-form-foot">
              {state.kind === "error" && (
                <span className="cta-error" role="alert">
                  {state.message}
                </span>
              )}
              <a className="cta-rss-link" href="/rss.xml">
                RSS로도 글을 받아볼 수 있어요.
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
