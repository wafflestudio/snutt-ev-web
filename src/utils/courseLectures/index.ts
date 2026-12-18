import { CourseLectureDTO } from '@/dto/course';
import { YearAndSemester } from '@/dto/semester';

const compareByLatest = (a: YearAndSemester, b: YearAndSemester) =>
  a.year === b.year ? b.semester - a.semester : b.year - a.year;

/** 가장 최근 학기에 개설된 강좌. 학점 · 구분처럼 course 에 없는 정보를 보여 줄 때 쓴다 */
export const getLatestLecture = (lectures: CourseLectureDTO[]): CourseLectureDTO | undefined =>
  [...lectures].sort((a, b) => compareByLatest(a, b) || a.id - b.id)[0];

/**
 * 강의평을 쓸 수 있는 학기별 강좌 목록 (최근 학기 먼저).
 * 한 학기에 분반이 여러 개면 id 가 가장 작은 것 하나만 남기고, 아직 시작하지 않은 다음 학기는 뺀다.
 * v1 의 `GET /lectures/{id}/semester-lectures` 가 서버에서 하던 일이다.
 */
export const getEvaluableSemesterLectures = (
  lectures: CourseLectureDTO[],
  next?: YearAndSemester,
): CourseLectureDTO[] => {
  const bySemester = new Map<string, CourseLectureDTO>();

  lectures.forEach((lecture) => {
    if (next && lecture.year === next.year && lecture.semester === next.semester) return;

    const key = `${lecture.year}-${lecture.semester}`;
    const existing = bySemester.get(key);
    if (!existing || lecture.id < existing.id) bySemester.set(key, lecture);
  });

  return [...bySemester.values()].sort(compareByLatest);
};
