import { createHash } from "node:crypto";
import Link from "next/link";
import type { Metadata } from "next";
import { eq } from "drizzle-orm";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ConfirmForm } from "@/components/confirm-form";
import { db } from "@/lib/db";
import { subscribers } from "@/lib/db/schema";

export const metadata: Metadata = {
  title: "뉴스레터 구독 확인",
  description: "뉴스레터 구독을 완료해 주세요.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

type Outcome =
  | { kind: "valid"; maskedEmail: string }
  | { kind: "invalid" }
  | { kind: "expired" }
  | { kind: "already" };

function maskEmail(email: string): string {
  const at = email.indexOf("@");
  if (at <= 0) return email;
  const head = email.slice(0, at);
  const domain = email.slice(at);
  const first = head[0] ?? "";
  return `${first}${"*".repeat(Math.max(1, head.length - 1))}${domain}`;
}

async function checkToken(rawToken: string): Promise<Outcome> {
  if (!/^[a-f0-9]{64}$/.test(rawToken)) {
    return { kind: "invalid" };
  }

  const hash = createHash("sha256").update(rawToken).digest("hex");
  const rows = await db
    .select()
    .from(subscribers)
    .where(eq(subscribers.confirmationTokenHash, hash));

  if (rows.length === 0) {
    return { kind: "invalid" };
  }

  const sub = rows[0];

  if (sub.status === "confirmed") {
    return { kind: "already" };
  }

  if (
    !sub.confirmationTokenExpiresAt ||
    sub.confirmationTokenExpiresAt.getTime() < Date.now()
  ) {
    return { kind: "expired" };
  }

  return { kind: "valid", maskedEmail: maskEmail(sub.email) };
}

export default async function ConfirmPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const outcome = await checkToken(token);

  return (
    <>
      <Header />
      <main id="main" className="not-found-page">
        <section className="not-found-content">
          {outcome.kind === "valid" && (
            <>
              <h1 className="section-title">
                구독을 확인해 주세요.
              </h1>
              <p className="page-lead">
                <strong>{outcome.maskedEmail}</strong> 주소로 확인 메일을 받으셨다면, 아래 버튼을 눌러
                구독을 완료해 주세요.
              </p>
              <ConfirmForm token={token} />
            </>
          )}

          {outcome.kind === "expired" && (
            <>
              <h1 className="section-title">
                확인 링크가 만료됐어요.
              </h1>
              <p className="page-lead">
                확인 메일 링크는 발송 후 24시간 동안만 유효해요. 다시 구독을
                신청해 주시면 새 확인 메일을 보내드릴게요.
              </p>
              <div className="not-found-actions">
                <Link href="/#newsletter" className="not-found-link">
                  다시 구독하기
                </Link>
              </div>
            </>
          )}

          {outcome.kind === "already" && (
            <>
              <h1 className="section-title">이미 구독 중이에요.</h1>
              <p className="page-lead">
                구독이 이미 완료된 주소예요. 첫 소식은 준비되는 대로 이메일로
                보내 드릴게요.
              </p>
              <div className="not-found-actions">
                <Link href="/" className="not-found-link">
                  Back to home
                </Link>
              </div>
            </>
          )}
          {outcome.kind === "invalid" && (
            <>
              <h1 className="section-title">유효하지 않은 링크예요.</h1>
              <p className="page-lead">
                메일에서 받은 링크가 맞는지 다시 확인해 주세요. 이미 구독을
                완료하셨다면 따로 하실 일은 없어요.
              </p>
              <div className="not-found-actions">
                <Link href="/" className="not-found-link">
                  Back to home
                </Link>
                <Link href="/#newsletter" className="not-found-link">
                  뉴스레터 구독하기
                </Link>
              </div>
            </>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
