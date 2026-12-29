/**
 * 队内 7 维一致性核心字典：
 * 1. 模块元数据（4人独立入口）
 * 2. 唯一动作词表（严禁混用 关闭/取消/返回/退出）
 * 3. 全局快捷键映射表（规避系统与输入法冲突）
 * 4. H10 任务导向可搜索帮助 FAQ 初始集（各成员可扩展）
 */

export type ModuleId = 'classroom' | 'courses' | 'equipment' | 'transcript';

export interface ModuleMeta {
  readonly id: ModuleId;
  readonly owner: '成员 A' | '成员 B' | '成员 C' | '成员 D';
  readonly title: string;
  readonly shortTitle: string;
  readonly subtitle: string;
  readonly shortcut: string;
}

export const MODULES: readonly ModuleMeta[] = [
  {
    id: 'classroom',
    owner: '成员 A',
    title: '教室借用申请与记录',
    shortTitle: '教室借用',
    subtitle: '3步向导申请 · 冲突识别 · 凭证管理',
    shortcut: 'Alt+1',
  },
  {
    id: 'courses',
    owner: '成员 B',
    title: '智能选课与周课表',
    shortTitle: '智能选课',
    subtitle: '冲突预警 · 双模式防错 · 撤回恢复',
    shortcut: 'Alt+2',
  },
  {
    id: 'equipment',
    owner: '成员 C',
    title: '实验与场馆器材借还',
    shortTitle: '器材借还',
    subtitle: '纯键盘录入 · 分层校验 · 批量结算',
    shortcut: 'Alt+3',
  },
  {
    id: 'transcript',
    owner: '成员 D',
    title: '成绩分析与证明办理',
    shortTitle: '成绩证明',
    subtitle: 'GPA试算 · 卡片出证 · 关怀阅读',
    shortcut: 'Alt+4',
  },
];

/**
 * 唯一动作词表（全队统一引用，严禁近义词混用）
 */
export const ACTION_TERMS = {
  CLOSE: '关闭', // 仅用于关闭弹窗、抽屉、预览面板
  CANCEL: '取消', // 仅用于放弃当前未提交修改或中止向导/对话框
  BACK: '返回', // 仅用于回到向导上一步或上一级列表
  EXIT: '退出', // 仅用于退出账号或退出当前特殊编辑/试算模式
  SUBMIT: '提交',
  RESET: '重置',
  UNDO: '撤回',
  RETRY: '重试',
  DELETE: '删除',
} as const;

export interface ShortcutGuideItem {
  readonly keys: string;
  readonly scope: string;
  readonly description: string;
}

export const GLOBAL_SHORTCUTS: readonly ShortcutGuideItem[] = [
  { keys: 'F1', scope: '全局', description: '打开或关闭任务型帮助中心' },
  { keys: 'Esc', scope: '全局', description: '关闭当前弹窗、抽屉或取消临时面板' },
  { keys: 'Ctrl + Z', scope: '全局（有撤回条时）', description: '一键撤回刚刚执行的可逆操作（如退课）' },
  { keys: 'Alt + 1 ~ 4', scope: '全局', description: '在 4 个业务工作台间快速切换' },
  { keys: 'Tab / Shift+Tab', scope: '表单与弹窗', description: '按视觉顺序切换焦点（自动跳过只读提示区）' },
  { keys: 'J / K 或 ← / →', scope: '智能选课（非输入态）', description: '切换第 1–18 周周课表视图' },
  { keys: 'Alt + S / Alt + R', scope: '器材借还录入台', description: '无鼠标快捷提交登记 / 重置录入表单' },
];

export interface HelpFaqItem {
  readonly id: string;
  readonly moduleId: ModuleId | 'global';
  readonly taskTitle: string;
  readonly keywords: readonly string[];
  readonly summary: string;
  readonly steps: readonly string[];
  readonly targetLabel?: string;
}

/**
 * H10 随时可得、易检索、按用户任务组织的初始帮助条目
 * 每位成员可以在自己模块挂载时通过 registerHelpItems 动态追加更细条目
 */
