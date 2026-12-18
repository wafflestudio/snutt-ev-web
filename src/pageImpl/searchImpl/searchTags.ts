import { SearchCoursesQuery } from '@/apis/ev/types';
import { CourseTagListDTO } from '@/dto/course';
import { Semester } from '@/dto/semester';
import { semesterToString } from '@/utils/semesterToString';

/**
 * 강의 검색 필터.
 * v1 은 서버가 숫자 id 가 붙은 태그 그룹을 줬지만, v2 는 `GET /v2/tags/courses` 로 필드별 값 목록만 준다.
 * 화면은 그대로 두고 값 목록을 태그 그룹으로 바꿔 쓴다. 태그 id 는 `필드:값` (학기는 `semester:2024-1`) 이다.
 */
export type SearchTagField = 'academicYear' | 'classification' | 'credit' | 'department' | 'category' | 'semester';

export interface SearchTag {
  id: string;
  name: string;
  color: string;
}

export interface SearchTagGroup {
  id: SearchTagField;
  name: string;
  color: string;
  tags: SearchTag[];
}

/** 그룹 순서는 v1 태그 그룹 순서(학년, 구분, 학점, 학과, 교양분류, 학기)를 따른다 */
const GROUPS: { field: SearchTagField; name: string; color: string }[] = [
  { field: 'academicYear', name: '학년', color: '#E54459' },
  { field: 'classification', name: '구분', color: '#F58D3D' },
  { field: 'credit', name: '학점', color: '#A6D930' },
  { field: 'department', name: '학과', color: '#1BD0C8' },
  { field: 'category', name: '교양분류', color: '#1D99E8' },
  { field: 'semester', name: '학기', color: '#4F48C4' },
];

const SEPARATOR = ':';

export const toTagId = (field: SearchTagField, value: string | number) => `${field}${SEPARATOR}${value}`;

export const parseTagId = (tagId: string): { field: SearchTagField; value: string } | null => {
  const index = tagId.indexOf(SEPARATOR);
  if (index < 0) return null;
  const field = tagId.slice(0, index) as SearchTagField;
  if (!GROUPS.some((group) => group.field === field)) return null;
  return { field, value: tagId.slice(index + 1) };
};

const valuesOf = (tags: CourseTagListDTO, field: SearchTagField): { value: string; name: string }[] => {
  switch (field) {
    case 'credit':
      return tags.credit.map((credit) => ({ value: `${credit}`, name: `${credit}학점` }));
    case 'semester':
      return tags.semesters.map(({ year, semester }) => ({
        value: `${year}-${semester}`,
        name: `${year}년 ${semesterToString(semester)}학기`,
      }));
    default:
      return tags[field].map((value) => ({ value, name: value }));
  }
};

export const buildSearchTagGroups = (tags: CourseTagListDTO): SearchTagGroup[] =>
  GROUPS.map(({ field, name, color }) => ({
    id: field,
    name,
    color,
    tags: valuesOf(tags, field).map((v) => ({ id: toTagId(field, v.value), name: v.name, color })),
  })).filter((group) => group.tags.length > 0);

/**
 * 태그를 고르거나 해제한다.
 * v2 검색은 학기를 하나만 받으므로 학기는 하나만 고를 수 있다.
 */
export const toggleTag = (selectedTagIds: string[], tagId: string): string[] => {
  if (selectedTagIds.includes(tagId)) return selectedTagIds.filter((id) => id !== tagId);
  if (parseTagId(tagId)?.field === 'semester')
    return selectedTagIds.filter((id) => parseTagId(id)?.field !== 'semester').concat(tagId);
  return selectedTagIds.concat(tagId);
};

export const toSearchCoursesQuery = (tagIds: string[], textQuery?: string): SearchCoursesQuery => {
  const query: SearchCoursesQuery = { query: textQuery };
  const push = <K extends 'academicYear' | 'classification' | 'department' | 'category'>(key: K, value: string) => {
    query[key] = [...(query[key] ?? []), value];
  };

  tagIds.forEach((tagId) => {
    const parsed = parseTagId(tagId);
    if (!parsed) return;
    const { field, value } = parsed;

    if (field === 'credit') {
      const credit = Number(value);
      if (!isNaN(credit)) query.credit = [...(query.credit ?? []), credit];
    } else if (field === 'semester') {
      const [year, semester] = value.split('-').map(Number);
      if (year && [1, 2, 3, 4].includes(semester)) {
        query.year = year;
        query.semester = semester as Semester;
      }
    } else push(field, value);
  });

  return query;
};
