import { CampusName } from '../../shared/data/campusCatalog';
import { CURRENT_USER } from '../../shared/data/currentUser';

export interface OccupiedSlot {
  week: number;
  weekday: number; // 1–7
  slotId: string; // '1-2' | '3-4' | '5-6' | '7-8' | '9-10'
  reason: string;
}

export interface ClassroomItem {
  id: string;
  code: string;
  building: string;
  campus: CampusName;
  capacity: number;
  hasMultimedia: boolean;
  hasRecording: boolean;
  hasMic: boolean;
  equipmentTags: readonly string[];
  occupiedSlots: readonly OccupiedSlot[];
}

export type BookingStatus = 'pending' | 'approved' | 'withdrawn';

export interface ClassroomBookingRecord {
  id: string;
  voucherNo: string;
  classroomId: string;
  classroomCode: string;
  campus: CampusName;
  week: number;
  weekday: number;
  slotId: string;
  activityName: string;
  purpose: string;
  expectedCount: number;
  applicantName: string;
  applicantId: string;
  contactPhone: string;
  status: BookingStatus;
  submittedAt: string; // YYYY-MM-DD
}

/**
 * 成员 A 独立预置数据：3 个校区 × 6 间 = 18 间教室（含不同容量、多媒体配置及已被占时段）
 */
