import { expect, test } from '@jest/globals';

import { Semester } from '@/dto/semester';
import { TakenLectureDTO } from '@/dto/takenLecture';

import { formatLatestLectureToYearSemester as target } from '.';

const getDummyLecture = (id: number, year: number, semester: Semester): TakenLectureDTO => ({
  id,
  lectureId: id,
  title: '',
  instructor: '',
  department: '',
  courseNumber: '',
  credit: 3,
  academicYear: '',
  category: '',
  classification: '',
  takenYear: year,
  takenSemester: semester,
  avgRating: null,
  evalCount: 0,
  myEvaluationExists: false,
  recentEvaluations: [],
});

test('formatLatestLectureToYearSemester', () => {
  const testcases = [
    {
      input: [],
      output: [],
    },
    {
      input: [getDummyLecture(1, 2022, 2)],
      output: [{ year: 2022, semester: 2, lectures: [getDummyLecture(1, 2022, 2)] }],
    },
    {
      input: [getDummyLecture(1, 2022, 2), getDummyLecture(2, 2022, 2)],
      output: [{ year: 2022, semester: 2, lectures: [getDummyLecture(1, 2022, 2), getDummyLecture(2, 2022, 2)] }],
    },
    {
      input: [getDummyLecture(1, 2022, 1), getDummyLecture(2, 2022, 2)],
      output: [
        { year: 2022, semester: 2, lectures: [getDummyLecture(2, 2022, 2)] },
        { year: 2022, semester: 1, lectures: [getDummyLecture(1, 2022, 1)] },
      ],
    },
    {
      input: [
        getDummyLecture(1, 2022, 1),
        getDummyLecture(2, 2022, 2),
        getDummyLecture(3, 2021, 2),
        getDummyLecture(4, 2022, 2),
      ],
      output: [
        { year: 2022, semester: 2, lectures: [getDummyLecture(2, 2022, 2), getDummyLecture(4, 2022, 2)] },
        { year: 2022, semester: 1, lectures: [getDummyLecture(1, 2022, 1)] },
        { year: 2021, semester: 2, lectures: [getDummyLecture(3, 2021, 2)] },
      ],
    },
  ];

  testcases.forEach((tc) => {
    expect(target(tc.input)).toStrictEqual(tc.output);
  });
});
