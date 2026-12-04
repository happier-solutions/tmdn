export const areas = {
	career: ['Sự nghiệp', 'Chuẩn bị nội dung cho buổi trao đổi với quản lý'],
	family: ['Gia đình', 'Sắp xếp một buổi ăn chung cuối tuần'],
	relationships: ['Mối quan hệ', 'Hẹn gặp một người bạn lâu chưa liên lạc'],
	practice: ['Tu tập', 'Dành 15 phút thiền buổi sáng'],
	finances: ['Tài chính', 'Rà soát chi tiêu tháng này'],
	health: ['Sức khỏe', 'Lên lịch vận động cho tuần tới'],
	growth: ['Phát triển bản thân', 'Tổng kết những điều học được trong tuần'],
	daily: ['Đời sống thường nhật', 'Chuẩn bị thực đơn cho tuần tới'],
	projects: ['Dự án cá nhân / đầu tư', 'Chốt bước tiếp theo cho dự án cá nhân'],
} as const;

export const commitments = {
	must: 'Bắt buộc (Must)',
	should: 'Nên làm (Should)',
	could: 'Có thể làm (Could)',
	wont: 'Chưa làm kỳ này (Won’t)',
} as const;

export const statuses = {
	todo: 'Chưa làm',
	doing: 'Đang làm',
	done: 'Hoàn thành',
	deferred: 'Tạm hoãn',
} as const;

export const readiness = {
	next: 'Việc có thể làm tiếp',
	waiting: 'Đang chờ',
	project: 'Cần chia nhỏ',
	someday: 'Có thể làm sau',
} as const;

export const models = {
	impact: {
		label: 'Impact–Effort',
		hint: 'Tác động và công sức chấm từ 1 đến 5. Mức 4–5 được xếp là cao.',
		groups: ['Làm nhanh', 'Đầu tư có kế hoạch', 'Làm khi rảnh', 'Cân nhắc bỏ'],
	},
	eisenhower: {
		label: 'Eisenhower',
		hint: 'Phân nhóm theo hai lựa chọn Quan trọng và Khẩn cấp của từng việc.',
		groups: ['Làm ngay', 'Lên lịch', 'Giao hoặc nhờ hỗ trợ', 'Loại bỏ'],
	},
	moscow: {
		label: 'MoSCoW',
		hint: 'Phân nhóm theo mức cam kết trong kỳ hiện tại.',
		groups: Object.values(commitments),
	},
	gtd: {
		label: 'GTD',
		hint: 'Dựa trên cách làm của Getting Things Done, nhóm việc theo hành động tiếp theo.',
		groups: Object.values(readiness),
	},
} as const;

export type Area = keyof typeof areas;
export type Model = keyof typeof models;
export type Commitment = keyof typeof commitments;

export type Status = keyof typeof statuses;
export type Readiness = keyof typeof readiness;

export type Task = {
	id: string;
	title: string;
	area: Area;
	impact: number;
	effort: number;
	important: boolean;
	urgent: boolean;
	commitment: Commitment;
	status: Status;
	readiness: Readiness;
	due: string;
	notes: string;
};

export function priorityGroup(task: Task, model: Model): number {
	if (model === 'gtd') return Object.keys(readiness).indexOf(task.readiness);
	if (model === 'moscow') return Object.keys(commitments).indexOf(task.commitment);
	if (model === 'eisenhower') return Number(!task.important) * 2 + Number(!task.urgent);
	return Number(task.impact < 4) * 2 + Number(task.effort >= 4);
}

function isScore(value: unknown): value is number {
	return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 5;
}

export function isTask(value: unknown): value is Task {
	if (!value || typeof value !== 'object') return false;
	const task = value as Partial<Task>;
	return typeof task.id === 'string' && task.id.length > 0
		&& typeof task.title === 'string' && task.title.trim().length > 0 && task.title.length <= 140
		&& typeof task.area === 'string' && Object.hasOwn(areas, task.area)
		&& typeof task.commitment === 'string' && Object.hasOwn(commitments, task.commitment)
		&& isScore(task.impact) && isScore(task.effort)
		&& typeof task.important === 'boolean' && typeof task.urgent === 'boolean'
		&& typeof task.status === 'string' && Object.hasOwn(statuses, task.status)
		&& typeof task.readiness === 'string' && Object.hasOwn(readiness, task.readiness)
		&& typeof task.due === 'string' && isDate(task.due)
		&& typeof task.notes === 'string' && task.notes.length <= 2000;
}

function isDate(value: string): boolean {
	if (value === '') return true;
	if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
	const date = new Date(value);
	return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
