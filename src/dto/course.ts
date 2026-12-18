import { Semester } from './semester';

/** v2 CourseResponse. 강의평은 course(같은 교과목번호 · 교수) 단위로 모인다 */
export interface CourseDTO {
  id: number;
  title: string;
  instructor: string;
  courseNumber: string;
  evaluation: { avgRating: number | null; evalCount: number };
}

/** v2 CourseLectureResponse: course 가 학기마다 개설된 강좌. 강의평은 lecture id 로 쓴다 */
export interface CourseLectureDTO {
  id: number;
  lectureNumber: string;
  courseTitle: string;
  credit: number;
  academicYear: string | null;
  classification: string | null;
  category: string | null;
  department: string | null;
  year: number;
  semester: Semester;
  myEvaluationExists: boolean;
}

/** v2 CourseDetailResponse */
export interface CourseDetailDTO {
  course: CourseDTO;
  lectures: CourseLectureDTO[];
}

/** v2 CourseTagListResponse: 강의 검색 필터에 쓸 수 있는 값들 */
export interface CourseTagListDTO {
  classification: string[];
  department: string[];
  academicYear: string[];
  credit: number[];
  category: string[];
  categoryPre2025: string[];
  semesters: { year: number; semester: Semester }[];
  updatedAt: number | null;
}
