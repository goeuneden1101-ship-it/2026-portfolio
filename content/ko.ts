import type { Bubble, Definition, Dictionary } from "./types";

// Figma의 임시 문구는 그대로 두었습니다. 영어만 있던 문구는 번역 초안입니다.
const role = (value: string): Definition => ({ label: "역할", value });
/** Home card details, as in the ProjectCard component in Figma */
const cardMeta = (role: string, scope: string, type: string, industry: string): Definition[] => [
  { label: "역할", value: role }, { label: "범위", value: scope },
  { label: "유형", value: type }, { label: "분야", value: industry },
];
const bubble = (text: string): Bubble => ({ text, name: "사용자 A", detail: "26세, 학생" });
const sampleQuote = "직원으로서, 빈 주차 공간을 찾는 데 드는 시간과 돈을 아끼고 싶어요.";
const interviewIntro =
  "어드민/CS 팀원 [N]명에게 신고를 어떻게 처리하는지 인터뷰했습니다. 세 가지가 눈에 띄었습니다:";
/** Project 03 "screens" toggle, as on the original page */
const scope = { label: "범위", value: "전략,\nUI/UX 디자인,\n리서치" };

// Memoji avatars for the project 01 chat bubbles, cropped as in Figma
const avatar = (name: string) => `/images/project-01/avatars/${name}.webp`;
const avatars = {
  interview: [avatar("interview-1"), avatar("interview-2"), avatar("interview-3")],
  impact: [avatar("impact-1"), avatar("impact-2"), avatar("impact-3")],
};

const noShow = {
  type: "vertical" as const,
  subtitle: "예외 상황: 트레이너가 오지 않으면",
  body: [
    "트레이너가 제시간에 방을 열지 않으면, 미리 결제한 학생들에게 **자동으로 환불**",
    "학생 불참는 트레이너가 판단하고, 트레이너 불참는 시스템이 처리",
    "누가 잘못했느냐에 따라 결정자를 나눈 설계라 이 케이스에서 가장 강한 판단 포인트예요",
  ],
};
const refundPoints = [
  "유료 수업은 학생이 미리 결제하고 기다리는 구조",
  "학생별 결제 시간, 입장 시간, 결제 상태",
  "학생이 환불을 요청하고, 트레이너가 승인 또는 거절",
  "No-show(학생 불참) 표시로 판단 근거 제공, 최종 결정은 트레이너",
  "결과 상태: Approved, Request refund, Declined, Refunded",
  "학생에게 바로 DM 가능",
];

