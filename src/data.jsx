// ===== data.jsx =====
// ============== Data ==============

const ABOUT = {
  name: "Yajat Mittal",
  blurb:
  <>
      I’m an 18-year-old working at the intersection of  <b>computer vision</b>, <b>machine learning</b>, and <b>real-world applications</b>.

 Incoming   <a href="https://uwaterloo.ca/computer-science/" target="_blank" rel="noreferrer"><b><span className="nobreak"><img className="inline-logo coin" src="assets/icons/waterloo.png" alt="" />CS</span> @ University of Waterloo</b></a>, and currently a contributor at   <a href="https://roboflow.com/blog/author/yajat" target="_blank" rel="noreferrer"><span className="nobreak"><img className="inline-logo round" src="assets/icons/roboflow.png" alt="" />Roboflow</span></a>, writing technical tutorials on computer vision projects. 
    </>,

  skills: [
  "Python", "C++", "Swift",
  "HTML / CSS", "JavaScript",
  "Computer Vision", "Machine Learning",
  "iOS Development", "RF-DETR", "YOLO",
  "Jupyter", "Roboflow"]

};

const EXPERIENCE = [
{
  role: "Computer Vision Contributor",
  company: "Roboflow",
  type: "Remote",
  period: "May 2026 — Present",
  current: true,
  blurb: "Writing tutorials on production computer vision — training RF-DETR models (90%+ mAP) and building agentic vision Workflows.",

  tags: ["RF-DETR", "SAM 3", "Gemini", "ByteTrack", "Python"],
  logo: { type: "img", src: "assets/icons/roboflow.png", tint: "#8b3dff" },
  href: "https://roboflow.com/blog/author/yajat"
},
{
  role: "Software Engineering Intern",
  company: "TMAS Academy",
  type: "Brampton, ON",
  period: "Jun 2025 — Oct 2025",
  blurb: "Built the quiz feature (500+ students) and streaming chat UI for an AI tutor that explains answers with Manim animations.",

  tags: ["React", "TypeScript", "Tailwind CSS", "Manim"],
  logo: { type: "img", src: "assets/icons/tmas.png", tint: "#d9c900" },
  href: "https://tmasacademy.com/"
},
{
  role: "Peel Student Advisory Committee Member",
  company: "Peel District School Board",
  type: "On-Call",
  period: "Nov 2024 — May 2026",
  blurb: "Organized STEAM competitions and hackathons across Peel, like VEX IQ PDSB 2025.",
  logo: { type: "img", src: "assets/icons/peel.jpeg", round: true, tint: "#1677e0" }
}];


const PROJECTS = [
{
  name: "Anything Kart",
  desc: "A browser kart racer where whatever you're holding becomes your steering wheel. Hold up a banana, a book, or a TV remote to your webcam and turn it like a wheel; flick it to fire items. Hand tracking runs entirely on-device, with three tracks, CPU racers, and two-player split screen on a single webcam.",
  tagline: "Steer with anything · webcam kart racer",
  tags: ["JavaScript", "Three.js", "Hand Tracking", "Vite"],
  href: "https://github.com/YajatMittal/anything-kart",
  demo: "https://anything-kart.vercel.app/",
  cover: { video: "assets/projects/videos/anything-kart.mp4", poster: "assets/projects/images/anything-kart.jpg" }
},
{
  name: "Tabula",
  desc: "An end-to-end pipeline that turns a single top-down photo of a breadboard into ready-to-fabricate PCB files. OpenCV reconstructs the grid, a Roboflow model plus Gemini identify components, and KiCad schematics are synthesized and auto-routed.",
  tagline: "Breadboard photo → PCB · EurekaHacks",
  tags: ["Python", "Computer Vision", "Gemini", "React"],
  href: "https://github.com/YajatMittal/Tabula",
  cover: { video: "assets/projects/videos/tabula.mp4", poster: "assets/projects/images/tabula.jpg", crop: { scale: 1.05, originY: "100%" } }
},
{
  name: "SnackTrack",
  desc: "A real-time snack tracker that rewards healthy eating. MediaPipe finds your face and mouth while a custom-trained Roboflow model spots apples and cookies on the live webcam feed — eat an apple to gain points, a cookie to lose them.",
  tagline: "Real-time snack detection · Roboflow + Flask",
  tags: ["Python", "Flask", "OpenCV", "Roboflow"],
  href: "https://github.com/YajatMittal/SnackTrack",
  cover: { video: "assets/projects/videos/SnackTrack.mp4", poster: "assets/projects/images/snacktrack.jpg", crop: { scale: 1.12, originY: "34%" }, showcaseCrop: { pos: "50% 100%" } }
},
{
  name: "Memoria",
  desc: "An AI-powered memory-support tool built to help Alzheimer's patients recognize loved ones and hold onto daily context — pairing computer vision with a calm, accessible interface.",
  tagline: "AI memory support · Alzheimer's care",
  tags: ["AI", "Computer Vision", "Healthcare"],
  href: "https://github.com/YajatMittal/Memoria",
  cover: { video: "assets/projects/videos/memoria.mp4", poster: "assets/projects/images/memoria.jpg" }
},
{
  name: "Slate",
  desc: "A quiet macOS app for logging your day: set goals, time each task as you start it, log breaks, and keep notes, with daily totals for time worked, break time, and goals done. Timers keep running while your Mac sleeps or the app is closed, and everything is saved locally as plain JSON.",
  tagline: "Minimal macOS day log · SwiftUI",
  tags: ["Swift", "SwiftUI", "macOS"],
  href: "https://github.com/YajatMittal/slate",
  cover: { video: "assets/projects/videos/slate.mp4", poster: "assets/projects/images/slate.jpg" }
},
{
  name: "Flappy Fitness",
  desc: "A camera-controlled Flappy Bird where your workout is the controller. MediaPipe pose estimation tracks squats, jumping jacks, and toe touches, streaming reps over SocketIO to drive the bird in real time.",
  tagline: "Pose-controlled Flappy Bird · StarterHacks",
  tags: ["Python", "MediaPipe", "PyGame", "SocketIO"],
  href: "https://github.com/YajatMittal/Flappy-Fitness",
  cover: { img: "assets/projects/images/flappybird.jpg" }
},
{
  name: "WeatherSphere",
  desc: "An iOS weather app built across my Swift learning journey — CoreLocation, OpenWeather API, animated UI states. Polished native UX from scratch.",
  tagline: "Native iOS weather app · Swift",
  tags: ["Swift", "iOS", "UIKit", "API"],
  href: "https://github.com/YajatMittal/WeatherSphere",
  more: true,
  cover: { video: "assets/projects/videos/WeatherSphere.mp4", poster: "assets/projects/images/weathersphere.jpg" }
},
{
  name: "Skin Cancer Detection",
  desc: "A CNN classifier for dermoscopic images that flags potentially malignant lesions. Image preprocessing, augmentation, and a custom train loop in Python.",
  tagline: "CNN lesion classifier · medical imaging",
  tags: ["Python", "Deep Learning", "Medical Imaging"],
  href: "https://github.com/YajatMittal/Skin-Cancer-Detection",
  cover: { img: "assets/projects/images/skin-cancer.png" }
}];

