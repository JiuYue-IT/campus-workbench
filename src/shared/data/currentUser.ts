/**
 * 全站唯一登录学生身份（A/B/C/D 四个模块统一引用，杜绝姓名学号穿帮）
 */
export interface CurrentUser {
  readonly studentId: string;
  readonly name: string;
  readonly college: string;
  readonly major: string;
  readonly grade: string;
  readonly className: string;
  readonly campus: '主校区' | '南校区' | '东校区';
  readonly phone: string;
  readonly email: string;
  readonly maxCreditsPerTerm: number;
  readonly currentTerm: string;
}

export const CURRENT_USER: CurrentUser = {
  studentId: '2024001023',
  name: '林知行',
  college: '计算机与软件学院',
  major: '软件工程',
  grade: '2024级',
  className: '软工 2402 班',
  campus: '主校区',
  phone: '138-0512-4096',
  email: 'linzhixing@campus.edu.cn',
  maxCreditsPerTerm: 24,
  currentTerm: '2026-2027学年 第1学期',
};
