import { SemesterName } from '../../shared/data/campusCatalog';
import { CURRENT_USER } from '../../shared/data/currentUser';

export type TranscriptCourseType = '专业必修' | '专业选修' | '通识必修' | '通识选修';

export interface GradeRecord {
  id: string;
  semester: SemesterName;
  courseCode: string;
  courseName: string;
  courseType: TranscriptCourseType;
  credits: number;
  score: number; // 0–100
}

export interface GraduationRule {
  readonly requiredTotalCredits: number;
  readonly requiredMajorCoreCredits: number;
  readonly requiredMajorElectiveCredits: number;
  readonly requiredGeneralCredits: number;
  readonly minGpaForDegree: number;
}

export const GRADUATION_RULES: GraduationRule = {
  requiredTotalCredits: 160,
  requiredMajorCoreCredits: 72,
  requiredMajorElectiveCredits: 28,
  requiredGeneralCredits: 60,
  minGpaForDegree: 2.0,
};

/** 通用 4.0 绩点换算函数（供中心 Model 统一调用） */
export function scoreToGradePoint(score: number): number {
  if (score < 60) return 0;
  return Number(Math.min(4.0, Math.max(1.0, (score - 50) / 10)).toFixed(2));
}

/**
 * 成员 D 独立预置数据：4 个学期共 26 门课程成绩与学分
 * 专门包含 1 门挂科（54 分）与 1 门低分预警（63 分），用于触发非单维预警与 GPA 重修试算
 */
export const TRANSCRIPT_MOCK: readonly GradeRecord[] = [
  // === 第 1 学期（7 门）===
  { id: 'gr-01', semester: '2024-2025学年 第1学期', courseCode: 'MA101', courseName: '高等数学 A (上)', courseType: '通识必修', credits: 5, score: 86 },
  { id: 'gr-02', semester: '2024-2025学年 第1学期', courseCode: 'CS101', courseName: '程序设计基础 (C++)', courseType: '专业必修', credits: 4, score: 93 },
  { id: 'gr-03', semester: '2024-2025学年 第1学期', courseCode: 'MA103', courseName: '线性代数', courseType: '通识必修', credits: 3, score: 82 },
  { id: 'gr-04', semester: '2024-2025学年 第1学期', courseCode: 'FL101', courseName: '大学英语 (一)', courseType: '通识必修', credits: 3, score: 88 },
  { id: 'gr-05', semester: '2024-2025学年 第1学期', courseCode: 'SE100', courseName: '软件工程专业导论', courseType: '专业必修', credits: 2, score: 91 },
  { id: 'gr-06', semester: '2024-2025学年 第1学期', courseCode: 'PE101', courseName: '大学体育 (一)', courseType: '通识必修', credits: 1, score: 85 },
  { id: 'gr-07', semester: '2024-2025学年 第1学期', courseCode: 'GE102', courseName: '中外艺术赏析', courseType: '通识选修', credits: 2, score: 90 },

  // === 第 2 学期（7 门，含 1 门低分预警 63 分）===
  { id: 'gr-08', semester: '2024-2025学年 第2学期', courseCode: 'MA102', courseName: '高等数学 A (下)', courseType: '通识必修', credits: 5, score: 79 },
  { id: 'gr-09', semester: '2024-2025学年 第2学期', courseCode: 'CS104', courseName: '面向对象程序设计 (Java)', courseType: '专业必修', credits: 4, score: 92 },
  { id: 'gr-10', semester: '2024-2025学年 第2学期', courseCode: 'CS108', courseName: '离散数学', courseType: '专业必修', credits: 3.5, score: 63 }, // 低分预警
  { id: 'gr-11', semester: '2024-2025学年 第2学期', courseCode: 'PH101', courseName: '大学物理 (上)', courseType: '通识必修', credits: 3.5, score: 74 },
  { id: 'gr-12', semester: '2024-2025学年 第2学期', courseCode: 'FL102', courseName: '大学英语 (二)', courseType: '通识必修', credits: 3, score: 87 },
  { id: 'gr-13', semester: '2024-2025学年 第2学期', courseCode: 'PE102', courseName: '大学体育 (二)', courseType: '通识必修', credits: 1, score: 84 },
  { id: 'gr-14', semester: '2024-2025学年 第2学期', courseCode: 'GE115', courseName: '认知心理学与界面直觉', courseType: '通识选修', credits: 2, score: 94 },

  // === 第 3 学期（6 门，含 1 门挂科 54 分）===
  { id: 'gr-15', semester: '2025-2026学年 第1学期', courseCode: 'SE201', courseName: '数据结构与算法', courseType: '专业必修', credits: 4, score: 89 },
  { id: 'gr-16', semester: '2025-2026学年 第1学期', courseCode: 'CS203', courseName: '数字逻辑电路', courseType: '专业必修', credits: 3, score: 54 }, // 挂科预警
  { id: 'gr-17', semester: '2025-2026学年 第1学期', courseCode: 'MA202', courseName: '概率论与数理统计', courseType: '通识必修', credits: 3, score: 81 },
  { id: 'gr-18', semester: '2025-2026学年 第1学期', courseCode: 'SE207', courseName: 'Web 前端开发技术', courseType: '专业选修', credits: 3, score: 95 },
  { id: 'gr-19', semester: '2025-2026学年 第1学期', courseCode: 'PH102', courseName: '大学物理实验', courseType: '通识必修', credits: 1.5, score: 83 },
  { id: 'gr-20', semester: '2025-2026学年 第1学期', courseCode: 'GE121', courseName: '工程伦理与法律基础', courseType: '通识选修', credits: 2, score: 88 },

  // === 第 4 学期（6 门）===
  { id: 'gr-21', semester: '2025-2026学年 第2学期', courseCode: 'CS210', courseName: '计算机组成原理', courseType: '专业必修', credits: 4, score: 84 },
  { id: 'gr-22', semester: '2025-2026学年 第2学期', courseCode: 'SE212', courseName: '软件需求与体系结构', courseType: '专业必修', credits: 3, score: 90 },
  { id: 'gr-23', semester: '2025-2026学年 第2学期', courseCode: 'CS220', courseName: '数据库系统原理', courseType: '专业必修', credits: 3.5, score: 86 },
  { id: 'gr-24', semester: '2025-2026学年 第2学期', courseCode: 'SE226', courseName: '人机交互与可用性工程', courseType: '专业选修', credits: 2.5, score: 96 },
  { id: 'gr-25', semester: '2025-2026学年 第2学期', courseCode: 'CS228', courseName: '计算机网络基础', courseType: '专业必修', credits: 3.5, score: 80 },
  { id: 'gr-26', semester: '2025-2026学年 第2学期', courseCode: 'GE130', courseName: '科学写作与演讲表达', courseType: '通识选修', credits: 2, score: 91 },
];

