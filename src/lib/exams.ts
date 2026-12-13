export const exams = [
	{ key: 'N', label: 'N', sections: 'VBN' },
	{ key: 'E', label: 'E', sections: 'VBNE' },
	{ key: 'A', label: 'A', sections: 'VBNEA' },
	{ key: 'NE', label: 'N→E', sections: 'E' },
	{ key: 'NA', label: 'N→A', sections: 'EA' },
	{ key: 'EA', label: 'E→A', sections: 'A' }
];
export function selectedExam(key: string | null) {
	return exams.find((exam) => exam.key === key) ?? exams[1];
}
