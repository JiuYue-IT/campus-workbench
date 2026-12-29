import { CURRENT_USER } from '../../shared/data/currentUser';

export type EquipmentCategory = '电子实验器材' | '摄影与多媒体' | '体育场馆器材' | '智能硬件套件';

export interface EquipmentItem {
  id: string;
  code: string;
  name: string;
  category: EquipmentCategory;
  location: string;
  totalStock: number;
  availableStock: number;
  unit: string;
  isFrequent?: boolean;
}

export type LoanStatus = 'pending_pickup' | 'in_use' | 'overdue' | 'returned';

export interface EquipmentLoanOrder {
  id: string;
  orderNo: string;
  borrowerId: string;
  borrowerName: string;
  borrowerPhone: string;
  equipmentId: string;
  equipmentName: string;
  quantity: number;
  borrowDate: string; // YYYY-MM-DD
  dueDate: string; // YYYY-MM-DD
  status: LoanStatus;
  overdueFee: number; // 0 或正数金额
  feeSettled: boolean;
}

export interface FrequentBorrower {
  studentId: string;
  name: string;
  phone: string;
}

/** 高频借用人置顶联想数据（首位为当前登录学生） */
export const FREQUENT_BORROWERS: readonly FrequentBorrower[] = [
  { studentId: CURRENT_USER.studentId, name: CURRENT_USER.name, phone: CURRENT_USER.phone },
  { studentId: '2024001058', name: '陈思远', phone: '139-2218-6604' },
  { studentId: '2024001091', name: '周予安', phone: '150-8834-1290' },
  { studentId: '2023002114', name: '许嘉禾', phone: '186-0192-7745' },
];

/**
 * 成员 C 独立预置数据：15 类实验/体育器材及实时库存
 */
export const EQUIPMENT_MOCK: readonly EquipmentItem[] = [
  { id: 'eq-01', code: 'LAB-OSC-01', name: '数字存储示波器 (100MHz)', category: '电子实验器材', location: '电工电子实验中心 302', totalStock: 12, availableStock: 5, unit: '台', isFrequent: true },
  { id: 'eq-02', code: 'HW-RPI-05', name: '树莓派 5 开发套件 (8GB)', category: '智能硬件套件', location: '软件创新实验室 405', totalStock: 20, availableStock: 9, unit: '套', isFrequent: true },
  { id: 'eq-03', code: 'MED-CAM-03', name: '全画幅单反相机 (含24-70镜头)', category: '摄影与多媒体', location: '融媒体器材室 108', totalStock: 6, availableStock: 2, unit: '套', isFrequent: true },
  { id: 'eq-04', code: 'SPT-BAD-04', name: '专业碳素羽毛球拍 (双拍含筒)', category: '体育场馆器材', location: '综合体育馆器材窗', totalStock: 30, availableStock: 14, unit: '副', isFrequent: true },
  { id: 'eq-05', code: 'LAB-DMM-05', name: '高精度数字万用表', category: '电子实验器材', location: '电工电子实验中心 302', totalStock: 25, availableStock: 18, unit: '台' },
  { id: 'eq-06', code: 'LAB-LA-06', name: '16通道 USB 逻辑分析仪', category: '电子实验器材', location: '电工电子实验中心 305', totalStock: 10, availableStock: 4, unit: '台' },
  { id: 'eq-07', code: 'HW-STM-07', name: 'STM32 嵌入式综合实验箱', category: '智能硬件套件', location: '物联网实验室 501', totalStock: 18, availableStock: 7, unit: '箱' },
  { id: 'eq-08', code: 'HW-VR-08', name: '一体式 VR 交互评测头显', category: '智能硬件套件', location: '人机交互实验室 208', totalStock: 5, availableStock: 2, unit: '台' },
  { id: 'eq-09', code: 'MED-MIC-09', name: '一拖二无线领夹麦克风', category: '摄影与多媒体', location: '融媒体器材室 108', totalStock: 14, availableStock: 6, unit: '套' },
  { id: 'eq-10', code: 'MED-TRI-10', name: '碳纤维液压录像三脚架', category: '摄影与多媒体', location: '融媒体器材室 108', totalStock: 10, availableStock: 5, unit: '架' },
  { id: 'eq-11', code: 'HW-ARM-11', name: '桌面六轴教学机械臂', category: '智能硬件套件', location: '机器人实验室 112', totalStock: 4, availableStock: 1, unit: '台' },
  { id: 'eq-12', code: 'LAB-PWR-12', name: '双路可调直流稳压电源', category: '电子实验器材', location: '电工电子实验中心 302', totalStock: 16, availableStock: 11, unit: '台' },
  { id: 'eq-13', code: 'SPT-BSK-13', name: '室内比赛标准 7 号篮球', category: '体育场馆器材', location: '综合体育馆器材窗', totalStock: 24, availableStock: 15, unit: '个' },
  { id: 'eq-14', code: 'SPT-TT-14', name: '双鱼比赛级乒乓球拍套装', category: '体育场馆器材', location: '综合体育馆器材窗', totalStock: 20, availableStock: 12, unit: '套' },
  { id: 'eq-15', code: 'MED-PRJ-15', name: '便携式激光翻页器与投影转接头', category: '摄影与多媒体', location: '融媒体器材室 108', totalStock: 15, availableStock: 8, unit: '套' },
];

