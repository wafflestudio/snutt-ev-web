import { CourseDetailDTO, CourseDTO, CourseTagListDTO } from '@/dto/course';
import { CursorPage } from '@/dto/cursorPage';
import { CourseEvaluationSummaryDTO, EvaluationDTO, EvaluationTagDTO } from '@/dto/evaluation';
import { Semester, YearAndSemester } from '@/dto/semester';
import { TakenLectureDTO } from '@/dto/takenLecture';

export type GetLatestLecturesQuery = { excludeEvaluated?: boolean };
export type GetLatestLecturesResult = TakenLectureDTO[];
export type GetCourseTagsResult = CourseTagListDTO;
export type GetCourseResult = CourseDetailDTO;
export type GetSemesterStatusResult = { current: YearAndSemester | null; next: YearAndSemester };

export type PostEvaluationBody = {
  content: string;
  gradeSatisfaction: number;
  teachingSkill: number;
  gains: number;
  lifeBalance: number;
  rating: number;
};
export type PostEvaluationResult = EvaluationDTO;
export type PatchEvaluationBody = Partial<PostEvaluationBody> & {
  /** 다른 학기 강좌로 옮길 때 그 lecture id */
  lectureId?: number;
};
export type PatchEvaluationResult = EvaluationDTO;
export type PostReportEvaluationBody = { content: string };

export type GetCourseEvaluationsQuery = {
  cursor?: string;
  sort?: 'LATEST' | 'RECOMMENDED';
  year?: number;
  semester?: Semester;
};
export type GetCourseEvaluationsResult = CursorPage<EvaluationDTO>;
export type GetMyCourseEvaluationsResult = EvaluationDTO[];
export type GetEvaluationSummaryResult = CourseEvaluationSummaryDTO;

export type SearchCoursesQuery = {
  query?: string;
  classification?: string[];
  department?: string[];
  academicYear?: string[];
  credit?: number[];
  category?: string[];
  categoryPre2025?: string[];
  /** year 와 semester 는 함께 보내야 한다 */
  year?: number;
  semester?: Semester;
  cursor?: string;
};
export type SearchCoursesResult = CursorPage<CourseDTO>;

export type GetEvaluationTagsResult = EvaluationTagDTO[];
export type GetTagEvaluationsQuery = { cursor?: string };
export type GetTagEvaluationsResult = CursorPage<EvaluationDTO>;
export type ListMyEvaluationsQuery = { cursor?: string };
export type ListMyEvaluationsResult = CursorPage<EvaluationDTO>;
