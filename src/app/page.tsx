import type { Metadata } from "next";
import type { ComponentPropsWithoutRef } from "react";
import { InteractiveOrb } from "@/components/landing/interactive-orb";
import { LogoIntro } from "@/components/landing/logo-intro";
import { ProjectShowcase } from "@/components/landing/project-showcase";
import { Wordmark } from "@/components/landing/wordmark";
import { Reveal } from "@/components/landing/reveal";
import "./landing.css";

export const metadata: Metadata = {
  description:
    "Core Luma는 기획부터 디자인, 개발, 출시까지 한 팀에서 이어가는 2인 프로덕트 스튜디오입니다.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/images/logo/coreluma-landing-icon.svg", type: "image/svg+xml", sizes: "any" }],
  },
};

const navigation = [
  { label: "Studio", href: "#studio" },
  { label: "Service", href: "#service" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const principles = [
  {
    number: "01",
    keyword: "Clarity",
    title: ["무엇을 만들지보다", "왜 필요한지 먼저"],
    description:
      "아이디어의 중심에 있는 문제를 먼저 들여다봅니다. 이유가 분명한 기능만 남겨 제품의 방향을 선명하게 만듭니다.",
  },
  {
    number: "02",
    keyword: "Craft",
    title: ["디자인과 개발이", "한 호흡으로"],
    description:
      "기획 · UX · 디자인 · 프론트엔드 · 백엔드가 두 사람 안에서 이어집니다. 전달 과정에서 의도가 흐려지지 않습니다.",
  },
  {
    number: "03",
    keyword: "Launch",
    title: ["만드는 것에서", "끝나지 않도록"],
    description:
      "출시 이후의 운영과 성장까지 고려해 설계합니다. 실제 사용자를 만나는 순간부터가 진짜 시작이라고 생각합니다.",
  },
];

const services = [
  {
    number: "01",
    keyword: "Product design",
    title: "프로덕트 기획 · 디자인",
    description: "문제 정의부터 사용자 흐름, UI 시스템까지 제품의 뼈대를 함께 설계합니다.",
  },
  {
    number: "02",
    keyword: "Web",
    title: "웹 서비스 · 홈페이지",
    description: "브랜드의 인상과 검색 성과를 함께 잇는 빠르고 단단한 웹을 만듭니다.",
  },
  {
    number: "03",
    keyword: "Application",
    title: "앱 개발",
    description: "iOS · Android 앱을 설계하고 출시 후 업데이트까지 함께 운영합니다.",
  },
  {
    number: "04",
    keyword: "AI product",
    title: "AI 프로덕트",
    description: "대화, 추천, 자동화 등 AI가 실제 가치를 만드는 지점을 찾아 제품으로 구현합니다.",
  },
  {
    number: "05",
    keyword: "Backend",
    title: "서버 · 인프라",
    description: "Spring, AWS 기반의 안정적인 백엔드와 운영 가능한 인프라를 구축합니다.",
  },
];

const works = [
  {
    number: "01",
    name: "붕어빵 탐험대",
    category: "붕어빵 취향 테스트",
    description: "팥냥이와 함께 떠나는 붕어빵 탐험. 간단한 질문에 답하면 나와 꼭 맞는 붕어빵 취향을 찾아 주는 웹 서비스예요.",
    features: ["캐릭터 팥냥이와 함께하는 취향 테스트", "답변에 맞춘 붕어빵 취향 결과", "로그인하고 이어서 즐기기"],
    tags: ["웹", "테스트"],
    href: "https://bunglog.coreluma.kr/",
    logo: "/images/logo/bunglogLogo.png",
    previews: ["/images/projects/bunglog-main.jpg", "/images/projects/bunglog-book.jpg"],
    glow: "246, 165, 90",
  },
  {
    number: "02",
    name: "Bobf",
    category: "팀 점심 메뉴 추천",
    description: "바쁜 팀의 '오늘 뭐 먹지'를 빠르게 끝내 주는 메뉴 추천 서비스예요. 추천부터 팀원과 함께 정하는 과정까지 한 번에 해결해요.",
    features: ["오늘의 메뉴 빠른 추천", "팀원과 함께 고르는 그룹 결정", "설치 없이 웹에서 바로 사용"],
    tags: ["웹", "추천"],
    href: "https://bobf.coreluma.kr/",
    logo: "/images/logo/bobf-logo-white-text.png",
    glow: "107, 226, 154",
  },
  {
    number: "03",
    name: "Bripick",
    category: "개발자를 위한 블록형 이력서 빌더",
    description: "경력, 프로젝트, 기술 스택을 블록처럼 쌓아 이력서를 완성해요. 쓰는 동안 A4 페이지 나눔을 확인하고, 보이는 그대로 PDF나 링크로 공유할 수 있어요.",
    features: ["블록 단위 편집과 숨기기", "A4 기준 페이지 나눔 실시간 확인", "PDF 저장 · 링크 하나로 공유", "가입 없이 시작, Google · 카카오 로그인"],
    tags: ["웹", "이력서", "PDF"],
    href: "https://bripick.coreluma.kr/",
    logo: "/images/logo/bripick_logo.svg",
    preview: "/images/projects/bripick-editor.webp",
    previewPosition: "center",
    glow: "99, 146, 255",
  },
  {
    number: "04",
    name: "티키",
    category: "주식 시세 데스크톱 펫",
    description: "관심 종목을 캔들 모양 캐릭터 티키로 바꿔 화면 아래에 띄워요. 등락률에 따라 표정과 걸음이 바뀌어, 차트를 열지 않고도 오늘 시세를 확인할 수 있어요.",
    features: ["등락률에 따라 바뀌는 9단계 표정", "5분 내 ±3% 급등락 알림", "미국 주식 하루 23시간 시세", "코스튬 · 인형뽑기 · 티키 달리기"],
    tags: ["Windows", "데스크톱", "주식"],
    href: "https://ticky.coreluma.kr/",
    logo: "/images/logo/ticky-logo.svg",
    preview: "/images/projects/ticky-preview.png",
    previewPosition: "center",
    glow: "240, 68, 82",
  },
];

// Anonymous member profiles. Years and skills are placeholders until confirmed; duties follow from the roles and the services above.
const members = [
  {
    role: "Frontend",
    roleKo: "프론트엔드 · 프로덕트 디자인",
    years: 6,
    quote: "화면 한 장에도 분명한 이유가 있어야 한다고 믿어요.",
    intro: "사용자가 처음 마주하는 화면부터 손에 익는 흐름까지 설계하고 만듭니다.",
    duties: ["서비스 기획과 사용자 흐름 설계", "UI 디자인과 디자인 시스템", "웹 · 앱 화면 개발"],
    skills: ["Next.js", "React", "TypeScript", "UI/UX"],
  },
  {
    role: "Backend",
    roleKo: "백엔드 · 인프라 · AI",
    years: 7,
    quote: "보이지 않는 곳이 단단해야 제품이 오래 갑니다.",
    intro: "서버와 데이터, AI 기능이 어떤 상황에서도 안정적으로 돌아가게 만듭니다.",
    duties: ["API와 데이터베이스 설계", "AWS 인프라 구축과 운영", "AI 기능 연동"],
    skills: ["Spring", "AWS", "Database", "AI"],
  },
];

// Same as the shared Container, with roomier side padding on phones.
function LandingContainer({ className = "", ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={`mx-auto w-full max-w-7xl px-7 sm:px-10 md:px-12 ${className}`} {...props} />;
}

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LandingHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#05070d]/60 backdrop-blur-xl">
      <LandingContainer className="flex h-18 items-center justify-between">
        <a href="#top" className="inline-flex items-center gap-2.5 text-base font-semibold tracking-[-0.02em]" aria-label="Core Luma home">
          <Wordmark className="h-5 w-auto text-white md:h-6" />
        </a>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Landing navigation">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-white/60 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold md:gap-2 md:px-5 md:py-2.5 md:text-sm text-[#05070d] transition hover:bg-[#bfe4ff]"
        >
          프로젝트 문의
          <ArrowIcon className="size-4" />
        </a>
      </LandingContainer>
    </header>
  );
}

function HeroSection() {
  return (
    <section id="top" className="landing-hero relative flex min-h-svh items-end overflow-hidden pt-18 md:items-center">
      <div className="landing-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <InteractiveOrb />

      <LandingContainer className="relative z-10 pt-20 pb-14 md:py-20">
        <div className="landing-fade-in hidden items-center justify-between font-mono text-xs md:flex text-white/50">
          <span>Core Luma</span>
          <span>Product Studio</span>
        </div>

        <h1 className="landing-serif text-center text-[25vw] [filter:drop-shadow(0_6px_28px_rgba(5,7,13,0.6))] md:mt-10 md:[filter:none] md:text-[clamp(4.5rem,17vw,17rem)] leading-[0.86] tracking-[-0.03em]">
          <span className="landing-hero-line">
            <span style={{ animationDelay: "calc(var(--landing-intro) + 150ms)" }}>Light</span>
          </span>
          <span className="landing-hero-line">
            <span className="text-[#8fd3ff]" style={{ animationDelay: "calc(var(--landing-intro) + 320ms)" }}>
              the Core
            </span>
          </span>
        </h1>

        <div
          className="landing-fade-in mt-10 flex flex-col items-center justify-between gap-7 md:mt-14 md:gap-8 md:flex-row md:items-end"
          style={{ animationDelay: "calc(var(--landing-intro) + 700ms)" }}
        >
          <p className="max-w-md text-center text-xl leading-relaxed text-white/70 md:text-left">
            아이디어의 중심을 밝혀,
            <br />
            <strong className="font-semibold text-white">제품으로 완성하는 프로덕트 스튜디오</strong>
          </p>
          <a
            href="#work"
            className="group inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition hover:border-white hover:bg-white hover:text-[#05070d]"
          >
            작업 살펴보기
            <ArrowIcon className="size-4 transition group-hover:translate-x-1" />
          </a>
        </div>
      </LandingContainer>

      <div className="landing-fade-in absolute bottom-8 left-1/2 hidden md:block -translate-x-1/2 font-mono text-[0.7rem] text-white/40" style={{ animationDelay: "calc(var(--landing-intro) + 1100ms)" }}>
        Scroll
      </div>
    </section>
  );
}

function StudioSection() {
  return (
    <section id="studio" className="relative border-t border-white/10 py-32 sm:py-44">
      <LandingContainer>
        <Reveal className="font-mono text-xs text-white/40">Core Luma</Reveal>
        <Reveal delay={100}>
          <h2 className="mt-10 max-w-5xl text-[clamp(2.6rem,6vw,5.8rem)] leading-[1.12] font-semibold tracking-[-0.045em]">
            좋은 제품에는
            <br />
            <span className="text-white/35">빛나는 중심이 있습니다.</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-8 md:mt-16 md:grid-cols-2 md:gap-10">
          <Reveal delay={200}>
            <p className="font-mono text-sm text-[#8fd3ff]">Design · Engineering · Launch</p>
          </Reveal>
          <Reveal delay={300}>
            <p className="text-lg leading-[1.9] text-white/65">
              Core Luma는 두 명의 메이커가 기획, 디자인, 개발, 출시를 한 흐름으로 이어가는 프로덕트 스튜디오입니다.
              흩어진 아이디어를 하나의 중심으로 모으고, 사용자가 실제로 쓰는 제품으로 완성합니다.
            </p>
          </Reveal>
        </div>
      </LandingContainer>
    </section>
  );
}

function PrinciplesSection() {
  return (
    <section className="bg-[#f4f6fb] py-32 text-[#05070d] sm:py-44">
      <LandingContainer>
        <Reveal className="flex items-end justify-between gap-6 border-b border-[#05070d]/15 pb-8">
          <h2 className="text-[clamp(2rem,4vw,3.4rem)] font-semibold tracking-[-0.04em]">Core Luma가 일하는 방식</h2>
          <span className="hidden font-mono text-xs text-[#05070d]/40 sm:block">How we work</span>
        </Reveal>

        <div className="grid md:grid-cols-3">
          {principles.map((item, index) => (
            <Reveal
              key={item.number}
              delay={index * 120}
              className="border-b border-[#05070d]/15 py-14 md:border-r md:py-12 md:border-b-0 md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-[#05070d]/40">{item.number}</span>
                <span className="text-[#3c6dff]">{item.keyword}</span>
              </div>
              <h3 className="mt-10 text-[clamp(1.7rem,2.4vw,2.2rem)] md:mt-16 leading-[1.3] font-semibold tracking-[-0.04em]">
                {item.title[0]}
                <br />
                {item.title[1]}
              </h3>
              <p className="mt-6 text-base leading-[1.85] text-[#05070d]/60">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </LandingContainer>
    </section>
  );
}

function ServiceSection() {
  return (
    <section id="service" className="py-32 sm:py-44">
      <LandingContainer>
        <Reveal className="font-mono text-xs text-white/40">Our Service</Reveal>
        <Reveal delay={100} className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-[clamp(2.6rem,5.4vw,5rem)] leading-[1.12] font-semibold tracking-[-0.045em]">
            제품의 중심부터
            <br />
            함께 설계합니다
          </h2>
          <p className="max-w-sm text-lg leading-relaxed text-white/55">아이디어 단계부터 출시 이후까지, 필요한 만큼 함께합니다.</p>
        </Reveal>

        <div className="mt-14 border-t border-white/10 md:mt-20">
          {services.map((service, index) => (
            <Reveal key={service.number} delay={index * 60}>
              <div className="grid grid-cols-[3rem_1fr] items-baseline gap-x-4 gap-y-3 border-b border-white/10 px-1 py-8 sm:px-6 md:grid-cols-[4rem_16rem_1fr] md:gap-8">
                <span className="font-mono text-sm opacity-50">{service.number}</span>
                <span className="font-mono text-sm text-[#8fd3ff]">
                  {service.keyword}
                </span>
                <div className="col-start-2 md:col-start-auto">
                  <h3 className="text-2xl font-semibold tracking-[-0.03em]">{service.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-white/55">{service.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </LandingContainer>
    </section>
  );
}

function WorkSection() {
  return (
    <section id="work" className="border-t border-white/10 py-32 sm:py-44">
      <LandingContainer>
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end lg:hidden">
          <div>
            <p className="font-mono text-xs text-white/40">Our Work</p>
            <h2 className="landing-serif mt-6 text-[clamp(3rem,7vw,6.5rem)] leading-none tracking-[-0.02em]">Luma Products</h2>
          </div>
          <div className="flex items-end justify-between gap-8 border-t border-white/10 pt-5 md:w-[24rem]">
            <p className="max-w-xs text-base leading-relaxed text-white/55">우리가 직접 기획하고, 만들고, 운영하는 서비스입니다.</p>
            <span className="shrink-0 font-mono text-xs text-white/35">04 Projects</span>
          </div>
        </Reveal>

        <ProjectShowcase projects={works} />
      </LandingContainer>
    </section>
  );
}

function TeamSection() {
  return (
    <section id="team" className="border-t border-white/10 py-32 sm:py-44">
      <LandingContainer>
        <Reveal className="font-mono text-xs text-white/40">Our Team</Reveal>
        <Reveal delay={100} className="mt-8 flex flex-col justify-between gap-6 md:mt-10 md:flex-row md:items-end">
          <h2 className="text-[clamp(2.3rem,5vw,4.6rem)] leading-[1.15] font-semibold tracking-[-0.045em]">
            두 사람이
            <br />
            <span className="text-white/35">처음부터 끝까지 만듭니다</span>
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-white/55 md:text-lg">
            기획과 디자인, 개발과 운영을 나누지 않고 한 테이블에서 이어갑니다.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 md:gap-5">
          {members.map((member, index) => (
            <Reveal key={member.role} delay={index * 100} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0e111a] p-7 md:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="landing-serif text-[2.4rem] leading-none">{member.role}</h3>
                  <span className="font-mono text-sm text-white/45 tabular-nums">{member.years}년차</span>
                </div>
                <p className="mt-3 text-sm text-white/55">{member.roleKo}</p>

                <p className="mt-10 text-xl leading-snug font-medium tracking-[-0.02em] text-white">{member.quote}</p>
                <p className="mt-3 text-base leading-relaxed text-white/60">{member.intro}</p>

                <div className="mt-10">
                  <p className="text-sm text-white/45">맡는 일</p>
                  <ul className="mt-3 border-t border-white/[0.08]">
                    {member.duties.map((duty) => (
                      <li key={duty} className="border-b border-white/[0.08] py-3 text-base text-white/85">
                        {duty}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-auto pt-8 font-mono text-sm text-white/50">{member.skills.join(" · ")}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200} className="mt-5">
          <div className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] px-7 py-6 md:flex-row md:items-center md:justify-between md:px-8">
            <p className="text-sm text-white/45">두 사람이 함께 만든 제품</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {works.map((work) => (
                <li key={work.number}>
                  <a
                    href={work.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    {work.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </LandingContainer>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10 py-36 sm:py-48">
      <LandingContainer className="relative z-10 text-center">
        <Reveal className="font-mono text-xs text-white/50">Contact</Reveal>
        <Reveal delay={100}>
          <h2 className="mt-8 text-[clamp(2.8rem,6.4vw,6rem)] leading-[1.1] font-semibold tracking-[-0.05em]">
            당신의 아이디어,
            <br />
            <span className="text-white/40">그 중심을 함께 밝혀요</span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-white/60">
            아직 정리되지 않은 아이디어여도 괜찮습니다. 무엇을 만들고 싶은지부터 함께 이야기해요.
          </p>
        </Reveal>
        <Reveal delay={300} className="mt-12">
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-base font-semibold md:px-9 md:py-5 text-[#05070d] transition hover:bg-[#bfe4ff]"
          >
            프로젝트 문의하기
            <ArrowIcon className="size-5 transition group-hover:translate-x-1" />
          </a>
        </Reveal>
      </LandingContainer>
    </section>
  );
}

function LandingFooter() {
  return (
    <footer className="border-t border-white/10 py-12">
      <LandingContainer className="flex flex-col items-start justify-between gap-6 text-sm text-white/45 md:flex-row md:items-center">
        <div className="flex items-center gap-2.5 text-white/80">
          <Wordmark className="h-5 w-auto text-white/80" />
        </div>
        <p>© {new Date().getFullYear()} Core Luma. All rights reserved.</p>
      </LandingContainer>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <main className="landing-page min-h-screen overflow-x-clip">
      <LogoIntro />
      <LandingHeader />
      <HeroSection />
      <StudioSection />
      <PrinciplesSection />
      <ServiceSection />
      <WorkSection />
      <TeamSection />
      <ContactSection />
      <LandingFooter />
    </main>
  );
}