/**
 * 成员 C 预置 10 条工单（涵盖 待领取 / 使用中 / 已逾期 / 已归还）
 */
export const INITIAL_LOAN_ORDERS: readonly EquipmentLoanOrder[] = [
  {
    id: 'ord-01',
    orderNo: 'EQ-202612-001',
    borrowerId: CURRENT_USER.studentId,
    borrowerName: CURRENT_USER.name,
    borrowerPhone: CURRENT_USER.phone,
    equipmentId: 'eq-02',
    equipmentName: '树莓派 5 开发套件 (8GB)',
    quantity: 1,
    borrowDate: '2026-12-22',
    dueDate: '2026-12-31',
    status: 'in_use',
    overdueFee: 0,
    feeSettled: true,
  },
  {
    id: 'ord-02',
    orderNo: 'EQ-202612-002',
    borrowerId: '2024001058',
    borrowerName: '陈思远',
    borrowerPhone: '139-2218-6604',
    equipmentId: 'eq-01',
    equipmentName: '数字存储示波器 (100MHz)',
    quantity: 1,
    borrowDate: '2026-12-15',
    dueDate: '2026-12-25',
    status: 'overdue',
    overdueFee: 20,
    feeSettled: false,
  },
  {
    id: 'ord-03',
    orderNo: 'EQ-202612-003',
    borrowerId: '2024001091',
    borrowerName: '周予安',
    borrowerPhone: '150-8834-1290',
    equipmentId: 'eq-03',
    equipmentName: '全画幅单反相机 (含24-70镜头)',
    quantity: 1,
    borrowDate: '2026-12-26',
    dueDate: '2027-01-02',
    status: 'in_use',
    overdueFee: 0,
    feeSettled: true,
  },
  {
    id: 'ord-04',
    orderNo: 'EQ-202612-004',
    borrowerId: CURRENT_USER.studentId,
    borrowerName: CURRENT_USER.name,
    borrowerPhone: CURRENT_USER.phone,
    equipmentId: 'eq-09',
    equipmentName: '一拖二无线领夹麦克风',
    quantity: 1,
    borrowDate: '2026-12-28',
    dueDate: '2027-01-04',
    status: 'pending_pickup',
    overdueFee: 0,
    feeSettled: true,
  },
  {
    id: 'ord-05',
    orderNo: 'EQ-202612-005',
    borrowerId: '2023002114',
    borrowerName: '许嘉禾',
    borrowerPhone: '186-0192-7745',
    equipmentId: 'eq-08',
    equipmentName: '一体式 VR 交互评测头显',
    quantity: 1,
    borrowDate: '2026-12-16',
    dueDate: '2026-12-26',
    status: 'overdue',
    overdueFee: 15,
    feeSettled: false,
  },
  {
    id: 'ord-06',
    orderNo: 'EQ-202612-006',
    borrowerId: '2024001058',
    borrowerName: '陈思远',
    borrowerPhone: '139-2218-6604',
    equipmentId: 'eq-04',
    equipmentName: '专业碳素羽毛球拍 (双拍含筒)',
    quantity: 2,
    borrowDate: '2026-12-27',
    dueDate: '2026-12-30',
    status: 'in_use',
    overdueFee: 0,
    feeSettled: true,
  },
  {
    id: 'ord-07',
    orderNo: 'EQ-202612-007',
    borrowerId: '2024001120',
    borrowerName: '沈知微',
    borrowerPhone: '137-5540-9011',
    equipmentId: 'eq-06',
    equipmentName: '16通道 USB 逻辑分析仪',
    quantity: 1,
    borrowDate: '2026-12-24',
    dueDate: '2027-01-01',
    status: 'in_use',
    overdueFee: 0,
    feeSettled: true,
  },
  {
    id: 'ord-08',
    orderNo: 'EQ-202612-008',
    borrowerId: '2024001091',
    borrowerName: '周予安',
    borrowerPhone: '150-8834-1290',
    equipmentId: 'eq-10',
    equipmentName: '碳纤维液压录像三脚架',
    quantity: 1,
    borrowDate: '2026-12-29',
    dueDate: '2027-01-03',
    status: 'pending_pickup',
    overdueFee: 0,
    feeSettled: true,
  },
  {
    id: 'ord-09',
    orderNo: 'EQ-202611-088',
    borrowerId: CURRENT_USER.studentId,
    borrowerName: CURRENT_USER.name,
    borrowerPhone: CURRENT_USER.phone,
    equipmentId: 'eq-05',
    equipmentName: '高精度数字万用表',
    quantity: 1,
    borrowDate: '2026-11-18',
    dueDate: '2026-11-25',
    status: 'returned',
    overdueFee: 0,
    feeSettled: true,
  },
  {
    id: 'ord-10',
    orderNo: 'EQ-202611-094',
    borrowerId: '2023002114',
    borrowerName: '许嘉禾',
    borrowerPhone: '186-0192-7745',
    equipmentId: 'eq-13',
    equipmentName: '室内比赛标准 7 号篮球',
    quantity: 2,
    borrowDate: '2026-11-28',
    dueDate: '2026-12-01',
    status: 'returned',
    overdueFee: 0,
    feeSettled: true,
  },
];
