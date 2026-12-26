/**
 * =========================================================
 * MUJIGAE ENTERTAINMENT データファイル
 * ここを書き換えることで文章・グループ情報・ニュース等を自由に変更できます。
 * =========================================================
 */

const SITE_DATA = {
  company: {
    introLead: "虹のように多彩な才能が交差し、未踏の表現を奏でるクリエイティブ・レーベル。",
    introParagraphs: [
      "MUJIGAE ENTERTAINMENT（ムジゲ・エンターテインメント）は、多様な個性と圧倒的なパフォーマンス力を持つアーティストが集い、音楽・映像・ライブエンターテインメントの新たな基準を提示するために設立されました。",
      "「무지개（虹）」が示す通り、それぞれのアーティストが持つ唯一無二の宝石のような輝きを掛け合わせることで、境界を越えたカルチャーとクリエイティブを世界へ発信し続けます。"
    ],
    history: [
      {
        year: "2024",
        text: "MUJIGAE ENTERTAINMENT 設立。クリエイティブ・ラボおよび専属サウンドプロダクションチーム発足。"
      },
      {
        year: "2025",
        text: "5人組ボーイズグループ「STΛRGΛZER」および「aиklet」の始動を発表。グローバルプロジェクト本格化。"
      },
      {
        year: "2026",
        text: "実力派精鋭ユニット「SPREΞ」がデビュー。3組・13名のアーティスト体制によるレーベル・ショーケースを開催。"
      }
    ]
  },

  groups: {
    stargazer: {
      id: "stargazer",
      name: "STΛRGΛZER",
      kana: "スターゲイザー",
      concept: "星々を見上げる視線の先で、確かな実力と華やかなカリスマ性を放つ5人組フラッグシップ・ボーイズグループ。重厚なラップと伸びやかなボーカルが織りなす王道かつ洗練されたステージを展開する。",
      members: [
        {
          id: "kagami",
          name: "加賀美ハヤト",
          role: "CENTER",
          roleShort: "C",
          height: "182cm",
          position: "ボーカル・ラップ",
          colorName: "ヘリオドール",
          colorHex: "#F5D033",
          image: "images/IMG_0327.png"
        },
        {
          id: "kitami",
          name: "北見遊征",
          role: "",
          roleShort: "",
          height: "174cm",
          position: "メインボーカル",
          colorName: "カーネリアン",
          colorHex: "#E86A24",
          image: "images/32223_kjHERRFj.png"
        },
        {
          id: "nagisa",
          name: "渚トラウト",
          role: "",
          roleShort: "",
          height: "181cm",
          position: "ラップ・ボーカル",
          colorName: "アクアマリン",
          colorHex: "#64D2FF",
          image: "images/IMG_0325.png"
        },
        {
          id: "yumeoi",
          name: "夢追翔",
          role: "LEADER",
          roleShort: "L",
          height: "175cm",
          position: "ボーカル・ラップ",
          colorName: "ルビー",
          colorHex: "#E0115F",
          image: "images/IMG_0326.png"
        },
        {
          id: "watarai",
          name: "渡会雲雀",
          role: "",
          roleShort: "",
          height: "183cm",
          position: "ボーカル・ダンス",
          colorName: "ルベライト",
          colorHex: "#B83280",
          image: "images/32223_Src2b8oD.png"
        }
      ]
    },

    anklet: {
      id: "anklet",
      name: "aиklet",
      kana: "アンクレット",
      concept: "繊細な美意識と一糸乱れぬパフォーマンスで観客の心を繋ぎ留める5人組グループ。ミステリアスな色気と緻密なダンスフォーメーションを武器に、アート性の高い世界観を体現する。",
      members: [
        {
          id: "uki",
          name: "浮奇・ヴィオレタ",
          role: "VISUAL CENTER",
          roleShort: "VC",
          height: "169cm",
          position: "メインボーカル",
          colorName: "アメシスト",
          colorHex: "#9966CC",
          image: "images/32223_Pt3ZHrwG.png"
        },
        {
          id: "kaisei",
          name: "魁星",
          role: "",
          roleShort: "",
          height: "180cm",
          position: "ラップ・ボーカル",
          colorName: "エメラルド",
          colorHex: "#2ECC71",
          image: "images/IMG_0322.png"
        },
        {
          id: "genzuki",
          name: "弦月藤士郎",
          role: "LEADER",
          roleShort: "L",
          height: "176cm",
          position: "ラップ・ボーカル",
          colorName: "パール",
          colorHex: "#F0EEE9",
          image: "images/32223_v39GQSpd.png"
        },
        {
          id: "seraph",
          name: "セラフ・ダズルガーデン",
          role: "",
          roleShort: "",
          height: "186cm",
          position: "メインダンサー",
          colorName: "クンツァイト",
          colorHex: "#F48FB1",
          image: "images/IMG_0323.png"
        },
        {
          id: "nagao",
          name: "長尾景",
          role: "",
          roleShort: "",
          height: "175cm",
          position: "ボーカル・ダンス",
          colorName: "タンザナイト",
          colorHex: "#4A6FE3",
          image: "images/32223_7qso2Bna.png"
        }
      ]
    },

    spree: {
      id: "spree",
      name: "SPREΞ",
      kana: "スプリー",
      concept: "強烈なエッジと圧倒的なエネルギーでステージを支配する3人組ユニット。メインダンサー・メインラッパー・メインボーカルの3極がぶつかり合い、予測不能な熱狂を生み出す。",
      members: [
        {
          id: "koyanagi",
          name: "小柳ロウ",
          role: "CENTER",
          roleShort: "C",
          height: "173cm",
          position: "メインダンサー",
          colorName: "サファイア",
          colorHex: "#0F52BA",
          image: "images/32223_vsoPgoIV.png"
        },
        {
          id: "kuzuha",
          name: "葛葉",
          role: "",
          roleShort: "",
          height: "178cm",
          position: "メインラッパー",
          colorName: "オニキス",
          colorHex: "#7A7A8C",
          image: "images/32223_6Cog0lBW.png"
        },
        {
          id: "lauren",
          name: "ローレン・イロアス",
          role: "",
          roleShort: "",
          height: "176cm",
          position: "メインボーカル",
          colorName: "ガーネット",
          colorHex: "#C02942",
          image: "images/32223_0HK9IcuK.png"
        }
      ]
    }
  },

  news: [
    {
      id: "news-01",
      date: "2026.12.26",
      category: "RELEASE",
      title: "MUJIGAE ENTERTAINMENT 公式サイトグランドオープンのお知らせ",
      body: "いつもMUJIGAE ENTERTAINMENT所属アーティストへ温かいご声援をいただき、誠にありがとうございます。\n\n本日、STΛRGΛZER・aиklet・SPREΞの最新情報をお届けするMUJIGAE ENTERTAINMENT公式サイトを公開いたしました。\n今後のリリース情報や公演スケジュールはNEWSROOMにて随時ご案内いたします。"
    },
    {
      id: "news-02",
      date: "2026.12.15",
      category: "STΛRGΛZER",
      title: "STΛRGΛZER 1st Mini Album『PRISM HORIZON』コンセプトフォト公開",
      body: "STΛRGΛZERの記念すべき1st Mini Album『PRISM HORIZON』より、5人それぞれの宝石カラーをテーマにした最新ビジュアルが公開されました。\nタイトル曲のミュージックビデオは近日公開予定です。ぜひご期待ください。"
    },
    {
      id: "news-03",
      date: "2026.11.28",
      category: "aиklet",
      title: "aиklet デジタルシングル「VIOLET CHAIN」ワールドワイド配信スタート",
      body: "aиkletの新曲「VIOLET CHAIN」が各種音楽配信サービスにてリリースされました。\n浮奇・ヴィオレタ（VC）の透明感あるボーカルと、セラフ・ダズルガーデンを中心としたダイナミックなパフォーマンス映像も同時に公開中です。"
    },
    {
      id: "news-04",
      date: "2026.11.10",
      category: "SPREΞ",
      title: "SPREΞ ショーケースライブ『NOCTURNAL SPREE』開催決定",
      body: "小柳ロウ（C）、葛葉、ローレン・イロアスの3名による待望の初単独ショーケースライブ『NOCTURNAL SPREE』の開催が決定いたしました。\n圧倒的な熱量とサウンドをぜひ会場でご体感ください。"
    }
  ],

  noticeText: "当サイトは、にじさんじ所属ライバーを応援する個人制作のファンサイト（K-POP事務所風コンセプト企画）です。\n実在の企業・団体・公式レーベルとは一切関係ございません。"
};