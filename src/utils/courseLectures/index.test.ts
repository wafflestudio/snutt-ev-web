import { expect, test } from '@jest/globals';

import { CourseLectureDTO } from '@/dto/course';
import { Semester } from '@/dto/semester';

import { getEvaluableSemesterLectures, getLatestLecture } from '.';

const lecture = (id: number, year: number, semester: Semester, credit = 3): CourseLectureDTO => ({
  id,
  lectureNumber: '001',
  courseTitle: '',
  credit,
  academicYear: null,
  classification: null,
  category: null,
  department: null,
  year,
  semester,
  myEvaluationExists: false,
});

test('getLatestLecture', () => {
  expect(getLatestLecture([])).toBeUndefined();
  expect(getLatestLecture([lecture(1, 2021, 3), lecture(2, 2022, 1), lecture(3, 2021, 1)])?.id).toBe(2);
  expect(getLatestLecture([lecture(5, 2022, 1), lecture(4, 2022, 1)])?.id).toBe(4);
});

test('getEvaluableSemesterLectures', () => {
  const lectures = [lecture(10, 2022, 1), lecture(3, 2022, 1), lecture(7, 2023, 1), lecture(5, 2021, 3)];

  expect(getEvaluableSemesterLectures(lectures).map((l) => l.id)).toStrictEqual([7, 3, 5]);
  expect(getEvaluableSemesterLectures(lectures, { year: 2023, semester: 1 }).map((l) => l.id)).toStrictEqual([3, 5]);
});
