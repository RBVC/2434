/**
 * =========================================================
 * MUJIGAELABEL アプリケーションロジック
 * =========================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const state = {
    currentView: "home",
    currentGroup: "stargazer",
    slideIndex: 0,
    lang: "JP",
    slideTimer: null
  };

  // 全13名のフラットリストを作成（トップの1/13スライダー用）
  const allArtists = Object.values(SITE_DATA.groups).flatMap((group) =>
    group.members.map((member) => ({
      ...member,
      groupId: group.id,
      groupName: group.name
    }))
  );

  // DOM要素
  const views = {
    home: document.getElementById("view-home"),
    company: document.getElementById("view-company"),
    artist: document.getElementById("view-artist"),
    news: document.getElementById("view-news")
  };

  const heroSlidesEl = document.getElementById("heroSlides");
  const sliderDotsEl = document.getElementById("sliderDots");
  const sliderCounterEl = document.getElementById("sliderCounter");
  const sliderPrevBtn = document.getElementById("sliderPrev");
  const sliderNextBtn = document.getElementById("sliderNext");

  const companyContainer = document.getElementById("companyContainer");
  const artistContainer = document.getElementById("artistContainer");
  const newsContainer = document.getElementById("newsContainer");

  const modal = document.getElementById("detailModal");
  const modalContent = document.getElementById("modalContent");
  const modalClose = document.getElementById("modalClose");
  const modalBackdrop = document.getElementById("modalBackdrop");

  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileMenuOpen = document.getElementById("mobileMenuOpen");
  const mobileMenuClose = document.getElementById("mobileMenuClose");
  const mobileDrawerBackdrop = document.getElementById("mobileDrawerBackdrop");

  // ================= スライダー描画 =================
  function initSlider() {
    heroSlidesEl.innerHTML = allArtists
      .map((artist) => {
        return `
          <div class="hero-slide" style="--gem-color: ${artist.colorHex}" data-group="${artist.groupId}" data-member="${artist.id}">
            <div class="slide-bg-blur" style="background-image: url('${artist.image}')"></div>
            <div class="slide-bg-tint"></div>
            <div class="slide-square-frame">
              <img class="slide-visual-img" src="${artist.image}" alt="${artist.stageName}" />
            </div>
            <div class="slide-caption">
              <div class="slide-group-tag">${artist.groupName}</div>
              <h1 class="slide-name">${artist.stageName}</h1>
              <div class="slide-sub-meta">
                <span class="gem-dot" style="background:${artist.colorHex}; box-shadow: 0 0 10px ${artist.colorHex};"></span>
                <span>${artist.colorName}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    sliderDotsEl.innerHTML = allArtists
      .map(
        (_, idx) =>
          `<button type="button" class="slider-dot ${idx === 0 ? "is-active" : ""}" data-slide="${idx}" aria-label="${idx + 1}番目のスライドへ"></button>`
      )
      .join("");

    // スライドクリックで該当グループ＆メンバー詳細へ
    heroSlidesEl.querySelectorAll(".hero-slide").forEach((slide) => {
      slide.addEventListener("click", () => {
        const groupId = slide.dataset.group;
        const memberId = slide.dataset.member;
        navigateTo("artist", { group: groupId });
        openMemberModal(groupId, memberId);
      });
    });

    sliderDotsEl.querySelectorAll(".slider-dot").forEach((dot) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        goToSlide(Number(dot.dataset.slide));
      });
    });

    updateSliderUI();
    startAutoSlide();
  }

  function goToSlide(index) {
    const total = allArtists.length;
    state.slideIndex = (index + total) % total;
    updateSliderUI();
    restartAutoSlide();
  }

  function updateSliderUI() {
    heroSlidesEl.style.transform = `translateX(-${state.slideIndex * 100}%)`;
    sliderCounterEl.textContent = `${state.slideIndex + 1} / ${allArtists.length}`;
    sliderDotsEl.querySelectorAll(".slider-dot").forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === state.slideIndex);
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    state.slideTimer = setInterval(() => {
      if (state.currentView === "home" && !modal.classList.contains("is-open")) {
        goToSlide(state.slideIndex + 1);
      }
    }, 5500);
  }

  function stopAutoSlide() {
    if (state.slideTimer) clearInterval(state.slideTimer);
  }

  function restartAutoSlide() {
    startAutoSlide();
  }

  sliderPrevBtn.addEventListener("click", () => goToSlide(state.slideIndex - 1));
  sliderNextBtn.addEventListener("click", () => goToSlide(state.slideIndex + 1));

  // スマホのスワイプ対応
  let touchStartX = 0;
  heroSlidesEl.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  heroSlidesEl.addEventListener("touchend", (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      goToSlide(diff > 0 ? state.slideIndex + 1 : state.slideIndex - 1);
    }
  });

  // ================= COMPANY描画 =================
  function renderCompany() {
    const { introLead, introParagraphs, history, notice } = SITE_DATA.company;
    companyContainer.innerHTML = `
      <div class="fade-up">
        <div class="company-logo-hero">
          <div class="brand-main">MUJIGAELABEL</div>
        </div>

        <div>
          <h2 class="company-section-title">INTRODUCTION</h2>
          <p class="company-lead">${introLead}</p>
          ${introParagraphs.map((p) => `<p class="company-text">${p}</p>`).join("")}
        </div>

        <div style="margin-top: 68px;">
          <h2 class="company-section-title">HISTORY</h2>
          <div class="history-list">
            ${history
              .map(
                (item) => `
              <div class="history-item">
                <div class="history-year">${item.year}</div>
                <p class="history-desc">${item.text}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <div style="margin-top: 68px;">
          <h2 class="company-section-title">NOTICE</h2>
          <div class="company-notice-box">${notice}</div>
        </div>
      </div>
    `;
  }

  // ================= ARTIST GROUP描画 =================
  function renderArtist(groupId) {
    const group = SITE_DATA.groups[groupId] || SITE_DATA.groups.stargazer;
    const groupsArr = Object.values(SITE_DATA.groups);

    artistContainer.innerHTML = `
      <div class="fade-up">
        <div class="group-switcher">
          ${groupsArr
            .map(
              (g) => `
            <button type="button" class="group-tab ${g.id === group.id ? "is-active" : ""}" data-switch-group="${g.id}">
              ${g.name}
            </button>
          `
            )
            .join("")}
        </div>

        <div class="group-hero">
          <h1 class="group-title">${group.name}</h1>
          <div class="group-kana">${group.kana}</div>
          <p class="group-concept">${group.concept}</p>
        </div>

        <div class="members-grid">
          ${group.members
            .map((m) => {
              const roleBadge = m.role
                ? `<span class="member-role-pill">${m.role}</span>`
                : "";
              return `
              <button type="button" class="member-card" style="--gem-color: ${m.colorHex}" data-member-id="${m.id}">
                <div class="member-photo-box">
                  <img src="${m.image}" alt="${m.stageName}" loading="lazy" />
                  ${roleBadge}
                </div>
                <div class="member-gem-bar"></div>
                <div class="member-info">
                  <div class="member-name-row">
                    <span class="member-name">${m.stageName}</span>
                    <span class="member-height">${m.height}</span>
                  </div>
                  <div class="member-position">${m.position}</div>
                  <div class="member-color-tag">
                    <span class="gem-dot" style="background:${m.colorHex}; box-shadow:0 0 8px ${m.colorHex};"></span>
                    <span>${m.colorName}</span>
                  </div>
                </div>
              </button>
            `;
            })
            .join("")}
        </div>
      </div>
    `;

    artistContainer.querySelectorAll("[data-switch-group]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateTo("artist", { group: btn.dataset.switchGroup });
      });
    });

    artistContainer.querySelectorAll(".member-card").forEach((card) => {
      card.addEventListener("click", () => {
        openMemberModal(group.id, card.dataset.memberId);
      });
    });
  }

  // ================= NEWS描画 =================
  function renderNews() {
    newsContainer.innerHTML = `
      <div class="fade-up">
        <h1 class="page-head-title">NEWS</h1>
        <div class="news-list">
          ${SITE_DATA.news
            .map(
              (n) => `
            <button type="button" class="news-item" data-news-id="${n.id}">
              <span class="news-date">${n.date}</span>
              <span class="news-cat">${n.category}</span>
              <span class="news-title">${n.title}</span>
              <span class="news-arrow">VIEW &gt;</span>
            </button>
          `
            )
            .join("")}
        </div>
      </div>
    `;

    newsContainer.querySelectorAll(".news-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        openNewsModal(btn.dataset.newsId);
      });
    });
  }

  // ================= モーダル =================
  function openMemberModal(groupId, memberId) {
    const group = SITE_DATA.groups[groupId];
    if (!group) return;
    const idx = group.members.findIndex((m) => m.id === memberId);
    if (idx === -1) return;
    const m = group.members[idx];
    const prevMember = group.members[(idx - 1 + group.members.length) % group.members.length];
    const nextMember = group.members[(idx + 1) % group.members.length];

    const labelName = state.lang === "EN" ? "NAME" : "本名";
    const labelPos = state.lang === "EN" ? "POSITION" : "ポジション";
    const labelHeight = state.lang === "EN" ? "HEIGHT" : "身長";
    const labelColor = state.lang === "EN" ? "COLOR" : "カラー";

    modalContent.innerHTML = `
      <div class="modal-member">
        <div class="modal-member-img" style="--gem-color: ${m.colorHex};">
          <img src="${m.image}" alt="${m.stageName}" />
        </div>
        <div>
          <div class="modal-member-group">${group.name}</div>
          <h2 class="modal-member-name">${m.stageName}</h2>
          <div class="modal-spec-list">
            <div class="modal-spec-row">
              <span class="modal-spec-label">${labelName}</span>
              <span class="modal-spec-val">${m.name}</span>
            </div>
            <div class="modal-spec-row">
              <span class="modal-spec-label">${labelPos}</span>
              <span class="modal-spec-val">${m.position}</span>
            </div>
            <div class="modal-spec-row">
              <span class="modal-spec-label">${labelHeight}</span>
              <span class="modal-spec-val font-eng">${m.height}</span>
            </div>
            <div class="modal-spec-row">
              <span class="modal-spec-label">${labelColor}</span>
              <span class="modal-spec-val">
                <span class="gem-dot" style="background:${m.colorHex}; box-shadow: 0 0 10px ${m.colorHex};"></span>
                <span>${m.colorName}</span>
              </span>
            </div>
          </div>
          <div class="modal-nav-row">
            <button type="button" class="modal-nav-btn" id="modalPrevMember">&lt; ${prevMember.stageName}</button>
            <button type="button" class="modal-nav-btn" id="modalNextMember">${nextMember.stageName} &gt;</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("modalPrevMember").addEventListener("click", () => {
      openMemberModal(groupId, prevMember.id);
    });
    document.getElementById("modalNextMember").addEventListener("click", () => {
      openMemberModal(groupId, nextMember.id);
    });

    showModal();
  }

  function openNewsModal(newsId) {
    const item = SITE_DATA.news.find((n) => n.id === newsId);
    if (!item) return;

    modalContent.innerHTML = `
      <div class="modal-article-meta">
        <span class="news-date">${item.date}</span>
        <span class="news-cat">${item.category}</span>
      </div>
      <h2 class="modal-article-title">${item.title}</h2>
      <div class="modal-article-body">${item.body}</div>
    `;
    showModal();
  }

  function showModal() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);

  // ================= ナビゲーション =================
  function navigateTo(viewName, options = {}) {
    state.currentView = viewName;

    Object.entries(views).forEach(([key, el]) => {
      const active = key === viewName;
      el.hidden = !active;
      el.classList.toggle("is-active", active);
    });

    if (viewName === "company") {
      renderCompany();
    } else if (viewName === "artist") {
      state.currentGroup = options.group || state.currentGroup || "stargazer";
      renderArtist(state.currentGroup);
    } else if (viewName === "news") {
      renderNews();
    }

    updateActiveNavStates();
    closeAllDropdowns();
    closeMobileDrawer();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function updateActiveNavStates() {
    document.querySelectorAll(".dropdown-link").forEach((link) => {
      const isArtistMatch =
        state.currentView === "artist" &&
        link.dataset.nav === "artist" &&
        link.dataset.group === state.currentGroup;
      link.classList.toggle("is-active", isArtistMatch);
    });

    document.querySelectorAll(".nav-link[data-nav]").forEach((el) => {
      el.classList.toggle("is-active", state.currentView === el.dataset.nav);
    });

    document.querySelectorAll(".has-dropdown .nav-trigger").forEach((el) => {
      el.classList.toggle("is-active", state.currentView === "artist");
    });
  }

  // ドロップダウン開閉
  function closeAllDropdowns() {
    document.querySelectorAll(".has-dropdown").forEach((item) => {
      item.classList.remove("is-open");
      item.querySelector(".nav-trigger")?.setAttribute("aria-expanded", "false");
    });
  }

  document.querySelectorAll(".has-dropdown .nav-trigger").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const parent = trigger.closest(".has-dropdown");
      const wasOpen = parent.classList.contains("is-open");
      closeAllDropdowns();
      if (!wasOpen) {
        parent.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".has-dropdown")) {
      closeAllDropdowns();
    }
  });

  // [data-nav] クリック紐づけ
  document.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo(el.dataset.nav, {
        group: el.dataset.group
      });
    });
  });

  // モバイルドロワー
  function openMobileDrawer() {
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
  }

  function closeMobileDrawer() {
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
  }

  mobileMenuOpen.addEventListener("click", openMobileDrawer);
  mobileMenuClose.addEventListener("click", closeMobileDrawer);
  mobileDrawerBackdrop.addEventListener("click", closeMobileDrawer);

  // 言語表示トグル（フッター）
  document.getElementById("langToggleFooter").addEventListener("click", () => {
    state.lang = state.lang === "JP" ? "EN" : "JP";
    document.querySelectorAll(".lang-label").forEach((el) => {
      el.textContent = state.lang;
    });
  });

  // キーボード操作
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeMobileDrawer();
      closeAllDropdowns();
    } else if (state.currentView === "home" && !modal.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") goToSlide(state.slideIndex - 1);
      if (e.key === "ArrowRight") goToSlide(state.slideIndex + 1);
    }
  });

  initSlider();
});