import { Semester } from './semester';

/** v2 EvaluationResponse */
export interface EvaluationDTO {
  id: number;
  courseId: number;
  courseTitle: string;
  instructor: string;
  content: string;
  gradeSatisfaction: number | null;
  teachingSkill: number | null;
  gains: number | null;
  lifeBalance: number | null;
  rating: number;
  likeCount: number;
  isLiked: boolean;
  fromSnuev: boolean;
  year: number;
  semester: Semester;
  /** 내가 쓴 강의평이면 true. 수정 · 삭제는 내 것만, 신고는 남의 것만 할 수 있다 */
  isMine: boolean;
}

/** v2 CourseEvaluationDetailsResponse */
export interface CourseEvaluationSummaryDTO {
  courseId: number;
  evalCount: number;
  avgGradeSatisfaction: number | null;
  avgTeachingSkill: number | null;
  avgGains: number | null;
  avgLifeBalance: number | null;
  avgRating: number | null;
}

export type EvaluationTagKey =
  | 'RECENT'
  | 'LIBERAL_EDUCATION'
  | 'RECOMMENDED'
  | 'WELL_TAUGHT'
  | 'SWEET'
  | 'HARD_BUT_WORTH';

/** v2 EvaluationTagResponse: 메인 화면의 강의평 둘러보기 태그 */
export interface EvaluationTagDTO {
  key: EvaluationTagKey;
  title: string;
  description: string;
}
