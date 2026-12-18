import { EvaluationDTO } from './evaluation';
import { Semester } from './semester';

/** v2 TakenLectureResponse: 최근 학기에 들은 강의 */
export interface TakenLectureDTO {
  /** course id */
  id: number;
  /** 들은 학기의 lecture id */
  lectureId: number;
  title: string;
  instructor: string;
  courseNumber: string;
  department: string | null;
  credit: number | null;
  academicYear: string | null;
  category: string | null;
  classification: string | null;
  takenYear: number;
  takenSemester: Semester;
  avgRating: number | null;
  evalCount: number;
  myEvaluationExists: boolean;
  recentEvaluations: EvaluationDTO[];
}