export const CLASSROOM_MOCK: readonly ClassroomItem[] = [
  // 主校区（6间）
  {
    id: 'cr-main-101',
    code: '致知楼 101',
    building: '致知楼',
    campus: '主校区',
    capacity: 120,
    hasMultimedia: true,
    hasRecording: true,
    hasMic: true,
    equipmentTags: ['双屏投影', '全自动录播', '无线扩音'],
    occupiedSlots: [
      { week: 10, weekday: 3, slotId: '5-6', reason: '学院教研例会已占用' },
      { week: 10, weekday: 5, slotId: '9-10', reason: '软件协会技术沙龙已占用' },
    ],
  },
  {
    id: 'cr-main-203',
    code: '致知楼 203',
    building: '致知楼',
    campus: '主校区',
    capacity: 60,
    hasMultimedia: true,
    hasRecording: false,
    hasMic: true,
    equipmentTags: ['高清投影', '无线话筒'],
    occupiedSlots: [
      { week: 10, weekday: 3, slotId: '7-8', reason: '《软件工程》课程答疑占用' },
    ],
  },
  {
    id: 'cr-main-305',
    code: '致知楼 305',
    building: '致知楼',
    campus: '主校区',
    capacity: 40,
    hasMultimedia: true,
    hasRecording: false,
    hasMic: false,
    equipmentTags: ['交互白板', '可移动研讨桌'],
    occupiedSlots: [],
  },
  {
    id: 'cr-main-408',
    code: '信息楼 408',
    building: '信息楼',
    campus: '主校区',
    capacity: 80,
    hasMultimedia: true,
    hasRecording: true,
    hasMic: true,
    equipmentTags: ['智慧黑板', '录播摄像头', '桌椅带插座'],
    occupiedSlots: [
      { week: 10, weekday: 3, slotId: '5-6', reason: 'ACM 校队集训已锁定' },
    ],
  },
  {
    id: 'cr-main-502',
    code: '信息楼 502',
    building: '信息楼',
    campus: '主校区',
    capacity: 30,
    hasMultimedia: false,
    hasRecording: false,
    hasMic: false,
    equipmentTags: ['常规研讨室', '普通白板'],
    occupiedSlots: [],
  },
  {
    id: 'cr-main-601',
    code: '明德堂 报告厅',
    building: '明德堂',
    campus: '主校区',
    capacity: 220,
    hasMultimedia: true,
    hasRecording: true,
    hasMic: true,
    equipmentTags: ['LED大屏', '专业音响', '同步录播'],
    occupiedSlots: [
      { week: 10, weekday: 4, slotId: '9-10', reason: '校级学术讲座已占用' },
    ],
  },

  // 南校区（6间）
  {
    id: 'cr-south-102',
    code: '博学楼 102',
    building: '博学楼',
    campus: '南校区',
    capacity: 100,
    hasMultimedia: true,
    hasRecording: false,
    hasMic: true,
    equipmentTags: ['高清投影', '无线话筒'],
    occupiedSlots: [
      { week: 10, weekday: 2, slotId: '7-8', reason: '南校区团委培训占用' },
    ],
  },
  {
    id: 'cr-south-204',
    code: '博学楼 204',
    building: '博学楼',
    campus: '南校区',
    capacity: 50,
    hasMultimedia: true,
    hasRecording: false,
    hasMic: false,
    equipmentTags: ['多媒体投影', '移动白板'],
    occupiedSlots: [],
  },
  {
    id: 'cr-south-306',
    code: '博学楼 306',
    building: '博学楼',
    campus: '南校区',
    capacity: 35,
    hasMultimedia: false,
    hasRecording: false,
    hasMic: false,
    equipmentTags: ['常规教室'],
    occupiedSlots: [],
  },
  {
    id: 'cr-south-401',
    code: '思源楼 401',
    building: '思源楼',
    campus: '南校区',
    capacity: 150,
    hasMultimedia: true,
    hasRecording: true,
    hasMic: true,
    equipmentTags: ['阶梯教室', '双投影', '全自动录播'],
    occupiedSlots: [
      { week: 10, weekday: 3, slotId: '9-10', reason: '经管学院辩论赛占用' },
    ],
  },
  {
    id: 'cr-south-410',
    code: '思源楼 410',
    building: '思源楼',
    campus: '南校区',
    capacity: 45,
    hasMultimedia: true,
    hasRecording: false,
    hasMic: true,
    equipmentTags: ['智慧研讨屏', '小组分屏投屏'],
    occupiedSlots: [],
  },
  {
    id: 'cr-south-505',
    code: '思源楼 505',
    building: '思源楼',
    campus: '南校区',
    capacity: 70,
    hasMultimedia: true,
    hasRecording: false,
    hasMic: true,
    equipmentTags: ['高清投影', '扩音系统'],
    occupiedSlots: [],
  },

  // 东校区（6间）
  {
    id: 'cr-east-105',
    code: '笃行楼 105',
    building: '笃行楼',
    campus: '东校区',
    capacity: 90,
    hasMultimedia: true,
    hasRecording: true,
    hasMic: true,
    equipmentTags: ['高清双屏', '录播系统'],
    occupiedSlots: [
      { week: 10, weekday: 1, slotId: '9-10', reason: '英语角主题活动占用' },
    ],
  },
  {
    id: 'cr-east-201',
    code: '笃行楼 201',
    building: '笃行楼',
    campus: '东校区',
    capacity: 55,
    hasMultimedia: true,
    hasRecording: false,
    hasMic: true,
    equipmentTags: ['多媒体投影', '无线话筒'],
    occupiedSlots: [],
  },
  {
    id: 'cr-east-209',
    code: '笃行楼 209',
    building: '笃行楼',
    campus: '东校区',
    capacity: 30,
    hasMultimedia: false,
    hasRecording: false,
    hasMic: false,
    equipmentTags: ['小组自习室', '常规黑板'],
    occupiedSlots: [],
  },
  {
    id: 'cr-east-302',
    code: '求是楼 302',
    building: '求是楼',
    campus: '东校区',
    capacity: 130,
    hasMultimedia: true,
    hasRecording: false,
    hasMic: true,
    equipmentTags: ['阶梯教室', '高流明投影'],
    occupiedSlots: [
      { week: 10, weekday: 3, slotId: '5-6', reason: '数学建模赛前宣讲占用' },
    ],
  },
  {
    id: 'cr-east-312',
    code: '求是楼 312',
    building: '求是楼',
    campus: '东校区',
    capacity: 65,
    hasMultimedia: true,
    hasRecording: true,
    hasMic: false,
    equipmentTags: ['智慧黑板', '录播摄像头'],
    occupiedSlots: [],
  },
  {
    id: 'cr-east-404',
    code: '求是楼 404',
    building: '求是楼',
    campus: '东校区',
    capacity: 40,
    hasMultimedia: true,
    hasRecording: false,
    hasMic: false,
    equipmentTags: ['可移动研讨桌', '高清电视投屏'],
    occupiedSlots: [],
  },
];

