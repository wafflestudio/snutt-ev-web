import { expect, test } from '@jest/globals';

import { CourseTagListDTO } from '@/dto/course';

import { buildSearchTagGroups, parseTagId, toggleTag, toSearchCoursesQuery } from './searchTags';

const courseTags: CourseTagListDTO = {
  classification: ['전필', '교양'],
  department: ['컴퓨터공학부'],
  academicYear: ['1학년'],
  credit: [3],
  category: [],
  categoryPre2025: [],
  semesters: [{ year: 2024, semester: 1 }],
  updatedAt: null,
};

test('buildSearchTagGroups', () => {
  const groups = buildSearchTagGroups(courseTags);

  expect(groups.map((g) => g.name)).toStrictEqual(['학년', '구분', '학점', '학과', '학기']);
  expect(groups.find((g) => g.id === 'credit')?.tags[0]).toMatchObject({ id: 'credit:3', name: '3학점' });
  expect(groups.find((g) => g.id === 'semester')?.tags[0]).toMatchObject({
    id: 'semester:2024-1',
    name: '2024년 1학기',
  });
});

test('parseTagId', () => {
  expect(parseTagId('department:a:b')).toStrictEqual({ field: 'department', value: 'a:b' });
  expect(parseTagId('unknown:1')).toBeNull();
  expect(parseTagId('3')).toBeNull();
});

test('toggleTag 는 학기를 하나만 남긴다', () => {
  expect(toggleTag(['credit:3'], 'credit:3')).toStrictEqual([]);
  expect(toggleTag(['semester:2024-1', 'credit:3'], 'semester:2023-3')).toStrictEqual(['credit:3', 'semester:2023-3']);
});

test('toSearchCoursesQuery', () => {
  expect(
    toSearchCoursesQuery(['classification:전필', 'classification:교양', 'credit:3', 'semester:2024-1', '3'], '컴공'),
  ).toStrictEqual({ query: '컴공', classification: ['전필', '교양'], credit: [3], year: 2024, semester: 1 });
});
