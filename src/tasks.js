const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function addTask(list, title, due) {
  if (typeof title !== 'string') {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  const trimmedTitle = title.trim();
  if (trimmedTitle.length === 0) {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  if (trimmedTitle.length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }
  if (due !== null) {
    if (typeof due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(due)) {
      throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
    }
    const year = Number(due.slice(0, 4));
    const month = Number(due.slice(5, 7));
    const day = Number(due.slice(8, 10));
    const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    const daysInMonth = [31, isLeapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const isValidDate =
      year >= 1 &&
      month >= 1 &&
      month <= 12 &&
      day >= 1 &&
      day <= daysInMonth[month - 1];
    if (!isValidDate) {
      throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
    }
  }
  let maxId = 0;
  for (const item of list) {
    if (item && typeof item.id === 'string' && /^T\d+$/.test(item.id)) {
      const num = Number(item.id.slice(1));
      if (num > maxId) {
        maxId = num;
      }
    }
  }
  const task = {
    id: `T${maxId + 1}`,
    title: trimmedTitle,
    due,
    done: false,
  };
  return [...list, task];
}
module.exports = { tasks, markDone, addTask };
