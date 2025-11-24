/**
 * 週管理のユーティリティ関数
 */

/**
 * 現在の週のキーを取得（年-週番号）
 * ISO 8601形式の週番号を使用
 */
export function getCurrentWeekKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const weekNumber = getWeekNumber(now);
  return `${year}-W${weekNumber.toString().padStart(2, '0')}`;
}

/**
 * ISO 8601形式の週番号を取得
 */
function getWeekNumber(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

/**
 * 週の開始日（月曜日）を取得
 */
export function getWeekStartDate(date: Date = new Date()): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // 月曜日を週の開始とする
  return new Date(d.setDate(diff));
}

/**
 * 週の終了日（日曜日）を取得
 */
export function getWeekEndDate(date: Date = new Date()): Date {
  const weekStart = getWeekStartDate(date);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6);
  return weekEnd;
}

/**
 * 週の情報を文字列で取得（表示用）
 */
export function getWeekInfoString(): string {
  const weekStart = getWeekStartDate();
  const weekEnd = getWeekEndDate();
  const monthStart = weekStart.getMonth() + 1;
  const monthEnd = weekEnd.getMonth() + 1;
  const dayStart = weekStart.getDate();
  const dayEnd = weekEnd.getDate();
  
  if (monthStart === monthEnd) {
    return `${monthStart}月${dayStart}日〜${dayEnd}日`;
  } else {
    return `${monthStart}月${dayStart}日〜${monthEnd}月${dayEnd}日`;
  }
}

/**
 * 週番号を取得（1-53）
 */
export function getWeekNumberForPrompt(): number {
  const now = new Date();
  return getWeekNumber(now);
}




