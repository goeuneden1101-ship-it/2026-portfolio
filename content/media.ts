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
  /** A faint outline, for images with a white edge */
  outlined?: boolean;
  /** Spans the full browser width */
  fullBleed?: boolean;
};

const grey = "rgba(0, 0, 0, 0.2)";
const lightGrey = "rgba(0, 0, 0, 0.1)";
const square: Placement = { left: 7.06, top: 13.33, width: 85.87, height: 73.33 };
const wide: Placement = { left: 26.2, top: 7.66, width: 47.6, height: 84.69 };

const p03 = (name: string) => `/images/project-03/${name}.webp`;
/** An image shown whole at its own proportions */
const natural = (name: string, width: number, height: number, alt: Media["alt"], extra: Partial<Media> = {}): Media => ({
  src: p03(name), background: "transparent", fit: "cover", aspectRatio: `${width} / ${height}`, alt, original: true, ...extra,
});
/** Vertical blocks keep the 1000 × 480 frame in Figma and crop the image to it */
const inWideFrame: Partial<Media> = { aspectRatio: undefined };
/** Horizontal blocks show the image in a 480 × 410 frame with a faint outline */
const inShortFrame = (fit: Media["fit"] = "cover"): Partial<Media> => ({ aspectRatio: "480 / 410", fit, outlined: true });
/** Phone screens fill a fixed 262.5 × 565.5 frame (see ScreenFrame) */
const screen = natural;

const define = <T extends Record<string, Media>>(media: T): Record<keyof T, Media> => media;

export const media = define({
  // Home gallery under the intro: one large video tile and four small tiles
  homeReportCenter: {
    src: "/images/home/report-center-poster.webp", video: "/videos/home/report-center.mp4",
    background: "transparent", fit: "cover", original: true,
    alt: { en: "Reviewing a report in the admin Report Center", ko: "어드민 신고 센터에서 신고를 검토하는 화면" },
  },
  homeGallery1: {
    src: "/images/home/gallery-1.webp", background: "transparent", fit: "cover", original: true,
    alt: { en: "Warm-up chat with the AI tutor and grammar feedback", ko: "AI 튜터와의 워밍업 대화와 문법 피드백" },
  },
  homeGallery2: {
    src: "/images/home/gallery-2.webp", background: "transparent", fit: "cover", original: true,
    alt: { en: "Tutor dashboard with lessons and earnings", ko: "수업과 수익을 보여주는 튜터 대시보드" },
  },
  homeGallery3: {
    src: "/images/home/gallery-3.webp", background: "transparent", fit: "cover", original: true,
    alt: { en: "Weekly booking calendar", ko: "주간 예약 캘린더" },
  },
  homeGallery4: {
    src: "/images/home/gallery-4.webp", background: "#fafafa", fit: "cover", original: true,
    alt: { en: "Restaurant website shown on a laptop, tablet and phone", ko: "노트북, 태블릿, 휴대폰에 띄운 레스토랑 웹사이트" },
  },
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
  onboardingWelcomeBefore: screen("onboarding-before", 738, 1614, { en: "Welcome screen before the redesign", ko: "개선 전 환영 화면" }),
  onboardingWelcome: screen("onboarding", 738, 1614, { en: "Animated welcome screen", ko: "애니메이션이 있는 환영 화면" }, {
    src: p03("onboarding-poster"), video: "/videos/project-03/onboarding.mp4",
  }),
  onboardingStt1: screen("stt-1-poster", 632, 1382, { en: "Warm-up with the AI tutor, Goguma", ko: "AI 튜터 고구마와의 워밍업" }, {
    video: "/videos/project-03/stt-1.mp4",
  }),
  onboardingStt2: screen("stt-2-poster", 632, 1382, { en: "Analysing the user's speaking", ko: "사용자의 말하기를 분석하는 화면" }, {
    video: "/videos/project-03/stt-2.mp4",
  }),
  onboardingTutors: screen("personalization-1", 283, 612, { en: "Recommended verified tutors", ko: "추천 인증 튜터 목록" }),
  onboardingClubs: screen("personalization-2", 283, 615, { en: "Recommended language clubs", ko: "추천 언어 클럽 목록" }),
  onboardingTooltips: screen("tooltips", 684, 1370, { en: "Tooltip on the level-up screen", ko: "레벨업 화면의 툴팁" }, {
    src: p03("tooltips-poster"), video: "/videos/project-03/tooltips.mp4",
  }),
  onboardingTooltips2: screen("tooltips-2", 684, 1481, { en: "Tooltip on the home screen", ko: "홈 화면의 툴팁" }),
  onboardingBenchmarking: natural("benchmarking", 1400, 1200, { en: "Onboarding screens of similar apps", ko: "비슷한 앱의 온보딩 화면" }, inShortFrame("contain")),
  onboardingFlowDiagram: natural("user-flow-diagram", 1400, 1263, { en: "User flow diagram with real screens", ko: "실제 화면으로 만든 유저 플로우 다이어그램" }, inShortFrame()),
  onboardingInterview: natural("user-interview", 1400, 1083, { en: "Remote user interview", ko: "원격 사용자 인터뷰" }, inShortFrame()),
  onboardingTesting: natural("user-testing", 1189, 1018, { en: "Think-aloud user test", ko: "소리 내어 생각하기 사용자 테스트" }, inShortFrame()),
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
