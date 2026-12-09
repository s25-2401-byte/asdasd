// ===== 유튜브 영상 팝업 =====
const videoModal = document.getElementById("videoModal");
const portfolioVideo = document.getElementById("portfolioVideo");
const portfolioImage = document.getElementById("portfolioImage");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeModal = document.getElementById("closeModal");
const videoError = document.getElementById("videoError");
const videoErrorPath = document.getElementById("videoErrorPath");
let previousFocus = null;
let youtubeFrame = null;

// 작품 제목과 유튜브 영상 ID 연결
const youtubeVideos = {
  "급훈이 뭐라고": "n2JE23aiCVI",
  "당신의 나이키 가방": "UOWIPabzdRM",
  "자동차 광고": "OVl0lqqyt2o",
  "떨리는 새학기": "xSLY7pdDw2Y"
};

function removeYoutubeFrame() {
  if (youtubeFrame) {
    youtubeFrame.src = "about:blank";
    youtubeFrame.remove();
    youtubeFrame = null;
  }
}

function openWork(trigger, { imagePath, title, desc }) {
  previousFocus = trigger;
  modalTitle.textContent = title;
  modalDesc.textContent = desc || "";
  modalDesc.hidden = !desc;
  videoError.hidden = true;
  videoErrorPath.textContent = "";

  // 이전 재생 요소 정리
  removeYoutubeFrame();
  portfolioVideo.pause();
  portfolioVideo.removeAttribute("src");
  portfolioVideo.load();
  portfolioVideo.hidden = true;
  portfolioImage.removeAttribute("src");

  if (imagePath) {
    // 포스터 작품은 기존처럼 이미지로 표시
    portfolioImage.alt = title;
    portfolioImage.src = imagePath;
    portfolioImage.hidden = false;
  } else {
    portfolioImage.hidden = true;
    const videoId = youtubeVideos[title];

    if (!videoId) {
      videoError.hidden = false;
      videoErrorPath.textContent = "등록된 유튜브 영상이 없습니다.";
    } else {
      youtubeFrame = document.createElement("iframe");
      youtubeFrame.title = title;
      youtubeFrame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
      youtubeFrame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      youtubeFrame.allowFullscreen = true;
      youtubeFrame.referrerPolicy = "strict-origin-when-cross-origin";
      youtubeFrame.style.width = "100%";
      youtubeFrame.style.aspectRatio = "16 / 9";
      youtubeFrame.style.border = "0";
      youtubeFrame.style.display = "block";
      portfolioVideo.insertAdjacentElement("afterend", youtubeFrame);
    }
  }

  videoModal.classList.add("is-open");
  videoModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  closeModal.focus();
}

document.querySelectorAll(".portfolio-card").forEach((card) => {
  card.addEventListener("click", () => {
    openWork(card, {
      imagePath: card.dataset.image,
      title: card.dataset.title,
      desc: card.dataset.desc
    });
  });
});

function closeVideoModal() {
  videoModal.classList.remove("is-open");
  videoModal.setAttribute("aria-hidden", "true");
  removeYoutubeFrame();
  portfolioVideo.pause();
  portfolioVideo.removeAttribute("src");
  portfolioVideo.load();
  portfolioImage.removeAttribute("src");
  document.body.style.overflow = "";
  if (previousFocus) previousFocus.focus();
}

closeModal.addEventListener("click", closeVideoModal);
videoModal.addEventListener("click", (event) => {
  if (event.target === videoModal) closeVideoModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && videoModal.classList.contains("is-open")) {
    closeVideoModal();
  }
});

// 썸네일 오류 안내
document.querySelectorAll(".thumbnail img").forEach((img) => {
  const box = img.closest(".thumbnail");
  const showError = () => {
    if (box.querySelector(".thumb-error")) return;
    const path = img.getAttribute("src");
    box.classList.add("no-thumb");
    const msg = document.createElement("span");
    msg.className = "thumb-error";
    msg.textContent = "썸네일을 불러오지 못했습니다: " + path;
    box.appendChild(msg);
  };
  const clearError = () => {
    box.classList.remove("no-thumb");
    const msg = box.querySelector(".thumb-error");
    if (msg) msg.remove();
  };
  img.addEventListener("error", showError);
  img.addEventListener("load", clearError);
  if (img.complete && img.naturalWidth === 0) showError();
});

// 모바일 메뉴
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
});
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});