/**
 * 成员 A 个人预置 6 条历史借用记录（涵盖 待审批 / 已通过 / 已撤回）
 */
export const INITIAL_BOOKING_RECORDS: readonly ClassroomBookingRecord[] = [
  {
    id: 'bk-001',
    voucherNo: 'CR-202612-0101',
    classroomId: 'cr-main-203',
    classroomCode: '致知楼 203',
    campus: '主校区',
    week: 12,
    weekday: 3,
    slotId: '9-10',
    activityName: '《软件交互设计》小组原型评审会',
    purpose: '开展课程项目 Think-Aloud 用户可用性测试与界面讨论',
    expectedCount: 25,
    applicantName: CURRENT_USER.name,
    applicantId: CURRENT_USER.studentId,
    contactPhone: CURRENT_USER.phone,
    status: 'approved',
    submittedAt: '2026-12-18',
  },
  {
    id: 'bk-002',
    voucherNo: 'CR-202612-0102',
    classroomId: 'cr-main-408',
    classroomCode: '信息楼 408',
    campus: '主校区',
    week: 13,
    weekday: 5,
    slotId: '7-8',
    activityName: '软工 2402 班期中学业经验分享',
    purpose: '邀请高年级学长进行专业学习与竞赛准备经验交流',
    expectedCount: 58,
    applicantName: CURRENT_USER.name,
    applicantId: CURRENT_USER.studentId,
    contactPhone: CURRENT_USER.phone,
    status: 'approved',
    submittedAt: '2026-12-20',
  },
  {
    id: 'bk-003',
    voucherNo: 'CR-202612-0103',
    classroomId: 'cr-south-410',
    classroomCode: '思源楼 410',
    campus: '南校区',
    week: 14,
    weekday: 2,
    slotId: '9-10',
    activityName: '跨学院创新创业项目路演排练',
    purpose: '使用小组分屏投屏演练大创中期答辩 PPT',
    expectedCount: 32,
    applicantName: CURRENT_USER.name,
    applicantId: CURRENT_USER.studentId,
    contactPhone: CURRENT_USER.phone,
    status: 'pending',
    submittedAt: '2026-12-26',
  },
  {
    id: 'bk-004',
    voucherNo: 'CR-202612-0104',
    classroomId: 'cr-main-101',
    classroomCode: '致知楼 101',
    campus: '主校区',
    week: 15,
    weekday: 4,
    slotId: '9-10',
    activityName: '开源社区前端工程化工作坊',
    purpose: '面向大一大二同学开展 Git 与组件化开发入门讲座',
    expectedCount: 95,
    applicantName: CURRENT_USER.name,
    applicantId: CURRENT_USER.studentId,
    contactPhone: CURRENT_USER.phone,
    status: 'pending',
    submittedAt: '2026-12-28',
  },
  {
    id: 'bk-005',
    voucherNo: 'CR-202611-0088',
    classroomId: 'cr-east-201',
    classroomCode: '笃行楼 201',
    campus: '东校区',
    week: 9,
    weekday: 6,
    slotId: '3-4',
    activityName: '算法竞赛赛前模拟复盘',
    purpose: '原计划线下组织模拟题讲解，因改至线上会议已撤回',
    expectedCount: 40,
    applicantName: CURRENT_USER.name,
    applicantId: CURRENT_USER.studentId,
    contactPhone: CURRENT_USER.phone,
    status: 'withdrawn',
    submittedAt: '2026-11-24',
  },
  {
    id: 'bk-006',
    voucherNo: 'CR-202611-0092',
    classroomId: 'cr-main-305',
    classroomCode: '致知楼 305',
    campus: '主校区',
    week: 11,
    weekday: 1,
    slotId: '7-8',
    activityName: '班级辩论队内部热身赛',
    purpose: '开展院级新生杯辩论赛赛前内部攻防演练',
    expectedCount: 28,
    applicantName: CURRENT_USER.name,
    applicantId: CURRENT_USER.studentId,
    contactPhone: CURRENT_USER.phone,
    status: 'approved',
    submittedAt: '2026-12-03',
  },
];
