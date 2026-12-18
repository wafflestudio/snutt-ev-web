/** 1: 1학기, 2: 여름학기, 3: 2학기, 4: 겨울학기 */
export type Semester = 1 | 2 | 3 | 4;

export interface YearAndSemester {
  year: number;
  semester: Semester;
}
