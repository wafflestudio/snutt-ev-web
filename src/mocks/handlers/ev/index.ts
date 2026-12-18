import { rest } from 'msw';

import {
  GetCourseEvaluationsResult,
  GetCourseResult,
  GetCourseTagsResult,
  GetEvaluationSummaryResult,
  GetEvaluationTagsResult,
  GetLatestLecturesResult,
  GetMyCourseEvaluationsResult,
  GetSemesterStatusResult,
  GetTagEvaluationsResult,
  ListMyEvaluationsResult,
  PostEvaluationBody,
  SearchCoursesResult,
} from '@/apis/ev/types';
import { CursorPage } from '@/dto/cursorPage';

import {
  mockCourse,
  mockEvaluationSummary,
  mockLatestLectures,
  mockLectureEvaluations,
  mockMainEvaluations,
  mockMainTags,
  mockMyEvaluations,
  mockMyLectureEvaluations,
} from './fixtures';

const emptyPage = <T>(): CursorPage<T> => ({ content: [], cursor: null, size: 20, last: true, totalCount: 0 });

const getPaginatedResult = <T extends { id: number }>(
  baseContents: T[],
  cursor?: string,
  options?: { maxPage?: number },
): CursorPage<T> => {
  const _cursor = Number(cursor ?? 0);
  const size = baseContents.length;
  const MAX_PAGE = options?.maxPage ?? 4;
  const totalCount = MAX_PAGE * size;
  const isLastPage = _cursor >= (MAX_PAGE - 1) * size;
  const content = baseContents.map((ev) => ({
    ...ev,
    id: ev.id + _cursor,
  }));

  return { content, cursor: isLastPage ? null : `${_cursor + size}`, size, last: isLastPage, totalCount };
};

export const evHandlers = [
  rest.get<never, never, GetLatestLecturesResult>('*/v2/users/me/lectures/latest', (req, res, ctx) => {
    const { TEST_RECENT_LECTURES_EXIST = 'true' } = req.cookies;

    const excludeEvaluated = req.url.searchParams.get('excludeEvaluated') === 'true';

    switch (TEST_RECENT_LECTURES_EXIST) {
      case 'true':
        return res(ctx.json(excludeEvaluated ? mockLatestLectures.slice(0, 2) : mockLatestLectures));
      case 'false':
        return res(ctx.json([]));
    }
  }),

  rest.get<never, never, GetEvaluationTagsResult>(`*/v2/evaluations/tags`, (req, res, ctx) => {
    return res(ctx.json(mockMainTags));
  }),

  rest.get<never, { tag: string }, GetTagEvaluationsResult>(`*/v2/evaluations/tags/:tag`, (req, res, ctx) => {
    const { TEST_MAIN_EVALUATION_EXIST = 'true' } = req.cookies;
    if (TEST_MAIN_EVALUATION_EXIST === 'false') return res(ctx.json(emptyPage()));

    const paginatedResult = getPaginatedResult(mockMainEvaluations, req.url.searchParams.get('cursor') ?? undefined);

    return res(ctx.json(paginatedResult));
  }),

  rest.get<never, never, ListMyEvaluationsResult>(`*/v2/evaluations/me`, (req, res, ctx) => {
    const { TEST_MY_EVALUATION_EXIST = 'true' } = req.cookies;
    if (TEST_MY_EVALUATION_EXIST === 'false') return res(ctx.json(emptyPage()));

    const paginatedResult = getPaginatedResult(mockMyEvaluations, req.url.searchParams.get('cursor') ?? undefined);

    return res(ctx.json(paginatedResult));
  }),

  rest.get<never, never, GetSemesterStatusResult>(`*/v2/semesters/status`, (req, res, ctx) => {
    return res(ctx.json({ current: { year: 2022, semester: 3 }, next: { year: 2023, semester: 1 } }));
  }),

  rest.get<never, never, GetCourseTagsResult>(`*/v2/tags/courses`, (req, res, ctx) => {
    return res(
      ctx.json({
        classification: ['교양', '전선', '전필'],
        department: ['컴퓨터공학부', '물리·천문학부'],
        academicYear: ['1학년', '2학년', '3학년', '4학년'],
        credit: [1, 2, 3, 4],
        category: ['과학적 사고와 실험', '역사와 철학'],
        categoryPre2025: [],
        semesters: [
          { year: 2022, semester: 3 },
          { year: 2022, semester: 1 },
        ],
        updatedAt: null,
      }),
    );
  }),

  rest.get<never, never, SearchCoursesResult>(`*/v2/courses`, (req, res, ctx) => {
    return res(ctx.json({ ...emptyPage(), content: [mockCourse.course], totalCount: 1 }));
  }),

  rest.get<never, { courseId: string }, GetEvaluationSummaryResult>(
    `*/v2/courses/:courseId/evaluation-summary`,
    (req, res, ctx) => {
      return res(ctx.json(mockEvaluationSummary));
    },
  ),

  rest.get<never, { courseId: string }, GetMyCourseEvaluationsResult>(
    `*/v2/courses/:courseId/evaluations/me`,
    (req, res, ctx) => {
      const { TEST_DETAIL_MY_EVALUATION_EXIST = 'true' } = req.cookies;
      if (TEST_DETAIL_MY_EVALUATION_EXIST === 'false') return res(ctx.json([]));

      return res(ctx.json(mockMyLectureEvaluations));
    },
  ),

  rest.get<never, { courseId: string }, GetCourseEvaluationsResult>(
    `*/v2/courses/:courseId/evaluations`,
    (req, res, ctx) => {
      const { TEST_DETAIL_EVALUATION_EXIST = 'true' } = req.cookies;
      if (TEST_DETAIL_EVALUATION_EXIST === 'false') return res(ctx.json(emptyPage()));

      const paginatedResult = getPaginatedResult(
        mockLectureEvaluations,
        req.url.searchParams.get('cursor') ?? undefined,
      );
      return res(ctx.json(paginatedResult));
    },
  ),

  rest.get<never, { courseId: string }, GetCourseResult>(`*/v2/courses/:courseId`, (req, res, ctx) => {
    return res(ctx.json(mockCourse));
  }),

  rest.post<never, never>(`*/v2/evaluations/:id/like`, (req, res, ctx) => {
    return res(ctx.delay(300), ctx.status(200));
  }),

  rest.delete<never, never>(`*/v2/evaluations/:id/like`, (req, res, ctx) => {
    return res(ctx.delay(300), ctx.status(200));
  }),

  rest.post<PostEvaluationBody>(`*/v2/lectures/:id/evaluations`, (req, res, ctx) => {
    return res(ctx.json({})); // TODO: 실패 케이스
  }),

  rest.post<{ content: string }, { id: string }>(`*/v2/evaluations/:id/report`, (req, res, ctx) => {
    return res(ctx.status(200));
  }),
];
