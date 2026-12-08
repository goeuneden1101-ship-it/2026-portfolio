import type { Lang } from "./types";

/** Percent of the frame, as placed in Figma. */
type Placement = { left: number; top: number; width: number; height: number };

export type Media = {
  src: string;
  background: string;
  fit: "cover" | "contain" | Placement;
  alt: Record<Lang, string>;
  /** Plays in place of the image, which becomes its poster */
  video?: string;
  /** Replaces the default proportions of the frame shape */
  aspectRatio?: string;
  /** Served exactly as exported, without Next.js resizing or recompressing it */
  original?: boolean;
  /** The screen before the redesign, shown by the "screens" block's toggle */
  before?: string;
  /** Spans the full browser width */
  fullBleed?: boolean;
};

const grey = "rgba(0, 0, 0, 0.2)";
const lightGrey = "rgba(0, 0, 0, 0.1)";
const square: Placement = { left: 7.06, top: 13.33, width: 85.87, height: 73.33 };
const wide: Placement = { left: 26.2, top: 7.66, width: 47.6, height: 84.69 };

/** Matches the screens' own background, as set in Figma */
const peach = "#f9eade";
const p03 = (name: string) => `/images/project-03/${name}.webp`;
/** An image shown whole at its own proportions */
const natural = (name: string, width: number, height: number, alt: Media["alt"], extra: Partial<Media> = {}): Media => ({
  src: p03(name), background: "transparent", fit: "cover", aspectRatio: `${width} / ${height}`, alt, original: true, ...extra,
});
/** Vertical blocks keep the 1000 × 480 frame in Figma and crop the image to it */
const inWideFrame: Partial<Media> = { aspectRatio: undefined };
const screen = (name: string, width: number, height: number, alt: Media["alt"], extra: Partial<Media> = {}) =>
  natural(name, width, height, alt, { before: p03(`${name}-before`), ...extra });

const define = <T extends Record<string, Media>>(media: T): Record<keyof T, Media> => media;

