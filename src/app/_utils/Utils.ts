
export function formatDate(date: Date) {
	return date.toLocaleString('ko-KR', {
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
		hour12: false, // Use 24-hour format
	})
		// .replace(/\/|,|:/g, '-')
		.replace('. ', '-')
		.replace('. ', '-')
		.replace('. ', ' ')
		// .replace(' ', ':');
}