export const INITIAL_HELP_FAQS: readonly HelpFaqItem[] = [
  {
    id: 'faq-a-book',
    moduleId: 'classroom',
    taskTitle: '如何快速借用一间不冲突的教室？',
    keywords: ['教室', '借用', '冲突', '多媒体', '向导', '步骤'],
    summary: '通过 3 步式向导先选条件，系统会自动筛除或灰显冲突与超容教室，避免提交后被打回。',
    steps: [
      '在“选条件”步骤选择校区、周次、星期、节次及预计人数。',
      '在“选教室”步骤挑选状态为“可借用”的教室（冲突教室会原位灰显并标注原因）。',
      '核对顶部已选摘要，填写活动用途后点击“提交”，等待分步校验完成即可。',
    ],
    targetLabel: '前往教室借用工作台',
  },
  {
    id: 'faq-a-cancel',
    moduleId: 'classroom',
    taskTitle: '如何安全取消已通过的教室借用申请？',
    keywords: ['取消', '撤回', '教室', '记录', '凭证', '误删'],
    summary: '在“我的借用记录”中可查看凭证详情，取消高危操作时弹窗默认焦点锁定在“保留申请”防误删。',
    steps: [
      '切换至教室借用模块的“我的借用记录”视图，可按审批状态筛选。',
      '点击目标记录行的“取消申请”，仔细阅读弹窗后果说明。',
      '确认无误后手动切换焦点至“确认取消”完成操作。',
    ],
    targetLabel: '前往教室借用工作台',
  },
  {
    id: 'faq-b-drop-undo',
    moduleId: 'courses',
    taskTitle: '不小心退选了课程，怎么在 5 秒内恢复？',
    keywords: ['选课', '退课', '撤回', 'undo', 'ctrl+z', '模式', '课表'],
    summary: '编辑退课模式带有醒目警示横幅防止误操作，退课后不弹烦人确认框，而是提供 5 秒撤回条。',
    steps: [
      '先切换至“编辑退课模式”（顶栏会出现醒目警示横幅）。',
      '退选课程后，页面底部立即弹出 5 秒倒计时撤回条。',
      '点击“撤回”按钮或直接按键盘 Ctrl+Z，即可无损恢复原课表。',
    ],
    targetLabel: '前往智能选课工作台',
  },
  {
    id: 'faq-b-week-nav',
    moduleId: 'courses',
    taskTitle: '如何快速查看不同周次课表或按空白时段找课？',
    keywords: ['周次', '快捷键', '课表', '空档', '反向筛选', '冲突'],
    summary: '支持 J / K 或左右方向键切换第 1–18 周（输入框打字时自动屏蔽防冲突），并支持点击空白格子找课。',
    steps: [
      '确保光标不在搜索输入框中，按 J/K 或 ←/→ 即可快速切换教学周。',
      '在编辑模式下点击周课表任意空白节次，左侧选课池将自动筛出该时段无冲突课程。',
    ],
    targetLabel: '前往智能选课工作台',
  },
  {
    id: 'faq-c-keyboard',
    moduleId: 'equipment',
    taskTitle: '如何不碰鼠标快速完成实验器材借用登记？',
    keywords: ['器材', '借还', '键盘', 'tab', '快捷键', '电话', '库存'],
    summary: '录入台已规划连续 Tab 焦点链路并跳过只读提示区，电话号码支持空格与破折号宽容输入。',
    steps: [
      '使用 Tab / Shift+Tab 依次在学号、姓名、电话、器材与数量微调器间切换。',
      '电话栏可直接输入带空格、破折号或全角数字，系统会自动清洗识别。',
      '核对无误后直接按 Alt+S 提交登记，或按 Alt+R 重置表单。',
    ],
    targetLabel: '前往器材借还工作台',
  },
  {
    id: 'faq-c-batch',
    moduleId: 'equipment',
    taskTitle: '如何批量归还多件器材或处理逾期缴费？',
    keywords: ['归还', '批量', '续借', '逾期', '缴费', '工单'],
    summary: '工单管理台支持单条行内就地操作与勾选后顶部批量归还双轨模式。',
    steps: [
      '切换至“在借工单管理”页签，可按关键词或状态标签快速过滤。',
      '单条处理可直接点击行尾的“归还 / 续借 3 天 / 逾期缴费”。',
      '批量归还请勾选多条在借工单后，点击顶部“一键批量归还选中项”。',
    ],
    targetLabel: '前往器材借还工作台',
  },
  {
    id: 'faq-d-gpa',
    moduleId: 'transcript',
    taskTitle: '使用“GPA 试算模式”会修改我的真实成绩单吗？',
    keywords: ['成绩', 'gpa', '试算', '重修', '学分', '真实成绩'],
    summary: '不会。GPA 试算模式仅在内存中进行临时模拟，并同时对照展示真实 GPA 与试算 GPA。',
    steps: [
      '在“成绩查询与 GPA 试算”页签开启试算模式，可调整重修预估分或新增预估课程。',
      '顶部卡片会通过中心 Model 实时联动重算试算 GPA 与毕业学分缺口。',
      '点击“重置试算”或退出试算模式，即可立刻还原真实成绩视图。',
    ],
    targetLabel: '前往成绩与证明中心',
  },
  {
    id: 'faq-d-accessibility',
    moduleId: 'global',
    taskTitle: '字号太小或教室投影看不清怎么切换大字/高对比度？',
    keywords: ['大字', '关怀', '字号', '高对比度', '色弱', '无障碍', '投影'],
    summary: '顶栏右上角提供全局一键切换按钮，所有 4 个模块会同步生效且响应式布局不会裁切。',
    steps: [
      '点击页面右上角的“标准字号 / 大字关怀”按钮可实时放大全站文字。',
      '点击“默认浅色 / 高对比度”按钮可切换至强对比黑字粗边框视图，适配强光投影与视障关怀。',
    ],
  },
];