export const ko: Dictionary = {
  siteTitle: "Goeun — 프로덕트 디자이너",
  siteDescription: "AI 기반 앱과 그 뒤의 내부 도구를 만드는 프로덕트 디자이너",
  nav: { label: "주 메뉴", work: "작업", about: "소개", cv: "이력서", contact: "이메일", language: "언어" },
  home: {
    hero: { before: "", accent: "AI", after: " 기반 앱과 그 뒤의", line2: "내부 도구를 만드는 프로덕트 디자이너" },
    intro:
      "소비자 앱, 내부 도구, 웹을 넘나드는 프로덕트 디자이너입니다. AI 음성 언어 학습 앱과 그 어드민 시스템부터 런던 디자인 에이전시의 클라이언트 웹사이트까지 디자인했습니다.",
    password: { label: "비밀번호", placeholder: "비밀번호를 입력하세요..", submit: "열기", close: "닫기", wrong: "비밀번호가 맞지 않아요. 다시 입력해 주세요." },
    timeLabel: "서울과 런던 시간: 누르면 그 도시의 낮과 밤에 맞춰 라이트·다크 모드로 바뀝니다",
    cards: [
      {
        slug: "admin-dashboard", badge: "❤️ 자세히 보기", company: "Hilokal", title: "더 안전한 커뮤니티, 공정하게 돌아올 기회",
        summary:
          "어드민이 신고를 처리하는 방식을 다시 디자인했습니다. 근거를 한 화면에 모으고, 경고부터 IP 차단까지 단계별 조치와 인앱 이의 신청을 더해 판단은 빨라지고 잘못 차단된 사용자는 돌아올 길이 생겼습니다.",
        meta: cardMeta("리드 프로덕트 디자이너", "전략, UI/UX 디자인, 리서치", "내부 도구 · 웹", "에듀테크"),
        media: "homeAdmin",
      },
      {
        slug: "ai-onboarding", badge: "❤️ 자세히 보기", company: "Hilokal", title: "긴장한 초보자를 첫 AI 음성 방으로",
        summary:
          "AI 말하기 연습을 중심으로 온보딩을 다시 디자인하고, 사용자 데이터가 사라지던 가입 흐름을 고쳐 완료율을 45%에서 88%로 높였습니다.",
        meta: cardMeta("리드 프로덕트 디자이너", "리서치, UI/UX 디자인", "모바일 앱", "에듀테크, B2C"),
        media: "homeOnboarding",
      },
      {
        slug: null, locked: "bean-system", badge: "🔒 비밀번호 필요", company: "Hilokal", title: "수업부터 정산까지, 한곳에서",
        summary:
          "수업, 수익, 잔액, 출금을 연결하는 튜터 대시보드를 디자인했습니다. 튜터는 얼마를 벌었고 어떻게 받는지 정확히 알 수 있게 되었습니다.",
        meta: cardMeta("리드 프로덕트 디자이너", "리서치, 전략, UI/UX 디자인", "튜터 대시보드 · 웹", "에듀테크"),
        media: "homeBean",
      },
      {
        slug: null, badge: "⏳ 준비 중", company: "LMC", title: "런던 클라이언트를 위한 웹 디자인",
        summary:
          "자산 관리, 이커머스, 게임 등 다양한 분야의 클라이언트를 위해 15개 이상의 마케팅 웹사이트를 디자인했습니다. 비주얼 방향부터 반응형 레이아웃까지 맡았습니다.",
        meta: cardMeta("웹 디자이너", "비주얼 디자인, 웹 디자인", "클라이언트 웹사이트 · 에이전시", "자산 관리, 게임, 리테일 등"),
        media: "homeWeb",
      },
    ],
  },
  projects: {
    "admin-dashboard": {
      // Copy follows the "case study v2-storytelling" frame in Figma
      title: "더 안전한 커뮤니티,\n그리고 공정하게 돌아올 길",
      summary:
        "하이로컬에서는 매일 처음 만나는 사람들이 목소리로 대화를 나눕니다. 이 프로젝트는 그 대화를 지키는 사람들, 어드민을 위한 도구를 만드는 일이었습니다. 신고 한 건을 판단하고, 알리고, 혹시 틀렸다면 바로잡기까지. 저는 그 전 과정을 하나의 흐름으로 다시 설계했습니다.",
      meta: [
        role("Lead Product Designer"),
        { label: "팀", value: "1 PO\n2 Back-end dev\n2 Front-end dev" },
        { label: "범위", value: "Strategy,\nUI/UX Design,\nResearch" },
        { label: "기간", value: "2개월" },
      ],
      hero: "adminHero",
      sections: [
        {
          layout: "overview",
          blocks: [
            {
              type: "row", title: "Context",
              body:
                "언어를 배우는 사람에게 가장 큰 용기가 필요한 순간은, 처음 보는 사람에게 말을 건네는 순간입니다. 하이로컬은 그 순간을 위해 만들어진 음성 언어교환 플랫폼이고, 그래서 이곳에서 가장 중요한 것은 **신뢰**였습니다.\n\n커뮤니티가 커지면서 그 신뢰를 흔드는 일도 함께 늘었습니다. **가계정, 욕설, 수위 높은 대화,** 그리고 **유저를 플랫폼 밖으로 데려가려는 시도**까지. 유저들은 신고 버튼을 눌렀고, 그 신고는 어드민의 퇴근길의 발목을 잡았습니다.",
            },
            {
              type: "row", title: "Challenge",
              body:
                "신고 한 건은 단순한 알림이 아니었습니다. 누군가의 계정을 막을지 말지를 정하는 결정이었고, 잘못 내리면 아무 잘못 없는 유저를 내보내게 됩니다. 그런데 어드민은 이 결정을 흩어진 정보 속에서, 오랜 시간을 들여 내리고 있었습니다.",
            },
            {
              type: "feedback", title: "어드민들과 인터뷰를 통해,\n이 문제를 세 가지 질문으로 정리했습니다.",
              body:
                "목표는 분명했습니다. 어드민이 공정하게 판단하고 빠르게 처리하되, 잘못 막힌 유저에게는 돌아올 길을 남겨 두는 것. 이 세 가지가 **판단, 실행, 회복**이라는 이야기의 뼈대가 되었습니다.",
              bubbles: [
                {
                  text: "경고로 충분한지, 차단해야 하는지, 넘어가도 되는지 판단하려면 어떤 증거가 필요할까?",
                  name: "Admin", detail: "Led to decision 1 (판단)", avatar: avatars.interview[0],
                },
                {
                  text: "판단 후, 후속처리를 어떻게 효율적으로 할 수 있을까?",
                  name: "Admin", detail: "Led to decision 2 (실행)", avatar: avatars.interview[1],
                },
                {
                  text: "잘못 막힌 유저는 어떻게 돌아올 수 있을까?",
                  name: "Admin", detail: "Led to decision 3 (회복)", avatar: avatars.interview[2],
                },
              ],
            },
          ],
        },
        {
          layout: "plain",
          blocks: [
            {
              type: "chapter", number: "1", title: "판단 — 근거를 한 화면에",
              body: "가장 먼저 손본 것은 어드민이 처음 마주하는 화면이었습니다. 핵심은 이 유저를 얼마나 믿을 수 있는지 판단할 근거를 한눈에 보여주는 것이었습니다.",
            },
          ],
        },
        {
          layout: "section",
          blocks: [
            {
              type: "horizontal", title: "1-1. 신고 목록과 유저 요약 카드", media: "adminSummary",
              body:
                "신고 목록 위에 선택한 유저의 요약 카드를 두었습니다. 기본 정보 아래에 활동 지표를 놓고, 차단·신고·강퇴 횟수는 빨간색으로 강조했습니다. 다른 화면을 열지 않아도 위험 신호가 먼저 눈에 들어오도록요.\n\n> ***GPT Demo — 스테이징 실험**\n표의 TS는 신뢰 점수(Trust Score)입니다. 신고·차단·강퇴 횟수, IP 의심 여부, 유해 메시지, 음성 대화를 텍스트로 옮긴 기록 같은 신호를 모은 값이죠. GPT Demo는 이 점수와 대화 기록을 바탕으로 경고, 제한, 차단 중 어떤 조치가 맞을지 추천해 주는 기능이었고, 스테이징에서만 테스트한 뒤 출시하지는 않았습니다. AI는 근거를 정리할 뿐, 최종 결정은 언제나 어드민이 내립니다.",
            },
            {
              type: "horizontal", title: "1-2. 신고자 목록을 펼친 화면", media: "adminReporters",
              body:
                "신고는 한 사람만 하는 게 아니었습니다. 그래서 신고한 사람들도 함께 보여주기로 했습니다. Reporters를 펼치면 신고자마다 **신뢰 점수, 신고 유형, 이유, 증거**가 나타납니다. 신뢰도가 낮은 사람의 신고나 보복성 신고를 그대로 믿지 않도록, 신고마다 무게를 달리 볼 수 있게 한 것입니다. 신고를 하나씩 처리하면 버튼의 문구와 색이 바뀌어, 어디까지 처리했는지도 한눈에 보입니다.",
            },
            {
              type: "horizontal", title: "1-3. 유저 히스토리 패널", media: "adminHistory",
              body:
                "더 깊이 들여다봐야 할 때는 History를 엽니다. 신고 당시의 음성 녹음으로 앞뒤 맥락을 듣고, AI가 유해도를 점검한 대화 기록과 과거 신고 이력, 같은 IP를 쓰는 계정까지 한 패널에서 확인합니다.\n\n어드민은 한 명이 아니었기 때문에, 누가 언제 어떤 조치를 했는지도 'Blocked by 어드민 이름'처럼 빠짐없이 남게 했습니다. 판단이 틀렸을 때 되짚어볼 수 있고, 다른 어드민이 이어받아도 같은 건을 두 번 처리하지 않도록요",
            },
            {
              type: "horizontal", title: "1-4. 조치 메뉴와 기간 선택", media: "adminActions",
              body:
                "판단이 끝나면 조치는 상황에 맞게 고를 수 있습니다. **경고 메시지부터 메시지·음성 같은 기능 제한, ID 차단, IP 차단까지**, 기간도 하루부터 영구까지 나눕니다.\n\n차단 버튼 하나 대신 단계를 둔 이유는 간단했습니다. 잘못의 크기에 맞는 조치를 고를 수 있어야, 판단이 틀렸을 때의 피해도 작아지니까요. 그리고 이 조치들을 각각의 버튼으로 흩어 두지 않고, 하나의 조치 메뉴에 모았습니다. 어떤 조치든 같은 자리에서 고를 수 있고, 새로운 조치가 생겨도 메뉴에 항목 하나만 더하면 되도록요.",
            },
          ],
        },
        {
          layout: "plain",
          blocks: [
            {
              type: "chapter", number: "2", title: "실행 — 차단에서 알림까지, 한 흐름으로",
              body: "조치를 내린 뒤에도 일은 끝나지 않았습니다. 신고한 사람들에게 결과를 알려야 했고, 이 일이 처리를 더디게 만들고 있었습니다.",
            },
          ],
        },
        {
          layout: "section",
          blocks: [
            {
              type: "horizontal", title: "2-1. 차단 후 토스트", media: "adminToast",
              body:
                "그래서 차단부터 알림까지를 하나의 흐름으로 이었습니다. 차단하면 목록의 상태가 ID Blocked로 바뀌고 토스트가 뜹니다. 차단 후 Undo로 바로 되돌릴 수도, Message to Reporters를 눌러 곧바로 알림 단계로 넘어갈 수 있습니다.",
            },
            {
              type: "horizontal", title: "2-2. 후속 메시지 템플릿 선택", media: "adminTemplates",
              body:
                "알림 창에서는 여러 신고자를 한 번에 고르고, 내린 조치에 맞는 템플릿(Warn, Temporarily Kick, Permanently)을 선택하면 메시지가 자동으로 채워집니다. 필요하면 직접 쓸 수도 있습니다.",
            },
          ],
        },
        {
          layout: "plain",
          blocks: [
            {
              type: "chapter", number: "3", title: "회복 — 잘못된 판단에도 돌아올 길",
              body: "아무리 신중해도 판단은 틀릴 수 있습니다. 그래서 제한을 받은 유저에게도 돌아올 길이 필요했습니다.",
            },
          ],
        },
        {
          layout: "section",
          blocks: [
            {
              type: "horizontal", title: "3-1. 제한 안내와 이의 신청", media: "adminRestriction",
              body:
                "제한을 받은 유저는 먼저 **무엇이, 왜, 언제까지 막혔는지** 알 수 있습니다. 음성이 제한되면 기간과 이유가 담긴 팝업이 뜨고, 가입이 막히면 다시 가입할 수 있는 시점을 알려 줍니다. 그리고 두 화면 모두 운영팀에 연락할 길을 열어 두었습니다. 또한 운영팀에 연락할 때, 필요하면 스크린샷 같은 증거를 함께 보낼 수 있습니다.",
            },
            {
              type: "horizontal", title: "3-2. 이의 신청 메시지 스레드", media: "adminThread",
              body:
                "유저와 나눈 대화와 첨부한 증거가 한 스레드로 이어집니다. 답장마다 Moderator1처럼 보낸 어드민의 이름이 남고, 누가 읽었는지도 Read_by로 기록됩니다. 여러 어드민이 같은 신청을 나눠 보더라도, 누가 어디까지 확인하고 답했는지 한눈에 알 수 있게 했습니다",
            },
          ],
        },
        {
          layout: "overview",
          blocks: [
            {
              type: "feedback", title: "Impact",
              body:
                "어드민들은 신고 한 건을 처리하는 시간이 훨씬 줄었다고 했고, 유저들은 신고한 뒤 반응이 빨라져서 좋다고 했습니다. 증거와 이력, 조치가 한곳에 모이자 **판단부터 알림**까지가 비로소 하나의 흐름이 된 것입니다.",
              bubbles: [
                { text: "리포트를 처리하는 속도가 훨씬 빨라졌어요!", name: "David (Admin)", avatar: avatars.impact[0] },
                { text: "필요한 자료들을 한 번에 볼 수 있어서 판단하기 쉬워졌어요.", name: "Lorna (Admin)", avatar: avatars.impact[1] },
                {
                  text: "신고 후 어떻게 처리되었는지 빠른 알림 받을 수 있어서 좋아요! 운영팀과 소통이 잘 되어 신뢰도가 더 높아졌어요.",
                  name: "Mila (User)", avatar: avatars.impact[2],
                },
              ],
            },
            {
              type: "row", title: "Reflection",
              body:
                "돌아보면 아쉬움도 남습니다. 조치를 고르는 입구는 하나의 메뉴로 묶었지만, 고른 다음의 흐름은 그러지 못했습니다. 사유를 적고, 기간을 정하고, 기록을 남기는 과정이 조치마다 따로 만들어져, 같은 시스템 안에서도 기간 옵션이 화면마다 달랐습니다. 승인 기능도 '요청을 받고, 검토하고, 이유와 함께 결정하고, 기록을 남기는' 같은 구조였지만, 또 다른 패턴으로 만들어졌고요.\n\n다시 설계한다면 입구뿐 아니라 그 뒤의 흐름까지, **상태와 사유, 처리 이력을 하나의 공통 패턴으로 묶고 싶습니다.** 새로운 조치나 요청이 생겨도 화면을 새로 만들 필요 없이 같은 틀 위에 얹을 수 있고, 어드민은 한 가지 방식만 익히면 되는, 기능이 아닌 플랫폼으로요.\n\n마지막으로 남은 질문은 GPT Demo입니다. AI가 신고 내용과 이력을 정리해 경고, 제한, 차단 중 하나를 추천하고 최종 결정은 어드민이 내리는 구조로 스테이징 테스트까지 진행했지만, 출시되지 않아 실제 효과는 확인하지 못했습니다. 이어서 진행했다면 두 가지를 먼저 보고 싶었습니다. 어드민이 AI의 추천을 얼마나 그대로 받아들였는지, 그리고 판단까지 걸리는 시간이 실제로 줄었는지. **AI는 근거를 정리하고 결정은 사람이 내린다는 원칙이 실제 운영에서도 지켜지는지 확인하는 것**, 그것이 이 프로젝트의 다음 장이었을 것입니다.",
            },
          ],
        },
      ],
    },

    "bean-system": {
      title: "수업부터 정산까지, 한곳에서",
      summary: "트레이너가 수익을 이해하고 출금하며, 어드민이 지급을 승인하는 수익화 흐름을 처음부터 설계",
      meta: [
        role("리드 프로덕트 디자이너"),
        { label: "팀", value: "PO 1, 개발자 2, 트레이너 1" },
        scope,
        { label: "기간", value: "2~3개월" },
      ],
      hero: "beanHero",
      sections: [
        {
          layout: "overview",
          blocks: [
            {
              type: "row", title: "배경",
              body: [
                "유료 수업과 선물 기능이 생기면서, 학생이 트레이너에게 빈(Bean)으로 돈을 낼 수 있게 됨",
                "빈은 트레이너가 실제 돈으로 바꿀 수 있어야 의미가 있었음",
                "수익을 확인하고 출금할 방법이 없으면, 트레이너가 유료 수업을 열 이유가 없었음",
                "0→1: 원래 없던 기능",
              ],
            },
            {
              type: "row", title: "과제",
              body: [
                "돈이 오가는 흐름을 처음부터 만들어야 했음: 벌기 → 확인 → 출금 → 승인 → 지급 ✅",
                "트레이너는 여러 나라에 있었음 (한국 계좌, 해외 계좌, PayPal) ✅",
                "세금 신고를 위해 민감한 정보를 받아야 했음 ✅",
                "환불처럼 돈이 되돌아가는 경우도 처리해야 했음 ✅",
                "트레이너가 자기 잔액을 확인하기 어려웠음 ✅",
              ],
            },
            {
              type: "row", title: "목표",
              body: "트레이너가 무엇으로, 얼마를 벌었는지 이해하고, 쉽게 출금하고, 어드민은 안전하게 지급할 수 있게",
            },
          ],
        },
        {
          layout: "plain",
          blocks: [
            {
              type: "feedback", title: "인터뷰", body: interviewIntro,
              bubbles: [
                bubble("출금이 어디까지 진행됐는지 모르겠다"),
                bubble("학생이 환불할 수 있는 방법이 필요하다"),
                bubble("내 수업이 어떻게 운영되고 있는지 알고 싶다"),
              ],
            },
          ],
        },
        {
          layout: "section",
          blocks: [
            { type: "heading", title: "결정 1 — 수익을 한눈에 이해하기 (트레이너 대시보드)" },
            {
              type: "horizontal", title: "1-1. 메인 대시보드", media: "beanDashboard",
              body: [
                "월별 보기",
                "수업별 수익과 상태 (Pending, Approved)",
                "Beans Earned(번 빈), Bean Balance(잔액)",
                "후원자 순위와 선물 내역 (인터뷰 요청)",
                "수업 통계: 구독자, 스피커, 참여자, 시간, 말한 시간, 들은 시간 (인터뷰에서 발견한 니즈)",
              ],
            },
            {
              type: "horizontal", title: "1-2. 반복 개선: Beans Owed → Bean Balance", media: "beanBalance",
              body: [
                "\"Reporters (3/5)\"를 펼치면 신고자별 신뢰 점수, 카테고리, 이유, 증거 표시",
                "신고마다 **확인 또는 무시** 가능",
                "이유 [ ]: 예) 신뢰도가 낮거나 보복성인 신고를 걸러내기 위해",
              ],
            },
          ],
        },
        {
          layout: "section",
          blocks: [
            { type: "heading", title: "결정 2 — 어느 나라에서든 출금할 수 있게" },
            {
              type: "horizontal", title: "1-1. 출금 신청 모달", media: "beanDashboard",
              body: [
                "출금할 빈 입력, 잔액 표시, 달러로 자동 환산",
                "PayPal, 한국 계좌, 해외 계좌 중 선택",
                "세금 신고용 정보는 이유를 안내하고, 뒷자리는 가림",
                "입력이 끝나야 버튼이 활성화됨",
              ],
            },
            {
              type: "horizontal", title: "1-2. 신청 완료, 출금 내역", media: "beanBalance",
              body: [
                "\"약 30일 걸린다\"는 기대치 안내",
                "30일인 이유: 내부 정산 주기",
                "출금 내역과 상태: Pending, Approved, Declined (인터뷰 요청: 진행 상황 보여주기)",
                "입금일 툴팁: 지급 방법에 따라 며칠 더 걸릴 수 있다는 안내",
              ],
            },
          ],
        },
        {
          layout: "section",
          blocks: [
            {
              type: "vertical", title: "결정 3 — 환불도 공정하게", subtitle: "학생 상세, 환불 요청",
              media: "beanModal", body: refundPoints,
            },
            { ...noShow, media: "beanModal" },
          ],
        },
        {
          layout: "section",
          blocks: [
            {
              type: "vertical", title: "결정 4 — 어드민이 안전하게 지급 승인",
              subtitle: "어드민 출금 목록, 계좌 상세 모달", media: "beanModal",
              body: [
                "신청일, 이름, 가르치는 언어, 요청 금액 (달러와 빈)",
                "계좌 상세를 모달로 확인하고 승인 또는 거절",
                "이전·다음 버튼으로 모달을 닫지 않고 연속 검토",
                "일괄 선택 체크박스",
                "거절 시 트레이너에게는 Declined 상태만 표시, 이유 안내는 초기 단계라 구현하지 않음 (회고에서 다루기)",
              ],
            },
          ],
        },
        {
          layout: "overview",
          blocks: [
            {
              type: "feedback", title: "동료 피드백", body: interviewIntro,
              bubbles: [bubble(sampleQuote), bubble(sampleQuote)],
            },
            {
              type: "row", title: "결과",
              body: [
                "트레이너가 처음으로 앱 안에서 수익을 확인하고 직접 출금을 신청할 수 있게 됐다",
                "학생과 트레이너가 유료 수업으로 돈을 주고받는 흐름이 큰 문제 없이 출시됐다",
                "어드민이 지급 요청을 한곳에서 검토하게 됐다",
                "트레이너가 잔액 화면에서 출금 내역을 직접 확인하게 됐다 (숫자 지표는 없어서 정성적인 결과로 정리)",
              ],
            },
            {
              type: "row", title: "회고",
              body: [
                "거절 사유를 보여주지 못한 점 — 트레이너는 왜 거절됐는지, 무엇을 고쳐야 하는지 알 수 없었음. 다시 설계한다면 01 케이스처럼 자주 쓰는 사유 버튼과 재신청 안내를 넣겠음",
                "01 케이스와 연결: 출금 승인도 \"요청 → 검토 → 사유가 있는 결정 → 기록\"이라는 같은 구조였음",
              ],
            },
          ],
        },
      ],
    },

    "ai-onboarding": {
      // 원본 케이스 스터디(dlrhdms08.dothome.co.kr/Hilokal.html)의 영어 문구를 번역한 초안입니다
      title: "신규 사용자 이탈을 줄인 온보딩 UX 리디자인",
      meta: [
        role("프로덕트 디자인 리드, UX/UI 디자인"),
        { label: "팀", value: "David (PO)\nJonathan, Hyojin, Roy (백엔드 개발)\nGunwoo, Michel (프론트엔드 개발)" },
        { label: "기간", value: "2개월" },
        { label: "분야", value: "에듀테크\nB2C" },
      ],
      hero: "onboardingHero",
      sections: [
        {
          layout: "overview",
          blocks: [
            {
              type: "row", title: "프로젝트 소개",
              body: "HiLokal은 언어 교환 파트너를 찾는 학습자들이 음성 방에서 말하기를 연습하는 플랫폼입니다.",
            },
            {
              type: "row", title: "문제",
              body: "신규 사용자의 45% 이상이 온보딩을 마치지 못하고 플랫폼을 떠났습니다. 온보딩 여정이 길고 비효율적이어서 사용자는 답답함을 느꼈습니다.",
            },
            {
              type: "row", title: "목표",
              body: "신규 사용자가 앱의 가치에 닿을 수 있도록 참여를 이끌어 내기\n- 온보딩 퍼널 마지막 단계의 전환율 높이기\n- 온보딩 중 사용자 참여율 높이기",
            },
            {
              type: "row", title: "임팩트",
              body: "신규 사용자의 최대 88%가 온보딩을 마치게 되었습니다\n- 최종 가입률 28% 증가\n- 아하 모먼트에 닿은 신규 사용자 12% 증가",
            },
          ],
        },
        {
          layout: "stack",
          blocks: [
            { type: "stage", number: "1", title: "해결책" },
            {
              type: "solution", title: "1-1. 친근한 온보딩",
              body: "신규 사용자가 앱을 처음 탐색할 때 자신감을 느끼도록, 쉽고 몰입감 있는 온보딩을 디자인했습니다. 애니메이션이 있는 UI 화면으로 앱 사용법을 분명하게 안내합니다.",
              frames: [{ media: ["onboardingWelcomeBefore", "onboardingWelcome"], labels: ["개선 전", "개선 후"], background: "#f9eade" }],
            },
            {
              type: "solution", title: "1-2. AI 도입 (STT)",
              body: "접근성과 소통의 편의를 높이기 위해 음성 인식(STT) 기능을 넣었습니다. 사용자는 말한 내용을 손쉽게 텍스트로 바꿔 대화에 쓰거나 메모로 저장할 수 있습니다. 청각 장애나 언어 장벽이 있는 사용자를 포함해 모든 사용자의 소통이 더 효율적이 됩니다.",
              frames: [{ media: ["onboardingStt1"] }, { media: ["onboardingStt2"] }],
            },
            {
              type: "solution", title: "1-3. 개인화",
              body: "사용자의 선호와 행동을 바탕으로 개인화 요소를 넣었습니다. 사용자 인터뷰와 피드백에서 얻은 인사이트로 사용자 유형별 페르소나를 만들었고, 이 페르소나를 기준으로 각 사용자의 니즈와 불편에 맞춘 경험을 디자인했습니다.",
              frames: [{ media: ["onboardingTutors", "onboardingClubs"] }],
            },
            {
              type: "solution", title: "1-4. 툴팁",
              body: "앱 곳곳에 툴팁을 두어 필요한 순간에 바로 도움을 줍니다. 흐름을 끊지 않고 기능과 요소를 설명해, 신규 사용자와 기존 사용자 모두 더 직관적으로 앱을 쓸 수 있습니다.",
              frames: [{ media: ["onboardingTooltips", "onboardingTooltips2"], background: "#f9eade" }],
            },
          ],
        },
        {
          layout: "stack",
          blocks: [
            { type: "stage", number: "2", title: "UX 리서치" },
            {
              type: "horizontal", title: "벤치마킹", media: "onboardingBenchmarking",
              body: "온보딩 UX를 비교하고 인사이트를 얻기 위해, 좋은 사례가 되는 비슷한 앱들을 모았습니다.\n\n인사이트 키워드\n- 사용자 가치 페이지\n- 진행 표시 바",
            },
            {
              type: "horizontal", title: "유저 플로우 다이어그램", media: "onboardingFlowDiagram",
              body: "경쟁 앱과 우리 앱의 동작과 페이지 수를 비교하기 위해, 실제 화면으로 유저 플로우 다이어그램을 만들었습니다. 덕분에 우리 온보딩의 어느 부분에 불필요한 동작과 페이지가 있는지 분명하게 비교할 수 있었습니다.\n\n인사이트 키워드\n- 우리 앱의 불필요한 화면\n- 다른 앱의 쉽고 간단한 가입 과정",
            },
            {
              type: "vertical", title: "사용자 여정 지도", media: "onboardingJourney",
              body: "이해관계자들이 사용자가 어려움과 답답함을 느끼는 순간을 정확히 이해하도록, 화면마다 사용자가 겪는 감정과 불편을 담은 여정 지도를 만들었습니다.",
            },
            {
              type: "horizontal", title: "사용자 인터뷰", media: "onboardingInterview",
              body: "아이디에이션 전에 10명 이상을 인터뷰해 배경, 궁극적인 니즈, 생활 속 불편을 들었습니다. 또 함께 앱을 살펴보며 첫인상을 확인했습니다.\n\n인사이트 키워드\n- 새로운 기술에 적응하는 어려움\n- 낯선 사람과 대화하는 것에 대한 걱정",
            },
            {
              type: "horizontal", title: "사용자 테스트 (소리 내어 생각하기)", media: "onboardingTesting",
              body: "소리 내어 생각하기(think-aloud) 방식으로 6회 이상 사용자 테스트를 진행해, 즉각적인 니즈와 불편이 드러나는 생각을 그대로 들었습니다. 최종 디자인도 개발 전에 테스트해 한 번 더 개선할 수 있었습니다.\n\n인사이트 키워드\n- 특정 페이지에서의 데이터 유실\n- 언어와 레벨 목록의 검색성\n- 가입 CTA의 UX 라이팅",
            },
            {
              type: "cards", title: "인사이트 요약",
              items: [
                { mark: "💌", title: "사용자 가치 전달", body: "앱의 핵심 기능과 사용자가 얻는 혜택을 보여 주는 가치 섹션 강조" },
                { mark: "🎨", title: "친근한 일러스트", body: "인터랙티브하고 직관적인 일러스트로 참여 높이기" },
                { mark: "⚙️", title: "최적화된 유저 플로우", body: "불필요한 화면을 없애 신규 사용자가 더 빨리 목표에 닿고 시간을 아끼도록" },
                { mark: "🔎", title: "검색이 안 됨", body: "사용자는 목록에 키워드를 입력해 모국어와 배우려는 언어를 찾는 데 어려움을 겪었습니다" },
                { mark: "✍🏻", title: "환영받지 못하는 UX 라이팅", body: "내향적이거나 초보인 사용자는 음성 방에 들어갈 때 'Join' 버튼 문구를 보고 망설였습니다." },
                { mark: "💦", title: "OAuth로 인한 데이터 유실", body: "로그인 페이지에서 OAuth로 가입한 사용자는 온보딩 전체를 건너뛰고 입력한 데이터를 잃었습니다." },
              ],
            },
          ],
        },
        {
          layout: "stack",
          blocks: [
            { type: "stage", number: "3", title: "정의" },
            {
              type: "vertical", title: "페르소나", media: "onboardingPersona",
              body: "인터뷰 인사이트를 바탕으로 타깃 사용자를 이해하기 위해, 배경과 니즈, 불편을 담은 페르소나 4개를 만들어 제품팀과 공유했습니다. 각자의 니즈와 어려움이 분명하도록 말하는 사람, 듣는 사람, 선생님, 학생의 4가지 역할로 나눴습니다.",
            },
            {
              type: "cards", title: "문제 정의", variant: "step",
              items: [
                { mark: "1", title: "불분명한 가치와 UX 라이팅", body: "헷갈리는 CTA 문구, 맞지 않는 내비게이션, 효과 없는 UI가 신규 사용자의 혼란을 키웠습니다" },
                { mark: "2", title: "낮은 사용성과 검색성", body: "양식을 채우는 데 필요한 정보를 찾느라 시간이 오래 걸려 답답함이 커졌습니다" },
                { mark: "3", title: "개인화되지 않은 콘텐츠", body: "관련 없고 개인화되지 않은 콘텐츠 때문에 신규 사용자는 앱이 자신에게 맞지 않는다고 느꼈습니다" },
              ],
            },
          ],
        },
        {
          layout: "stack",
          blocks: [
            { type: "stage", number: "4", title: "아이디에이션" },
            {
              type: "vertical", title: "유저 플로우", media: "onboardingUserFlow",
              body: "페이지 순서를 바꾸고, 새 페이지를 더하고, 내비게이션을 위한 새 흐름을 만들어 유저 플로우를 다시 구성했습니다. 신규 사용자가 빠르게 온보딩을 마칠 수 있도록 화면과 전체 경험을 다듬었습니다.",
            },
            {
              type: "vertical", title: "스케치", media: "onboardingSketches",
              body: "디자인을 결정하기 전에 스케치로 여러 아이디어를 탐색하고 다듬으며, 시나리오마다 모든 측면을 충분히 고려했습니다.",
            },
            {
              type: "vertical", title: "와이어프레임", media: "onboardingWireframes",
              body: "유저 플로우와 화면을 확정한 뒤, 각 화면의 구조와 기능을 정의하는 와이어프레임을 만들었습니다.",
            },
          ],
        },
        {
          layout: "plain",
          blocks: [
            // Figma: the band fades in from the page background over its top 12.5%
            {
              type: "gallery", media: ["onboardingFinal2", "onboardingFinal1"], fullBleed: true,
              background: "linear-gradient(to bottom, var(--color-bg), #fceee5 12.5%)",
            },
          ],
        },
        {
          layout: "stack",
          blocks: [
            {
              type: "gallery", title: "비주얼 에셋", columns: 3,
              body: "인앱 광고, 배너, 마케팅, SNS 콘텐츠에 쓰인 비주얼 에셋을 만들었습니다. 일러스트, 아이콘, 픽토그램, 영상 작업을 포함합니다.",
              media: [
                "onboardingVisual1", "onboardingVisual3", "onboardingVisual2", "onboardingVisual4", "onboardingVisual5",
                "onboardingVisual6", "onboardingVisual8", "onboardingVisual9", "onboardingVisual10",
              ],
            },
            {
              type: "gallery", title: "팀, 외부 파트너와의 협업",
              body: "애자일 환경에서는 분명한 소통과 피드백이 중요합니다. UX/UI 과정 내내 개발자, 디자이너와 꾸준히 협업하며 업데이트와 진행 상황을 맞췄습니다. 새로운 시각과 인사이트를 얻기 위해 UX 리서치 밋업에도 참여해, 회사 안에서는 얻기 어려운 지식을 쌓았습니다.",
              media: ["onboardingCollab1", "onboardingCollab3"],
            },
          ],
        },
        {
          layout: "stack",
          blocks: [
            { type: "stage", number: "5", title: "임팩트" },
            {
              type: "cards", variant: "figure",
              items: [
                { mark: "+28%", title: "최종 가입률 증가", body: "온보딩 전환 퍼널의 각 단계가 10% 이상 올랐고, 마지막 단계의 전환율은 87% 올랐습니다" },
                { mark: "88%", title: "전체 전환율", body: "앱을 내려받은 신규 사용자의 최대 88%가 온보딩을 마쳤습니다" },
                { mark: "+12%", title: "사용자 참여 (아하 모먼트)", body: "앱의 가치를 깨닫는 아하 모먼트에 닿은 신규 사용자 비율이 20%에서 32%로 늘었습니다" },
              ],
            },
          ],
        },
      ],
    },

    "web-designs": {
      // Figma 초안이 아직 02의 제목, 요약, 본문을 그대로 쓰고 있습니다
      title: "수업부터 정산까지, 한곳에서",
      summary: "트레이너가 수익을 이해하고 출금하며, 어드민이 지급을 승인하는 수익화 흐름을 처음부터 설계",
      meta: [
        role("리드 프로덕트 디자이너"),
        { label: "팀", value: "PO 1, 개발자 2, 트레이너 1" },
        scope,
        { label: "기간", value: "2~3개월" },
      ],
      hero: "webHero",
      sections: [
        {
          layout: "overview",
          blocks: [
            {
              type: "row", title: "배경",
              body: "디자인 에이전시 LMC에서 스타트업과 성장하는 브랜드의 비주얼 및 웹 디자인을 했습니다. 새 서비스의 런칭 웹사이트부터 기존 사이트 리디자인까지 15개 이상의 프로젝트를 이끌었습니다.",
            },
            {
              type: "row", title: "목표",
              body: "트레이너가 무엇으로, 얼마를 벌었는지 이해하고, 쉽게 출금하고, 어드민은 안전하게 지급할 수 있게",
            },
          ],
        },
        {
          layout: "section",
          blocks: [
            { type: "vertical", title: "결정 3 — 환불도 공정하게", media: "webLaptop", body: refundPoints },
            { ...noShow, media: "webDevices" },
          ],
        },
      ],
    },
  },
};
