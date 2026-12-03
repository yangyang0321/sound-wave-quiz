// =========================================================================
// 【物理聲波 · 音速衝刺賽】共用設定檔（老師端與同學端共用此份設定）
// 未來要修改題目、正確答案、分數或小組名稱，都直接改這支檔案即可！
// =========================================================================
const CONFIG = {
  // 計分與衝刺距離規則
  POINTS_CORRECT: 100,   // 答對加分（同時向前衝刺 340 m）
  POINTS_WRONG: -50,     // 答錯扣分（同時退後 340 m，最低 0 m）
  DEFAULT_MINUTES: 5,    // 預設測驗倒數分鐘數

  // 免帳號即時同步頻道
  BROKER_URL: "wss://broker.emqx.io:8084/mqtt",
  TOPIC_STATE: "tw-physics-quiz/yangyang0321-sonic-v2/state",
  TOPIC_ACTION: "tw-physics-quiz/yangyang0321-sonic-v2/action",

  // 小組設定（支援多台平板選同一組，可自由增減組別）
  TEAMS: {
    team1: { name: "第 1 組", color: "#ef4444" },
    team2: { name: "第 2 組", color: "#f59e0b" },
    team3: { name: "第 3 組", color: "#10b981" },
    team4: { name: "第 4 組", color: "#3b82f6" },
    team5: { name: "第 5 組", color: "#8b5cf6" },
    team6: { name: "第 6 組", color: "#ec4899" },
    team7: { name: "第 7 組", color: "#14b8a6" },
    team8: { name: "第 8 組", color: "#f97316" },
  },

  // 題目清單（目前為測試模式，只顯示題號與 A/B/C/D；未來可直接填入物理聲波題幹）
  QUESTIONS: [
    { id: 1, title: "測試題 1（請選擇 A / B / C / D）", answer: "A" },
    { id: 2, title: "測試題 2（請選擇 A / B / C / D）", answer: "B" },
    { id: 3, title: "測試題 3（請選擇 A / B / C / D）", answer: "C" },
    { id: 4, title: "測試題 4（請選擇 A / B / C / D）", answer: "D" },
    { id: 5, title: "測試題 5（請選擇 A / B / C / D）", answer: "A" },
  ]
};

// 聲波小精靈配色與圖示產生器
const RACER_PALETTES = [
  { body: "#10b981", visor: "#ecfdf5", phone: "#047857", name: "聲波綠" },
  { body: "#3b82f6", visor: "#eff6ff", phone: "#1d4ed8", name: "超音藍" },
  { body: "#f59e0b", visor: "#fffbeb", phone: "#b45309", name: "共振橘" },
  { body: "#8b5cf6", visor: "#f5f3ff", phone: "#6d28d9", name: "頻率紫" },
  { body: "#ec4899", visor: "#fdf2f8", phone: "#be185d", name: "振幅粉" },
  { body: "#06b6d4", visor: "#ecfeff", phone: "#0e7490", name: "回音青" },
  { body: "#ef4444", visor: "#fef2f2", phone: "#b91c1c", name: "音爆紅" },
  { body: "#84cc16", visor: "#f7fee7", phone: "#4d7c0f", name: "波長萊姆" },
];

function getRacerSvg(idx = 0, size = 40) {
  const p = RACER_PALETTES[idx % RACER_PALETTES.length];
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" class="inline-block shrink-0">
      <path d="M10 22 C10 11, 38 11, 38 22" stroke="${p.phone}" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="6" y="18" width="5" height="11" rx="2.5" fill="${p.phone}"/>
      <rect x="37" y="18" width="5" height="11" rx="2.5" fill="${p.phone}"/>
      <rect x="10" y="13" width="28" height="25" rx="12" fill="${p.body}"/>
      <rect x="14" y="18" width="20" height="10" rx="5" fill="${p.visor}"/>
      <circle cx="20" cy="23" r="2.3" fill="#0f172a"/>
      <circle cx="28" cy="23" r="2.3" fill="#0f172a"/>
      <rect x="15" y="38" width="6" height="5" rx="2.5" fill="${p.phone}"/>
      <rect x="27" y="38" width="6" height="5" rx="2.5" fill="${p.phone}"/>
    </svg>
  `;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}
