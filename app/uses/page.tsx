import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = pageMeta({
  path: "/uses",
  title: "Uses",
  description: "자주 사용하는 도구와 개발 환경을 소개합니다.",
});

interface Item {
  name: string;
  note: string;
  href?: string;
}

interface UsesSection {
  heading: string;
  items: Item[];
}

const SECTIONS: UsesSection[] = [
  {
    heading: "Hardware",
    items: [
      { name: "MacBook Pro 16\" M4 Max", note: "메인 작업용" },
      { name: "MacBook Pro 16\" M1 Max", note: "백업용 · 외부 작업용" },
      { name: "MacBook Air M4", note: "휴대용" },
      { name: "Mac Studio M1 Ultra", note: "빌드 및 렌더링용" },
      { name: "Mac mini M4", note: "홈 서버 및 테스트용" },
      { name: "Mac mini M1", note: "보조 노드" },
      { name: "Studio Display", note: "27인치 · 코드와 미리보기 분할" },
      { name: "Keychron K3 Pro", note: "무선 · 로우 프로파일 갈축" },
      { name: "Magic Trackpad", note: "마우스 안 씀" },
    ],
  },
  {
    heading: "Editor & Terminal",
    items: [
      { name: "Cursor", note: "메인 에디터 · AI 보조 코딩" },
      { name: "Claude Code", note: "터미널 기반 AI 페어 프로그래밍" },
      { name: "Codex", note: "OpenAI 코딩 에이전트" },
      { name: "Antigravity", note: "Google의 에이전트 기반 IDE · 백그라운드 작업" },
      { name: "iTerm2", note: "Zsh · Starship 프롬프트" },
      { name: "Warp", note: "가끔 사용" },
    ],
  },
  {
    heading: "Browser & Everyday Apps",
    items: [
      { name: "Chrome, Edge, Aside, Arc", note: "사용하는 브라우저" },
      { name: "Raycast", note: "Spotlight 대체" },
      { name: "1Password", note: "비밀번호 및 시크릿 관리" },
      { name: "Notion", note: "장기 기록 및 기획" },
      { name: "Obsidian", note: "로컬 노트 · 지식 그래프" },
      { name: "CleanShot X", note: "화면 캡처 및 녹화" },
    ],
  },
  {
    heading: "Dev Stack",
    items: [
      { name: "Next.js 15", note: "주력 풀스택 프레임워크 · 이 사이트에도 사용", href: "https://nextjs.org" },
      { name: "TypeScript", note: "기본 선택지" },
      { name: "Vercel", note: "호스팅 및 배포" },
      { name: "Neon", note: "서버리스 PostgreSQL" },
      { name: "Resend", note: "이메일 발송" },
      { name: "Supabase", note: "PostgreSQL · 인증 · 스토리지" },
      { name: "Firebase", note: "실시간 데이터베이스 · 사용자 인증" },
      { name: "React Native + Expo", note: "모바일 앱 개발" },
    ],
  },
  {
    heading: "Design",
    items: [
      { name: "Figma", note: "와이어프레임 및 목업" },
      { name: "Sketch", note: "UI 디자인" },
      { name: "Photoshop", note: "래스터 이미지 편집" },
      { name: "Illustrator", note: "벡터 그래픽 및 아이콘" },
      { name: "Excalidraw", note: "다이어그램 및 아이디어 정리" },
      { name: "ColorSlurp", note: "색상 추출" },
    ],
  },
  {
    heading: "Services",
    items: [
      { name: "GitHub", note: "코드 관리 · 이슈 · PR" },
      { name: "Linear", note: "개인 프로젝트 이슈 관리" },
      { name: "Cloudflare", note: "DNS 및 일부 정적 리소스 관리" },
    ],
  },
];

export default function UsesPage() {
  return (
    <>
      <Header />
      <main id="main" className="uses-page">
        <header className="page-header">
          <h1 className="section-title">Tools I reach for</h1>
          <p className="page-lead">자주 쓰는 도구와 작업 환경.</p>
          <p className="page-meta">Last updated 2026.12</p>
        </header>

        <nav className="uses-toc" aria-label="도구 분류">
          {SECTIONS.map((s) => (
            <a key={s.heading} href={`#${s.heading.toLowerCase().replace(/\s+/g, "-")}`}>
              {s.heading}
            </a>
          ))}
        </nav>

        {SECTIONS.map((section) => (
          <section
            key={section.heading}
            className="row uses-section"
            id={section.heading.toLowerCase().replace(/\s+/g, "-")}
          >
            <div className="row-head">
              <h2 className="row-title">{section.heading}</h2>
            </div>
            <ul className="row-body uses-list">
              {section.items.map((item) => (
                <li key={item.name}>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className="uses-name">
                      {item.name}
                    </a>
                  ) : (
                    <span className="uses-name">{item.name}</span>
                  )}
                  <span className="uses-note">{item.note}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
