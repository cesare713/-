const profile = {
  name: "체사레",
  job: "Futopia 대표",
  intro: "축구로 이상세계를 만드는 Futopia",
  email: "cesare713@hanmail.net",
  phone: "010-0000-0000",
  blog: "https://cesarefutopia.tistory.com/",
  youtube: "https://www.youtube.com/@futopiatv",
};

function applyProfile(data) {
  document.getElementById("name").textContent = data.name;
  document.getElementById("job").textContent = data.job;
  document.getElementById("intro").textContent = data.intro;

  const email = document.getElementById("email");
  email.textContent = data.email;
  email.href = `mailto:${data.email}`;

  const phoneDigits = data.phone.replace(/-/g, "");
  const phone = document.getElementById("phone");
  phone.textContent = data.phone;
  phone.href = `tel:${phoneDigits}`;

  const blog = document.getElementById("blog");
  const blogLabel = data.blog.replace(/^https?:\/\//, "").replace(/\/$/, "");
  blog.textContent = blogLabel;
  blog.href = data.blog;

  const youtubeButton = document.getElementById("youtubeButton");
  youtubeButton.href = data.youtube;
}

function initCard() {
  applyProfile(profile);
  document.querySelector(".business-card")?.classList.add("reveal");
}

document.addEventListener("DOMContentLoaded", initCard);