export type CertificateProductId = 'cn-transcript' | 'en-transcript' | 'enrollment-cert' | 'cet-proof';

export interface CertificateProduct {
  id: CertificateProductId;
  title: string;
  subtitle: string;
  tag: string;
  recommended?: boolean;
  electronicFee: number;
  paperUnitFee: number;
  turnaroundText: string;
}

/** Tab 2 卡片式平铺外显证明选项（视觉放大高亮主推项） */
export const CERTIFICATE_PRODUCTS: readonly CertificateProduct[] = [
  {
    id: 'cn-transcript',
    title: '中文电子成绩单',
    subtitle: '含教务处可验真电子签章，保研/实习/奖学金通用',
    tag: '免费即时出件 · 主推',
    recommended: true,
    electronicFee: 0,
    paperUnitFee: 10,
    turnaroundText: '电子版 10 秒出件 / 纸质版当日自取',
  },
  {
    id: 'en-transcript',
    title: '英文标准成绩单',
    subtitle: '附 4.0 GPA 对照说明，适配海外交换与留学申请',
    tag: '双语标准排版',
    electronicFee: 0,
    paperUnitFee: 15,
    turnaroundText: '电子版即时生成 / 纸质版 1 个工作日',
  },
  {
    id: 'enrollment-cert',
    title: '本科生在读证明',
    subtitle: '含学籍状态、预计毕业年份与院系信息核验码',
    tag: '学籍核验专用',
    electronicFee: 0,
    paperUnitFee: 5,
    turnaroundText: '电子版免费即时出件',
  },
  {
    id: 'cet-proof',
    title: '英语四六级成绩佐证',
    subtitle: '教务系统校内成绩备案证明（替代遗失纸质报告单）',
    tag: '外语等级佐证',
    electronicFee: 0,
    paperUnitFee: 8,
    turnaroundText: '电子版即时出件',
  },
];

export type CertOrderStatus = 'issued' | 'paid_processing' | 'pending_payment';

export interface CertificateOrderRecord {
  id: string;
  certNo: string;
  productId: CertificateProductId;
  productTitle: string;
  deliveryType: '电子邮箱发送' | '教务窗口纸质自取';
  copies: number;
  recipientEmail?: string;
  amount: number;
  status: CertOrderStatus;
  createdAt: string; // YYYY-MM-DD
  applicantName: string;
  applicantId: string;
}

/** 成员 D 预置 4 条历史证明申请记录 */
export const INITIAL_CERTIFICATE_ORDERS: readonly CertificateOrderRecord[] = [
  {
    id: 'cert-01',
    certNo: 'CERT-202612-8801',
    productId: 'cn-transcript',
    productTitle: '中文电子成绩单',
    deliveryType: '电子邮箱发送',
    copies: 1,
    recipientEmail: CURRENT_USER.email,
    amount: 0,
    status: 'issued',
    createdAt: '2026-12-10',
    applicantName: CURRENT_USER.name,
    applicantId: CURRENT_USER.studentId,
  },
  {
    id: 'cert-02',
    certNo: 'CERT-202612-8802',
    productId: 'enrollment-cert',
    productTitle: '本科生在读证明',
    deliveryType: '电子邮箱发送',
    copies: 1,
    recipientEmail: CURRENT_USER.email,
    amount: 0,
    status: 'issued',
    createdAt: '2026-12-16',
    applicantName: CURRENT_USER.name,
    applicantId: CURRENT_USER.studentId,
  },
  {
    id: 'cert-03',
    certNo: 'CERT-202612-8803',
    productId: 'en-transcript',
    productTitle: '英文标准成绩单',
    deliveryType: '教务窗口纸质自取',
    copies: 2,
    amount: 30,
    status: 'issued',
    createdAt: '2026-12-21',
    applicantName: CURRENT_USER.name,
    applicantId: CURRENT_USER.studentId,
  },
  {
    id: 'cert-04',
    certNo: 'CERT-202612-8804',
    productId: 'cet-proof',
    productTitle: '英语四六级成绩佐证',
    deliveryType: '教务窗口纸质自取',
    copies: 1,
    amount: 8,
    status: 'paid_processing',
    createdAt: '2026-12-27',
    applicantName: CURRENT_USER.name,
    applicantId: CURRENT_USER.studentId,
  },
];
