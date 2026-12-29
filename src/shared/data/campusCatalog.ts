/**
 * 全站公共校园维度目录（A/B/C/D 共享同一口径，确保一致性 H4）
 */

export const CAMPUSES = ['主校区', '南校区', '东校区'] as const;
export type CampusName = (typeof CAMPUSES)[number];

export const COLLEGES = [
  '计算机与软件学院',
  '电子信息工程学院',
  '数学与统计学院',
  '经济管理学院',
  '外国语学院',
  '体育与通识教育中心',
] as const;
export type CollegeName = (typeof COLLEGES)[number];

export const SEMESTERS = [
  '2024-2025学年 第1学期',
  '2024-2025学年 第2学期',
  '2025-2026学年 第1学期',
  '2025-2026学年 第2学期',
] as const;
export type SemesterName = (typeof SEMESTERS)[number];

export const WEEKDAYS = [
  { value: 1, label: '周一', short: '一' },
  { value: 2, label: '周二', short: '二' },
  { value: 3, label: '周三', short: '三' },
  { value: 4, label: '周四', short: '四' },
  { value: 5, label: '周五', short: '五' },
  { value: 6, label: '周六', short: '六' },
  { value: 7, label: '周日', short: '日' },
] as const;

export interface SectionSlot {
  readonly id: string;
  readonly label: string;
  readonly rangeText: string;
  readonly startSection: number;
  readonly endSection: number;
}

export const SECTION_SLOTS: readonly SectionSlot[] = [
  { id: '1-2', label: '第 1–2 节', rangeText: '08:00–09:40', startSection: 1, endSection: 2 },
  { id: '3-4', label: '第 3–4 节', rangeText: '10:00–11:40', startSection: 3, endSection: 4 },
  { id: '5-6', label: '第 5–6 节', rangeText: '14:00–15:40', startSection: 5, endSection: 6 },
  { id: '7-8', label: '第 7–8 节', rangeText: '16:00–17:40', startSection: 7, endSection: 8 },
  { id: '9-10', label: '第 9–10 节', rangeText: '19:00–20:40', startSection: 9, endSection: 10 },
];

export const TOTAL_WEEKS = 18;
export const WEEK_OPTIONS = Array.from({ length: TOTAL_WEEKS }, (_, idx) => idx + 1);
