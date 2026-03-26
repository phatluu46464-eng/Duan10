document.addEventListener("DOMContentLoaded", () => {
  const mainTitle = document.getElementById("main-title");
  const longMessage = document.getElementById("long-message");
  const bgMusic = document.getElementById("bgMusic");
  const track =
    document.getElementById("river-track") ||
    document.querySelector(".image-stream");

  // --- NỘI DUNG LỜI CHÚC THẬT ---
  // Phát có thể sửa lời chúc ở đây nhé
  const realWish = `Chúc em tuổi mới luôn xinh đẹp, hạnh phúc và cười thật 
                    <span class="highlight">nhiều</span> nhé. Cảm ơn em vì đã đến và 
                    trở thành một phần tuyệt vời trong cuộc sống của anh. Anh yêu em! ❤️`;

  // --- DÒNG CHỮ GỢI Ý BAN ĐẦU ---
  // Dòng này sẽ hiện ra trước khi nhấn
  longMessage.innerHTML =
    "(Có một điều bí mật, hãy nhấn vào tiêu đề trên nhé...)";
  longMessage.style.opacity = "0.6"; // Cho mờ mờ một chút để tạo bí ẩn
  longMessage.style.fontStyle = "italic";

  // 1. Sự kiện khi nhấn vào tiêu đề
  mainTitle.addEventListener("click", () => {
    // A. Đổi nội dung từ gợi ý sang lời chúc thật
    longMessage.innerHTML = realWish;

    // B. Kích hoạt hiệu ứng hiện ra (reveal) trong CSS
    longMessage.classList.add("reveal");
    longMessage.style.opacity = "1";
    longMessage.style.fontStyle = "normal";

    // C. Phát nhạc
    bgMusic.play().catch((error) => {
      console.log("Cần tương tác để phát nhạc: ", error);
    });

    // D. Xóa con trỏ chuột và hiệu ứng nháy của tiêu đề
    mainTitle.style.cursor = "default";
    mainTitle.style.animation = "none";
  });

  // 2. Hàm tạo đốm sáng trôi theo dòng sông
  function createSparkles() {
    const container = document.querySelector(".image-stream");
    if (!container) return;

    const colors = ["#ff00de", "#00d4ff", "#ffffff", "#ffff00", "#ff4b4b"];

    for (let i = 0; i < 100; i++) {
      const sparkle = document.createElement("div");
      sparkle.className = "sparkle";

      // Kích thước hạt lấp lánh (nên để nhỏ khoảng 2-5px cho đẹp, 20px sẽ hơi to)
      const size = Math.random() * 3 + 2;

      const topPosition = Math.random() * 100;

      const color = colors[Math.floor(Math.random() * colors.length)];
      sparkle.style.width = `${size}px`;
      sparkle.style.height = `${size}px`;
      sparkle.style.backgroundColor = color;
      sparkle.style.boxShadow = `0 0 10px ${color}, 0 0 20px ${color}`;

      sparkle.style.top = `${topPosition}%`;

      const duration = Math.random() * 15 + 15;
      const flickerDur = Math.random() * 2 + 1;

      sparkle.style.setProperty("--s", `${duration}s`);
      sparkle.style.setProperty("--d", `${flickerDur}s`);

      const delay = Math.random() * -30;
      sparkle.style.animationDelay = `${delay}s`;

      container.appendChild(sparkle);
    }
  }

  createSparkles();
});
