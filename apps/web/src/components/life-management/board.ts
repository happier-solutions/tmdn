import {
	areas, isTask, models, priorityGroup, statuses,
	type Area, type Commitment, type Model, type Readiness, type Status, type Task,
} from './priorities';

const storageKey = 'tmdn-life-management-v1';
const dateFormat = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'short', timeZone: 'UTC' });

function searchKey(value: string): string {
	return value.toLocaleLowerCase('vi').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd');
}

function decodeBackup(value: string): Task[] {
	const backup = JSON.parse(value);
	if (backup?.version !== 1 || !Array.isArray(backup.tasks) || !backup.tasks.every(isTask)) {
		throw new Error('Invalid life management backup');
	}
	const tasks: Task[] = backup.tasks;
	if (new Set(tasks.map(({ id }) => id)).size !== tasks.length) {
		throw new Error('Duplicate task IDs');
	}
	return tasks;
}

function encodeBackup(tasks: Task[]): string {
	return JSON.stringify({ version: 1, tasks }, null, 2);
}

function readTasks(): Task[] {
	const stored = localStorage.getItem(storageKey);
	return stored === null ? [] : decodeBackup(stored);
}

function initializeBoard(root: HTMLElement) {
	const find = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
	const add = find<HTMLButtonElement>('[data-add]');
	const areaFilter = find<HTMLSelectElement>('[data-area-filter]');
	const statusFilter = find<HTMLSelectElement>('[data-status-filter]');
	const sort = find<HTMLSelectElement>('[data-sort]');
	const search = find<HTMLInputElement>('[data-search]');
	const groups = Array.from(root.querySelectorAll<HTMLElement>('[data-group]'));
	const template = find<HTMLTemplateElement>('template');
	const dialog = find<HTMLDialogElement>('dialog');
	const form = find<HTMLFormElement>('form');
	const storageMessage = find('[data-storage-message]');
	const editorMessage = find('[data-editor-message]');
	const deleteButton = find<HTMLButtonElement>('[data-delete]');
	const backupFile = find<HTMLInputElement>('[data-backup-file]');
	const exportButton = find<HTMLButtonElement>('[data-export]');
	const editorArea = form.elements.namedItem('area') as HTMLSelectElement;
	let tasks: Task[] = [];
	let editing: Task | null = null;
	let loadFailed = false;

	function compareTasks(left: Task, right: Task): number {
		switch (sort.value) {
			case 'title':
				return left.title.localeCompare(right.title, 'vi');
			case 'due':
				return (left.due || '9999-99-99').localeCompare(right.due || '9999-99-99');
			default:
				return right.impact - left.impact || left.effort - right.effort;
		}
	}

	function makeRow(task: Task): DocumentFragment {
		const row = template.content.cloneNode(true) as DocumentFragment;
		row.querySelector('h3')!.textContent = task.title;
		const metadata = [areas[task.area][0], statuses[task.status]];
		const details: string[] = [...metadata, `Tác động ${task.impact}/5 · Công sức ${task.effort}/5`];
		if (task.due) details.push(`Hạn ${dateFormat.format(new Date(task.due))}`);
		row.querySelector('[data-task-meta]')!.textContent = details.join(' · ');
		const notes = row.querySelector<HTMLElement>('[data-notes]')!;
		notes.textContent = task.notes;
		notes.hidden = !task.notes;
		const complete = row.querySelector<HTMLButtonElement>('[data-complete]')!;
		complete.textContent = task.status === 'done' ? 'Mở lại' : 'Hoàn thành';
		complete.setAttribute('aria-label', `${complete.textContent} công việc ${task.title}`);
		complete.dataset.complete = task.id;
		const edit = row.querySelector<HTMLButtonElement>('[data-edit]')!;
		edit.dataset.edit = task.id;
		edit.setAttribute('aria-label', `Sửa công việc ${task.title}`);
		return row;
	}

	function render() {
		const model = find<HTMLInputElement>('input[name="priority-view"]:checked').value as Model;
		const query = searchKey(search.value.trim());
		const visible = tasks.filter((task) =>
			(!areaFilter.value || task.area === areaFilter.value)
			&& (!statusFilter.value || task.status === statusFilter.value)
			&& searchKey(`${task.title} ${task.notes}`).includes(query),
		).sort(compareTasks);

		find('[data-model-hint]').textContent = models[model].hint;
		find('[data-count]').textContent = `${visible.length} công việc hiển thị trên ${tasks.length}`;
		const grouped: Task[][] = groups.map(() => []);
		for (const task of visible) grouped[priorityGroup(task, model)].push(task);
		groups.forEach((group, index) => {
			const entries = grouped[index];
			group.querySelector('h2')!.textContent = `${models[model].groups[index]} (${entries.length})`;
			group.querySelector<HTMLElement>('[data-empty]')!.hidden = entries.length > 0;
			group.querySelector('ul')!.replaceChildren(...entries.map(makeRow));
		});
		exportButton.disabled = loadFailed;
	}

	function load() {
		try {
			tasks = readTasks();
			loadFailed = false;
			storageMessage.textContent = '';
		} catch {
			loadFailed = true;
			storageMessage.textContent = 'Không đọc được dữ liệu trình duyệt. Anh có thể thử khôi phục từ bản sao.';
		}
		render();
	}

	function write(next: Task[]) {
		localStorage.setItem(storageKey, encodeBackup(next));
		tasks = next;
		loadFailed = false;
		storageMessage.textContent = '';
		render();
	}

	function changeTask(id: string, update: (current: Task) => Task | null, expected?: Task) {
		const current = readTasks();
		const existing = current.find((task) => task.id === id);
		if (!existing || (expected && JSON.stringify(existing) !== JSON.stringify(expected))) {
			throw new Error('Task changed');
		}
		const replacement = update(existing);
		write(replacement === null
			? current.filter((task) => task.id !== id)
			: current.map((task) => task.id === id ? replacement : task));
	}

	function updateExample() {
		find('[data-example]').textContent = `Ví dụ: ${areas[editorArea.value as Area][1]}`;
	}

	function openEditor(task?: Task) {
		editing = task ?? null;
		form.reset();
		editorMessage.textContent = '';
		find('#life-editor-title').textContent = task ? 'Sửa công việc' : 'Thêm công việc';
		deleteButton.hidden = !task;
		const fields = task ?? { area: areaFilter.value || 'career', status: statusFilter.value || 'todo' };
		for (const [key, value] of Object.entries(fields)) {
			const input = form.elements.namedItem(key) as HTMLInputElement | null;
			if (!input) continue;
			if (typeof value === 'boolean') input.checked = value;
			else input.value = String(value);
		}
		updateExample();
		dialog.showModal();
	}

	function focusTask(id: string, action: 'edit' | 'complete') {
		const button = root.querySelector<HTMLButtonElement>(`[data-${action}="${CSS.escape(id)}"]`);
		(button ?? add).focus();
	}

	root.addEventListener('change', (event) => {
		const target = event.target;
		if (target === editorArea) updateExample();
		if (target instanceof Element && target.matches('input[name="priority-view"], [data-area-filter], [data-status-filter], [data-sort]')) render();
	});
	search.addEventListener('input', render);
	add.addEventListener('click', () => openEditor());
	find('[data-cancel]').addEventListener('click', () => dialog.close());
	root.addEventListener('click', (event) => {
		if (!(event.target instanceof HTMLButtonElement)) return;
		const { edit, complete } = event.target.dataset;
		const task = tasks.find(({ id }) => id === (edit ?? complete));
		if (!task) return;
		if (edit !== undefined) {
			openEditor(task);
			return;
		}
		try {
			changeTask(task.id, (current) => ({ ...current, status: current.status === 'done' ? 'todo' : 'done' }));
			focusTask(task.id, 'complete');
		} catch {
			load();
			storageMessage.textContent = 'Không thể đổi trạng thái. Hãy kiểm tra công việc và thử lại.';
		}
	});

	form.addEventListener('submit', (event) => {
		event.preventDefault();
		const data = new FormData(form);
		const task: Task = {
			id: editing?.id ?? crypto.randomUUID(),
			title: String(data.get('title')).trim(),
			area: data.get('area') as Area,
			status: data.get('status') as Status,
			impact: Number(data.get('impact')),
			effort: Number(data.get('effort')),
			important: data.has('important'),
			urgent: data.has('urgent'),
			commitment: data.get('commitment') as Commitment,
			readiness: data.get('readiness') as Readiness,
			due: String(data.get('due')),
			notes: String(data.get('notes')).trim(),
		};
		if (!isTask(task)) {
			editorMessage.textContent = 'Kiểm tra tên công việc, điểm và hạn chót.';
			return;
		}
		try {
			if (editing) changeTask(task.id, () => task, editing);
			else write([...readTasks(), task]);
			dialog.close();
			focusTask(task.id, 'edit');
		} catch {
			load();
			editorMessage.textContent = 'Chưa lưu được. Kiểm tra quyền lưu của trình duyệt hoặc mở lại công việc nếu đã sửa ở thẻ khác.';
		}
	});

	deleteButton.addEventListener('click', () => {
		if (!editing || !window.confirm(`Xóa công việc “${editing.title}”?`)) return;
		try {
			changeTask(editing.id, () => null, editing);
			dialog.close();
			add.focus();
		} catch {
			load();
			editorMessage.textContent = 'Chưa xóa được. Hãy mở lại công việc và thử lại.';
		}
	});

	exportButton.addEventListener('click', () => {
		const url = URL.createObjectURL(new Blob([encodeBackup(tasks)], { type: 'application/json' }));
		const link = document.createElement('a');
		link.href = url;
		link.download = 'quan-tri-cuoc-doi.json';
		link.click();
		setTimeout(() => URL.revokeObjectURL(url), 1000);
	});
	find('[data-import]').addEventListener('click', () => backupFile.click());
	backupFile.addEventListener('change', async () => {
		const file = backupFile.files?.[0];
		backupFile.value = '';
		if (!file) return;
		let restored: Task[];
		try {
			restored = decodeBackup(await file.text());
		} catch {
			storageMessage.textContent = 'Tệp sao lưu không hợp lệ. Dữ liệu hiện tại vẫn còn.';
			return;
		}
		try {
			if (localStorage.getItem(storageKey) !== null
				&& !window.confirm('Thay toàn bộ công việc trong trình duyệt bằng bản sao này?')) return;
			write(restored);
			storageMessage.textContent = `Đã khôi phục ${restored.length} công việc.`;
		} catch {
			storageMessage.textContent = 'Chưa khôi phục được. Trình duyệt không cho phép lưu dữ liệu.';
		}
	});
	window.addEventListener('storage', (event) => {
		if (event.key === storageKey || event.key === null) load();
	});

	load();
	find('[data-board]').hidden = false;
	add.hidden = false;
}

document.querySelectorAll<HTMLElement>('life-management').forEach(initializeBoard);
