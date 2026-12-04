export interface Series {
  slug: string;
  name: string;
  description: string;
  intro?: string;
}

export const SERIES: Record<string, Series> = {
  newsletter: {
    slug: "newsletter",
    name: "Building My Own Newsletter",
    description:
      "기존 뉴스레터 플랫폼에 의존하지 않고 Vercel, Resend, Neon을 활용해 뉴스레터 시스템을 직접 구현합니다.",
    intro: "뉴스레터를 직접 만들어 가는 과정을 기록합니다.",
  },
};

export function getSeries(slug: string): Series | undefined {
  return SERIES[slug];
}