// Which projects appear in the "featured" strip on the home page, in this order.
const FEATURED_NAMES = ["Anything Kart", "Tabula", "SnackTrack"];


const BLOG = [
{
  title: "How to Build a Parking Lot Monitoring System",
  desc: "How to build a live parking-space occupancy counter — training an RF-DETR model to classify spots as empty or occupied (97.4% mAP@50) and counting them frame by frame in a Roboflow Workflow.",
  date: "August 28, 2026",
  tag: "Computer Vision",
  href: "https://roboflow.com/blog/build-a-parking-lot-monitoring-system",
  cover: "assets/blog/parking-lot-monitoring.webp"
},
{
  title: "Production Line Monitoring With Camera AI",
  desc: "How to inspect bottles on a moving production line at the edge — RF-DETR, ByteTrack, and a line counter on a Roboflow AI1 Camera to flag missing caps and tags and log every failed quality check.",
  date: "July 27, 2026",
  tag: "Computer Vision",
  href: "https://roboflow.com/blog/production-line-monitoring-camera-ai",
  cover: "assets/blog/production-line-monitoring.webp"
},
{
  title: "Defect Inspection AI: Automating Quality Control",
  desc: "How computer vision automates manufacturing quality control — pairing object detection with a vision-language model to identify, classify, and report product defects in real time, using PCB inspection as the example.",
  date: "July 1, 2026",
  tag: "Computer Vision",
  href: "https://blog.roboflow.com/defect-inspection/",
  cover: "assets/blog/defect-inspection.jpg"
},
{
  title: "How to Build a Promptable Object Detection Project",
  desc: "How to detect and count objects using text prompts instead of a training dataset — using Meta's SAM 3 to spot soda cans on retail shelves with zero custom training.",
  date: "June 29, 2026",
  tag: "Computer Vision",
  href: "https://blog.roboflow.com/build-a-promptable-object-detection-project/",
  cover: "assets/blog/promptable-object-detection.jpg"
},
{
  title: "Give My Agent Eyes: Build a No-Code Vision Agent",
  desc: "How to give an AI agent sight: pairing an object-detection model with a multimodal LLM in a no-code Roboflow workflow so it can perceive, reason about, and act on what it sees.",
  date: "June 11, 2026",
  tag: "Computer Vision",
  href: "https://blog.roboflow.com/give-my-agent-eyes/",
  cover: "assets/blog/give-my-agent-eyes.jpg"
},
{
  title: "Automate PPE Detection with RF-DETR & Roboflow",
  desc: "How to build a real-time worker-safety pipeline: RF-DETR + ByteTrack + a custom Python block to live-count safe vs. unsafe workers on construction footage.",
  date: "May 18, 2026",
  tag: "Computer Vision",
  href: "https://blog.roboflow.com/ppe-detection/",
  cover: "assets/blog/ppe-detection.jpg"
}];


const LINKS = {
  github: "https://github.com/YajatMittal",
  linkedin: "https://www.linkedin.com/in/yajat-mittal/",
  email: "mailto:mittalyajat@gmail.com",
  roboflowBlog: "https://roboflow.com/blog/author/yajat",
  resume: "https://drive.google.com/file/d/19ouDkG2wQFw77IC9h8b9BZ9v6bjJYl47/view?usp=sharing"
};

Object.assign(window, { ABOUT, EXPERIENCE, PROJECTS, BLOG, LINKS });
