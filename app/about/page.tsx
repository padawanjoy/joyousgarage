import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = pageMeta({
  path: "/about",
  title: "About",
  description: "Padawan Joy, 20년 가까이 웹, 모바일, 데스크톱, 서버, AI 등 다양한 분야에서 개발해 온 개발자입니다.",
});

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main" className="about-page">
        <header className="page-header">
          <h1 className="section-title">Padawan Joy</h1>
          <p className="page-lead">
            20년 가까이 개발자로 일하고 있어요.
            <br />
            여전히 새로운 것을 배우고 만드는 일이 즐겁습니다.
          </p>
        </header>

        <div className="row about-row">
          <aside className="row-head about-aside">
            <h2 className="row-title">연락</h2>
            <p>피드백이나 협업 제안, 오류 제보는 언제든 환영합니다.</p>
            <ul className="about-contact">
              <li>
                Email:{" "}
                <a href="mailto:padawan.joy@gmail.com">
                  padawan.joy@gmail.com
                </a>
              </li>
              <li>
                GitHub:{" "}
                <a
                  href="https://github.com/padawanjoy"
                  target="_blank"
                  rel="noreferrer"
                >
                  @padawanjoy
                </a>
              </li>
              <li>
                Threads:{" "}
                <a
                  href="https://www.threads.com/@padawan.joy"
                  target="_blank"
                  rel="noreferrer"
                >
                  @padawan.joy
                </a>
              </li>
              <li>
                X:{" "}
                <a
                  href="https://x.com/padawanjoy"
                  target="_blank"
                  rel="noreferrer"
                >
                  @padawanjoy
                </a>
              </li>
              <li>
                Newsletter:{" "}
                <Link href="/#newsletter">Builder&apos;s Letter</Link>
              </li>
            </ul>
          </aside>
          <article className="row-body about-bio">
            <p>
              안녕하세요, <strong>Padawan Joy</strong>입니다.
            </p>

            <h2>이름 이야기</h2>
            <p>
              Padawan(파다완)은 스타워즈에서 제다이가 되기 위해 수련하는
              견습생을 가리킵니다. 개발자로 일한 지 20년이 다 되어 가지만, 처음
              이 닉네임을 정할 때 했던 다짐은 지금도 그대로예요.{" "}
              <strong>&ldquo;안주하지 말고 계속 배우자.&rdquo;</strong>{" "}
              그래서 지금도 스스로를 견습생이라 부릅니다.
            </p>

            <h2>만들어 온 것들</h2>
            <p>이런저런 환경을 두루 거쳤어요.</p>
            <ul>
              <li>
                <strong>웹</strong> — 프론트엔드 (React, Angular 등), 백엔드
                (Node.js, Spring 등)
              </li>
              <li>
                <strong>데스크톱</strong> — Windows, macOS
              </li>
              <li>
                <strong>모바일 네이티브</strong> — iOS (Objective-C, Swift),
                Android (Java, Kotlin)
              </li>
              <li>
                <strong>모바일 하이브리드</strong> — Ionic, React Native
              </li>
            </ul>
            <p>
              플랫폼마다 문제를 푸는 방식이 달랐고, 앞에서 익힌 기술이
              다음 환경에서 도움이 되는 경우가 많았어요.
            </p>

            <h2>AI와 보낸 시간</h2>
            <p>
              2016년 3월 이세돌 9단과 알파고의 대국을 본 직후부터 머신러닝을
              공부하기 시작했어요. 그 뒤로 거쳐온 것들은 이렇습니다.
            </p>
            <ul>
              <li>머신러닝·딥러닝 기반 서비스 개발</li>
              <li>컴퓨터 비전 모델</li>
              <li>few-shot 음성 합성 솔루션</li>
              <li>LLM 기반 서비스 개발</li>
            </ul>

            <h2>이 사이트</h2>
            <p>
              예전에는 티스토리에서 블로그를 운영했어요. 플랫폼에 묶여 있다 보니
              디자인을 바꾸거나 기능을 붙이려 할 때마다 막히는 게 많았고, 결국
              직접 만들어서 다시 시작하기로 했어요. 천천히, 오래 쓸 생각입니다.
            </p>

          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
