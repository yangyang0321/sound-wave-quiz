// =========================================================================
// 【物理聲波 · 四組走格子骰子賽】共用設定檔（老師端與同學端共用）
// 未來要修改題目、正確答案或過關人數門檻，都直接改這裡即可！
// =========================================================================
const CONFIG = {
  // 遊戲核心規則
  REQUIRED_CORRECT: 4,   // 每組每題至少需要幾人答對，才會出現骰子
  DEFAULT_MINUTES: 7,    // 預設遊戲倒數分鐘數（7 分鐘）

  // 免帳號即時同步頻道
  BROKER_URL: "wss://broker.emqx.io:8084/mqtt",
  TOPIC_STATE: "tw-physics-quiz/yangyang0321-abcd-dice-v1/state",
  TOPIC_ACTION: "tw-physics-quiz/yangyang0321-abcd-dice-v1/action",

  // 四個組別（每組一顆不同顏色的棋子）
  TEAMS: {
    A: { name: "A組", color: "#ef4444", bgLight: "#fef2f2", border: "#fecaca", textDark: "#991b1b" },
    B: { name: "B組", color: "#3b82f6", bgLight: "#eff6ff", border: "#bfdbfe", textDark: "#1e40af" },
    C: { name: "C組", color: "#10b981", bgLight: "#ecfdf5", border: "#a7f3d0", textDark: "#065f46" },
    D: { name: "D組", color: "#f59e0b", bgLight: "#fffbeb", border: "#fde68a", textDark: "#92400e" },
  },

  // 題目清單（無終點模式：若在 7 分鐘內全部答完，會自動從第 1 題循環繼續挑戰）
  QUESTIONS: [
    { id: 1, title: "第 1 題（測試題：請選擇 A / B / C / D）", answer: "A" },
    { id: 2, title: "第 2 題（測試題：請選擇 A / B / C / D）", answer: "B" },
    { id: 3, title: "第 3 題（測試題：請選擇 A / B / C / D）", answer: "C" },
    { id: 4, title: "第 4 題（測試題：請選擇 A / B / C / D）", answer: "D" },
    { id: 5, title: "第 5 題（測試題：請選擇 A / B / C / D）", answer: "A" },
    { id: 6, title: "第 6 題（測試題：請選擇 A / B / C / D）", answer: "B" },
    { id: 7, title: "第 7 題（測試題：請選擇 A / B / C / D）", answer: "C" },
    { id: 8, title: "第 8 題（測試題：請選擇 A / B / C / D）", answer: "D" },
    { id: 9, title: "第 9 題（測試題：請選擇 A / B / C / D）", answer: "A" },
    { id: 10, title: "第 10 題（測試題：請選擇 A / B / C / D）", answer: "B" },
  ]
};

// 產生各組專屬顏色棋子 SVG
function getTeamPawnSvg(teamId, size = 38) {
  const t = CONFIG.TEAMS[teamId] || { name: teamId, color: "#64748b" };
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" class="inline-block shrink-0">
      <ellipse cx="24" cy="43" rx="13" ry="3.5" fill="#0f172a" opacity="0.2"/>
      <rect x="11" y="35" width="26" height="7" rx="3.5" fill="${t.color}"/>
      <path d="M14 36 C14 23, 34 23, 34 36 Z" fill="${t.color}"/>
      <circle cx="24" cy="16" r="10.5" fill="${t.color}"/>
      <circle cx="24" cy="16" r="7.5" fill="white" opacity="0.9"/>
      <text x="24" y="20" text-anchor="middle" font-size="11" font-weight="900" fill="${t.color}">${teamId}</text>
    </svg>
  `;
}

// 產生骰子點數圖示 (1~6)
function getDiceSvg(num = 1, size = 56) {
  const dotsMap = {
    1: [[24, 24]],
    2: [[15, 15], [33, 33]],
    3: [[15, 15], [24, 24], [33, 33]],
    4: [[15, 15], [33, 15], [15, 33], [33, 33]],
    5: [[15, 15], [33, 15], [24, 24], [15, 33], [33, 33]],
    6: [[15, 14], [33, 14], [15, 24], [33, 24], [15, 34], [33, 34]],
  };
  const dots = dotsMap[num] || dotsMap[1];
  const circles = dots.map(([cx, cy]) =>
    `<circle cx="${cx}" cy="${cy}" r="3.6" fill="${num === 1 || num === 4 ? '#ef4444' : '#1e293b'}"/>`
  ).join("");

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" class="inline-block shrink-0">
      <rect x="4" y="4" width="40" height="40" rx="10" fill="white" stroke="#cbd5e1" stroke-width="3"/>
      ${circles}
    </svg>
  `;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}
