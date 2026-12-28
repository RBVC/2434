/**
 * =========================================================
 * MUJIGAE ENTERTAINMENT データファイル
 * =========================================================
 */

const SITE_DATA = {
  company: {
    introLead: "虹のように多彩な才能が交差し、未踏の表現を奏でるクリエイティブ・レーベル。",
    introParagraphs: [
      "MUJIGAE ENTERTAINMENT（ムジゲ・エンターテインメント）は、多様な個性と圧倒的なパフォーマンス力を持つアーティストが集い、音楽・映像・ライブエンターテインメントの新たな基準を提示するために設立されました。",
      "韓国語で虹を意味する「무지개（ムジゲ）」が示す通り、それぞれのアーティストが持つ唯一無二の宝石のような輝きを掛け合わせることで、境界を越えたカルチャーとクリエイティブを世界へ発信し続けます。"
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
    ],
    notice: "当サイトは、にじさんじ所属ライバーを応援する個人制作のファンサイト（K-POP事務所風コンセプト企画）です。\n実在の企業・団体・公式レーベルとは一切関係ございません。"
  },

  groups: {
    stargazer: {
      id: "stargazer",
      name: "STΛRGΛZER",
      kana: "スターゲイザー",
      concept: "ロックサウンドとアグレッシブなダンスポップを融合させた、5人組フラッグシップ・ボーイズグループ。重厚なボーカルの厚みと鋭いラップ、そして疾走感あふれるステージングで王者の輝きを放つ。",
      members: [
        {
          id: "kagami",
          stageName: "HAYATO",
          name: "加賀美ハヤト",
          engName: "Kagami Hayato",
          role: "CENTER",
          height: "182cm",
          position: "リードボーカル・リードラッパー",
          colorName: "ヘリオドール",
          colorHex: "#F5D033",
          image: "images/IMG_0327.png"
        },
        {
          id: "kitami",
          stageName: "YUSEI",
          name: "北見遊征",
          engName: "Kitami Yusei",
          role: "",
          height: "174cm",
          position: "メインボーカル",
          colorName: "カーネリアン",
          colorHex: "#E86A24",
          image: "images/32223_kjHERRFj.png"
        },
        {
          id: "nagisa",
          stageName: "TROUT",
          name: "渚トラウト",
          engName: "Nagisa Trout",
          role: "",
          height: "181cm",
          position: "メインラッパー・サブボーカル",
          colorName: "アクアマリン",
          colorHex: "#64D2FF",
          image: "images/IMG_0325.png"
        },
        {
          id: "yumeoi",
          stageName: "KAKERU",
          name: "夢追翔",
          engName: "Yumeoi Kakeru",
          role: "LEADER",
          height: "175cm",
          position: "メインボーカル・サブラッパー",
          colorName: "ルビー",
          colorHex: "#9E142B",
          image: "images/IMG_0326.png"
        },
        {
          id: "watarai",
          stageName: "HIBARI",
          name: "渡会雲雀",
          engName: "Watarai Hibari",
          role: "",
          height: "183cm",
          position: "メインダンサー・リードボーカル",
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
      concept: "洗練されたR&Bとオルタナティブ・ダンスを軸に、繊細な美意識で観客の心を繋ぎ留める5人組グループ。ミステリアスな色気と緻密なダンスフォーメーションを武器に、アート性の高い世界観を体現する。",
      members: [
        {
          id: "uki",
          stageName: "UKI",
          name: "浮奇・ヴィオレタ",
          engName: "Uki Violeta",
          role: "VISUAL CENTER",
          height: "169cm",
          position: "メインボーカル",
          colorName: "アメシスト",
          colorHex: "#9966CC",
          image: "images/32223_Pt3ZHrwG.png"
        },
        {
          id: "kaisei",
          stageName: "KAISEI",
          name: "魁星",
          engName: "Kaisei",
          role: "",
          height: "180cm",
          position: "リードラッパー・サブボーカル",
          colorName: "エメラルド",
          colorHex: "#2ECC71",
          image: "images/IMG_0322.png"
        },
        {
          id: "genzuki",
          stageName: "TOJIRO",
          name: "弦月藤士郎",
          engName: "Genzuki Tojiro",
          role: "LEADER",
          height: "176cm",
          position: "メインラッパー・サブボーカル",
          colorName: "パール",
          colorHex: "#F0EEE9",
          image: "images/32223_v39GQSpd.png"
        },
        {
          id: "seraph",
          stageName: "SERAPH",
          name: "セラフ・ダズルガーデン",
          engName: "Seraph Dazzlegarden",
          role: "",
          height: "186cm",
          position: "メインダンサー・サブボーカル",
          colorName: "クンツァイト",
          colorHex: "#F48FB1",
          image: "images/IMG_0323.png"
        },
        {
          id: "nagao",
          stageName: "KEI",
          name: "長尾景",
          engName: "Nagao Kei",
          role: "",
          height: "175cm",
          position: "リードボーカル・リードダンサー",
          colorName: "タンザナイト",
          colorHex: "#5B6EE1",
          image: "images/32223_7qso2Bna.png"
        }
      ]
    },

    spree: {
      id: "spree",
      name: "SPREΞ",
      kana: "スプリー",
      concept: "重低音のHIPHOPビートにハンドマイク1本で挑み、強烈なエッジと熱量でステージを支配する3人組ラップユニット。研ぎ澄まされたフロウ、艶のあるボーカル、そしてセンターの圧倒的なダンスが予測不能な熱狂を生み出す。",
      members: [
        {
          id: "koyanagi",
          stageName: "ROU",
          name: "小柳ロウ",
          engName: "Koyanagi Rou",
          role: "CENTER",
          height: "173cm",
          position: "メインダンサー・リードラッパー",
          colorName: "サファイア",
          colorHex: "#0F52BA",
          image: "images/32223_vsoPgoIV.png"
        },
        {
          id: "kuzuha",
          stageName: "KUZUHA",
          name: "葛葉",
          engName: "Kuzuha",
          role: "",
          height: "178cm",
          position: "メインラッパー・リードボーカル",
          colorName: "オニキス",
          colorHex: "#7A7E91",
          image: "images/32223_6Cog0lBW.png"
        },
        {
          id: "lauren",
          stageName: "LAUREN",
          name: "ローレン・イロアス",
          engName: "Lauren Iroas",
          role: "",
          height: "176cm",
          position: "メインボーカル・サブラッパー",
          colorName: "ガーネット",
          colorHex: "#FF0A24",
          image: "images/32223_0HK9IcuK.png"
        }
      ]
    }
  },

  news: [
    {
      id: "news-01",
      date: "2026.12.27",
      category: "NOTICE",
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
      body: "aиkletの新曲「VIOLET CHAIN」が各種音楽配信サービスにてリリースされました。\nUKIの透明感あるボーカルと、SERAPHを中心としたダイナミックなパフォーマンス映像も同時に公開中です。"
    },
    {
      id: "news-04",
      date: "2026.11.10",
      category: "SPREΞ",
      title: "SPREΞ ショーケースライブ『NOCTURNAL SPREE』開催決定",
      body: "ROU、KUZUHA、LAURENの3名による待望の初単独ショーケースライブ『NOCTURNAL SPREE』の開催が決定いたしました。\n圧倒的な熱量とサウンドをぜひ会場でご体感ください。"
    }
  ]
};