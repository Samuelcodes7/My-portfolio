
import * as THREE from "three";

/* ---------- Web Development Projects ---------- */

const web = [
  {
    title: "Arabianventure",
    desc: "A Professional Website in a corporate style.",
    tags: ["WebGL", "C#"],
    img: "assets/Arabianventure.png",
    url: "https://arabianventuresfzc.com/"
  },
  {
    title: "Virapaper",
    desc: "Professional portfolio website for company promotion.",
    tags: ["Steam", "Unity"],
    img: "assets/Virapaper.png",
    url: "https://samuelcodes7.github.io/Vira_paper/" 
  }
];

/* ---------- Development Logs ---------- */

const logs = [
  { date: "Oct 12, 2024", title: "Rethinking Raycasting for 2D Lighting" },
  { date: "Sep 28, 2024", title: "Designing Feedback for Pixel-Perfect Collisions" },
  { date: "Aug 15, 2024", title: "The Art of Screen Shake: Finding the Balance" }
];

/* ---------- Game Projects ---------- */

const gameslog = [
  {
    title: "Drive",
    desc: "Simple 2D car driving game with Unity particle and trigger-based mechanics.",
    tags: ["Unity", "C#"],
    video: "assets/Drive.mp4",
    url: "https://example.com"
  },
  {
    title: "Clean Movement and Dash",
    desc: "Abstract momentum-based platformer set in a fracturing digital world.",
    tags: ["Steam", "Unity"],
    video: "assets/MOvement.mp4",
    url: "https://example.com"
  },
  {
    title: "SnowBoarding",
    desc: "3D portfolio builder running WebGL scenes inside a no-code editor.",
    tags: ["Steam", "Unity"],
    video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    url: "https://example.com"
  }
];

/* ---------- Render Web Development Cards ---------- */

document.getElementById("project-grid").innerHTML = web.map(g => `
  <a href="${g.url}"
     target="_blank"
     rel="noopener noreferrer"
     class="card">

    <div class="card-img">
      <img src="${g.img}" alt="${g.title} screenshot" loading="lazy" />
    </div>

    <div>
      <div class="card-tags">
        ${g.tags.map(t => `<span class="card-tag">${t}</span>`).join("")}
      </div>

      <h3>${g.title}</h3>
      <p>${g.desc}</p>
    </div>

  </a>
`).join("");

/* ---------- Render Game Cards ---------- */

document.getElementById("webdev-grid").innerHTML = gameslog.map(g => `
  <a href="${g.url}"
     target="_blank"
     rel="noopener noreferrer"
     class="video-card">

    <div class="video-wrap">
      <video src="${g.video}"
             autoplay muted loop playsinline preload="metadata">
      </video>

      <div class="video-badge">
        <span class="live-dot"></span>
        Live Preview
      </div>
    </div>

    <div class="video-body">
      <div class="card-tags">
        ${g.tags.map(t => `<span class="card-tag">${t}</span>`).join("")}
      </div>

      <h3>${g.title}</h3>
      <p>${g.desc}</p>
    </div>

  </a>
`).join("");

/* ---------- Video Autoplay ---------- */

document.querySelectorAll("#webdev-grid video").forEach(video => {
  video.muted = true;

  const playPromise = video.play();

  if (playPromise) {
    playPromise.catch(() => {});
  }
});

/* ---------- Render Development Logs ---------- */

document.getElementById("log-list").innerHTML = logs.map(log => `
  <article>
    <div>
      <time>${log.date}</time>
      <h4>${log.title}</h4>
    </div>

    <span class="arrow">→</span>
  </article>
`).join("");

/* ---------- Three.js Interactive Starfield ---------- */

const container = document.getElementById("starfield");

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0a0a0a, 0.0008);

const camera = new THREE.PerspectiveCamera(
  75,
  innerWidth / innerHeight,
  1,
  3000
);

camera.position.z = 600;

const renderer = new THREE.WebGLRenderer({
  alpha: true,
  antialias: true
});

renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.setClearColor(0x000000, 0);

container.appendChild(renderer.domElement);

/* ---------- Generate Stars ---------- */

const STAR_COUNT = 2500;

const positions = new Float32Array(STAR_COUNT * 3);
const colors = new Float32Array(STAR_COUNT * 3);

const lime = new THREE.Color(0xbef264);
const cyan = new THREE.Color(0x22d3ee);
const white = new THREE.Color(0xffffff);

for (let i = 0; i < STAR_COUNT; i++) {

  positions[i * 3] = (Math.random() - 0.5) * 2400;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 2400;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 2000;

  const random = Math.random();

  const color =
    random < 0.15 ? lime :
    random < 0.30 ? cyan :
    white;

  colors[i * 3] = color.r;
  colors[i * 3 + 1] = color.g;
  colors[i * 3 + 2] = color.b;
}

/* ---------- Star Geometry ---------- */

const geometry = new THREE.BufferGeometry();

geometry.setAttribute(
  "position",
  new THREE.BufferAttribute(positions, 3)
);

geometry.setAttribute(
  "color",
  new THREE.BufferAttribute(colors, 3)
);

/* ---------- Circular Star Texture ---------- */

const cvs = document.createElement("canvas");

cvs.width = cvs.height = 64;

const ctx = cvs.getContext("2d");

const grd = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);

grd.addColorStop(0, "rgba(255,255,255,1)");
grd.addColorStop(0.4, "rgba(255,255,255,.6)");
grd.addColorStop(1, "rgba(255,255,255,0)");

ctx.fillStyle = grd;
ctx.fillRect(0, 0, 64, 64);

const starTex = new THREE.CanvasTexture(cvs);

/* ---------- Star Material ---------- */

const material = new THREE.PointsMaterial({
  size: 3,
  map: starTex,
  vertexColors: true,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  sizeAttenuation: true
});

const stars = new THREE.Points(geometry, material);

scene.add(stars);

/* ---------- Mouse Interaction ---------- */

const mouse = { x: 0, y: 0 };
const target = { x: 0, y: 0 };

addEventListener("pointermove", event => {

  target.x = (event.clientX / innerWidth - 0.5) * 2;
  target.y = (event.clientY / innerHeight - 0.5) * 2;

});

/* ---------- Responsive Resize ---------- */

addEventListener("resize", () => {

  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(innerWidth, innerHeight);

});

/* ---------- Animation Loop ---------- */

const clock = new THREE.Clock();

(function animate() {

  const t = clock.getElapsedTime();

  mouse.x += (target.x - mouse.x) * 0.05;
  mouse.y += (target.y - mouse.y) * 0.05;

  camera.position.x += (mouse.x * 120 - camera.position.x) * 0.04;
  camera.position.y += (-mouse.y * 120 - camera.position.y) * 0.04;

  camera.lookAt(scene.position);

  stars.rotation.y = t * 0.03 + mouse.x * 0.15;
  stars.rotation.x = t * 0.01 + mouse.y * 0.15;

  renderer.render(scene, camera);

  requestAnimationFrame(animate);

})();