export const media = define({
  homeAdmin: {
    src: "/images/home/admin-dashboard.webp", background: "#d6a44a", fit: square, original: true,
    alt: { en: "Report detail screen of the admin dashboard", ko: "어드민 대시보드의 신고 상세 화면" },
  },
  homeBean: {
    src: "/images/home/bean-system.webp", background: "#575aff", original: true,
    fit: { left: 7.79, top: 19.13, width: 84.41, height: 61.74 },
    alt: { en: "Tutor dashboard with lessons and earnings", ko: "수업과 수익을 보여주는 튜터 대시보드" },
  },
  homeOnboarding: {
    src: "/images/home/ai-onboarding.jpg", background: "transparent", fit: "cover", original: true,
    alt: { en: "Mobile onboarding screens", ko: "모바일 온보딩 화면" },
  },
  homeWeb: {
    src: "/images/home/web-designs.webp", background: "transparent", original: true,
    fit: { left: -18.45, top: 0, width: 173.39, height: 100 },
    alt: { en: "Collage of website designs", ko: "웹사이트 디자인 모음" },
  },

  adminHero: {
    src: "/images/project-01/hero-poster.jpg", video: "/videos/project-01/hero.mp4",
    background: "rgba(0, 0, 0, 0.06)", aspectRatio: "1000 / 583",
    fit: { left: 16.64, top: 3.85, width: 66.72, height: 97.86 },
    alt: { en: "Screen recording of the report center", ko: "신고 센터 화면 녹화 영상" },
  },
  // Placements and backgrounds follow the "case study v2-storytelling" frame in Figma
  adminSummary: {
    src: "/images/project-01/summary-poster.webp", video: "/videos/project-01/summary.mp4",
    background: grey, fit: "cover",
    alt: { en: "Zooming into the user summary card above the report list", ko: "신고 목록 위 유저 요약 카드를 확대하는 화면" },
  },
  adminReporters: {
    src: "/images/project-01/reporters-poster.webp", video: "/videos/project-01/reporters.mp4",
    background: grey, fit: "cover",
    alt: { en: "Expanding the list of reporters", ko: "신고자 목록을 펼치는 화면" },
  },
  adminHistory: {
    src: "/images/project-01/history.webp", background: lightGrey, fit: square,
    alt: { en: "User history panel", ko: "유저 히스토리 패널" },
  },
  adminActions: {
    src: "/images/project-01/actions.webp", background: lightGrey, fit: square,
    alt: { en: "Action menu with duration options", ko: "조치 메뉴와 기간 선택" },
  },
  adminToast: {
    src: "/images/project-01/toast.webp", background: grey, fit: square,
    alt: { en: "Toast shown after a block", ko: "차단 후 뜨는 토스트" },
  },
  adminTemplates: {
    src: "/images/project-01/templates.webp", background: grey, fit: square,
    alt: { en: "Choosing a follow-up message template", ko: "후속 메시지 템플릿 선택" },
  },
  adminRestriction: {
    src: "/images/project-01/restriction.webp", background: grey, fit: "contain",
    alt: {
      en: "Voice restriction popup, blocked sign-up screen and appeal form",
      ko: "음성 제한 팝업, 가입 차단 화면, 이의 신청 폼",
    },
  },
  adminThread: {
    src: "/images/project-01/thread.webp", background: lightGrey,
    fit: { left: 11.05, top: 10.97, width: 77.91, height: 78.05 },
    alt: { en: "Appeal message thread", ko: "이의 신청 메시지 스레드" },
  },

  beanHero: {
    src: "/images/project-02/hero.png", background: grey,
    fit: { left: 11.3, top: 9.69, width: 77.4, height: 80.63 },
    alt: { en: "Bean payout screen", ko: "빈 정산 화면" },
  },
  // dashboard, balance and modal are still copies of the project 01 images in Figma
  beanDashboard: {
    src: "/images/project-02/dashboard.png", background: grey, fit: square,
    alt: { en: "Dashboard screen", ko: "대시보드 화면" },
  },
  beanBalance: {
    src: "/images/project-02/balance.png", background: grey, fit: square,
    alt: { en: "List screen", ko: "목록 화면" },
  },
  beanModal: {
    src: "/images/project-02/modal.png", background: grey, fit: wide,
    alt: { en: "Modal screen", ko: "모달 화면" },
  },

  // Project 03, from the original case study at dlrhdms08.dothome.co.kr/Hilokal.html
  onboardingHero: {
    // The image the Figma frame uses, also on the home card
    src: "/images/project-03/hero.jpg", background: "transparent", fit: "cover", fullBleed: true, original: true,
    alt: { en: "Redesigned onboarding screens of the HiLokal app", ko: "다시 디자인한 HiLokal 앱 온보딩 화면" },
  },
  onboardingWelcome: screen("onboarding", 738, 1614, { en: "Animated welcome screen", ko: "애니메이션이 있는 환영 화면" }, {
    src: p03("onboarding-poster"), video: "/videos/project-03/onboarding.mp4", background: peach,
  }),
  onboardingTutors: screen("personalization-1", 283, 612, { en: "Recommended verified tutors", ko: "추천 인증 튜터 목록" }),
  onboardingClubs: screen("personalization-2", 283, 615, { en: "Recommended language clubs", ko: "추천 언어 클럽 목록" }),
  ...Object.fromEntries(([
    [374, "Warm-up with the AI tutor", "AI 튜터와 워밍업"],
    [375, "Premium welcome offer", "프리미엄 웰컴 오퍼"],
    [375, "Speaking practice with the AI tutor", "AI 튜터와 말하기 연습"],
    [375, "Practice complete", "연습 완료"],
    [375, "Progress after the first practice", "첫 연습 후 진행 상황"],
  ] as const).map(([width, en, ko], i) => [
    `onboardingStt${i + 1}`, screen(`stt-${i + 1}`, width, 812, { en, ko }, i ? {} : { background: peach }),
  ])) as Record<
    "onboardingStt1" | "onboardingStt2" | "onboardingStt3" | "onboardingStt4" | "onboardingStt5", Media
  >,
  onboardingTooltips: screen("tooltips", 684, 1370, { en: "Tooltip on the level-up screen", ko: "레벨업 화면의 툴팁" }, {
    src: p03("tooltips-poster"), video: "/videos/project-03/tooltips.mp4",
  }),
  onboardingTooltips2: screen("tooltips-2", 684, 1481, { en: "Tooltip on the home screen", ko: "홈 화면의 툴팁" }),
  onboardingDark: screen("dark-mode", 1958, 1400, { en: "Screens in dark mode", ko: "다크 모드 화면" }),
  onboardingBenchmarking: natural("benchmarking", 1400, 1200, { en: "Onboarding screens of similar apps", ko: "비슷한 앱의 온보딩 화면" }),
  onboardingFlowDiagram: natural("user-flow-diagram", 1400, 1263, { en: "User flow diagram with real screens", ko: "실제 화면으로 만든 유저 플로우 다이어그램" }),
  onboardingInterview: natural("user-interview", 1400, 1083, { en: "Remote user interview", ko: "원격 사용자 인터뷰" }),
  onboardingTesting: natural("user-testing", 1189, 1018, { en: "Think-aloud user test", ko: "소리 내어 생각하기 사용자 테스트" }),
  onboardingPersona: natural("persona", 2000, 1100, { en: "Personas", ko: "페르소나" }, inWideFrame),
  onboardingJourney: natural("journey-map", 2000, 1100, { en: "User journey map", ko: "사용자 여정 지도" }, inWideFrame),
  onboardingUserFlow: natural("user-flow", 2000, 451, { en: "Restructured user flow", ko: "다시 구성한 유저 플로우" }, { ...inWideFrame, fit: "contain" }),
  onboardingSketches: natural("sketches", 2000, 1100, { en: "Sketches", ko: "스케치" }, inWideFrame),
  onboardingWireframes: natural("wireframes", 2000, 1100, { en: "Wireframes", ko: "와이어프레임" }, inWideFrame),
  onboardingFinal1: natural("final-1", 2000, 1500, { en: "Final onboarding screens", ko: "최종 온보딩 화면" }),
  onboardingFinal2: natural("final-2", 2000, 2399, { en: "Overview of the final screens", ko: "최종 화면 모음" }),
  ...Object.fromEntries(([
    [1, 800, 800, null], [3, 480, 482, true], [2, 480, 482, true], [4, 480, 484, true], [5, 480, 479, true],
    [6, 480, 481, true], [8, 800, 883, null], [9, 800, 687, null], [10, 800, 635, null],
  ] as const).map(([n, width, height, video]) => [
    `onboardingVisual${n}`,
    natural(video ? `visual-${n}-poster` : `visual-${n}`, width, height, { en: "Visual asset for the app", ko: "앱 비주얼 에셋" },
      video ? { video: `/videos/project-03/visual-${n}.mp4` } : {}),
  ])) as Record<`onboardingVisual${1 | 2 | 3 | 4 | 5 | 6 | 8 | 9 | 10}`, Media>,
  onboardingCollab1: natural("collaboration-1", 1400, 873, { en: "Video call with the team", ko: "팀과의 화상 회의" }),
  onboardingCollab2: natural("collaboration-2", 1400, 776, { en: "Interview call with notes", ko: "메모와 함께한 인터뷰 통화" }),
  onboardingCollab3: natural("collaboration-3", 1400, 770, { en: "UX research meetup", ko: "UX 리서치 밋업" }),

  webHero: {
    src: "/images/project-04/hero.png", background: "transparent", fit: "cover", fullBleed: true,
    alt: { en: "Collage of website designs", ko: "웹사이트 디자인 모음" },
  },
  webLaptop: {
    src: "/images/project-04/laptop.gif", background: "#144b2c", fit: "contain",
    alt: { en: "Website shown on a laptop", ko: "노트북에 표시된 웹사이트" },
  },
  webDevices: {
    src: "/images/project-04/devices.jpg", background: "#fafafa", fit: "contain",
    alt: { en: "Website shown on a laptop, tablet and phone", ko: "노트북, 태블릿, 휴대폰에 표시된 웹사이트" },
  },
});

export type MediaId = keyof typeof media;
