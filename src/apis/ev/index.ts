import { apiClient } from '@/clients/apiClient';
import { EvaluationDTO, EvaluationTagKey } from '@/dto/evaluation';
import { Args } from '@/utils/apiArgs';
import { getServerSideHeaders } from '@/utils/getServerSideHeaders';

import type {
  GetCourseEvaluationsQuery,
  GetCourseEvaluationsResult,
  GetCourseResult,
  GetCourseTagsResult,
  GetEvaluationSummaryResult,
  GetEvaluationTagsResult,
  GetLatestLecturesQuery,
  GetLatestLecturesResult,
  GetMyCourseEvaluationsResult,
  GetSemesterStatusResult,
  GetTagEvaluationsQuery,
  GetTagEvaluationsResult,
  ListMyEvaluationsQuery,
  ListMyEvaluationsResult,
  PatchEvaluationBody,
  PatchEvaluationResult,
  PostEvaluationBody,
  PostEvaluationResult,
  PostReportEvaluationBody,
  SearchCoursesQuery,
  SearchCoursesResult,
} from './types';

/**
 * 값이 없는 것(undefined · null · 빈 문자열)은 빼고, 배열은 같은 이름으로 여러 번 넣는다.
 * SSR 에서 dehydrate 한 infinite query 의 첫 pageParam 은 undefined 가 아니라 null 로 돌아오므로 null 도 뺀다.
 */
const toSearchParams = (query: Record<string, string | number | boolean | (string | number)[] | null | undefined>) => {
  const params = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;
    if (Array.isArray(value)) value.forEach((v) => params.append(key, `${v}`));
    else params.set(key, `${value}`);
  });
  return params;
};

// 지난 학기 들은 강의 목록
export async function fetchLatestLectures(args: Args<undefined, GetLatestLecturesQuery>) {
  const endpoint = `/v2/users/me/lectures/latest`;
  const headers = getServerSideHeaders(args.context);
  const params = toSearchParams({ excludeEvaluated: args.query.excludeEvaluated });

  const response = await apiClient.get<GetLatestLecturesResult>(endpoint, { headers, params });
  return response.data;
}

// 강의 검색 필터에 쓸 수 있는 값들
export async function fetchCourseTags(args: Args = {}) {
  const endpoint = `/v2/tags/courses`;
  const headers = getServerSideHeaders(args.context);

  const response = await apiClient.get<GetCourseTagsResult>(endpoint, { headers });
  return response.data;
}

// 강의(course) 정보와 학기마다 개설된 강좌(lecture) 목록
export async function fetchCourse(args: Args<{ id: number }>) {
  const endpoint = `/v2/courses/${args.params.id}`;
  const headers = getServerSideHeaders(args.context);

  const response = await apiClient.get<GetCourseResult>(endpoint, { headers });
  return response.data;
}

// 현재 · 다음 학기. 다음 학기 강좌에는 강의평을 쓸 수 없다
export async function fetchSemesterStatus(args: Args = {}) {
  const endpoint = `/v2/semesters/status`;
  const headers = getServerSideHeaders(args.context);

  const response = await apiClient.get<GetSemesterStatusResult>(endpoint, { headers });
  return response.data;
}

// 강의평 생성. id 는 강좌(lecture) id
export async function postLectureEvaluation(args: Args<{ id: number }, undefined, PostEvaluationBody>) {
  const endpoint = `/v2/lectures/${args.params.id}/evaluations`;
  const headers = getServerSideHeaders(args.context);

  const response = await apiClient.post<PostEvaluationResult>(endpoint, args.body, { headers });
  return response.data;
}

// 강의평 수정
export async function patchEvaluation(args: Args<{ id: number }, undefined, PatchEvaluationBody>) {
  const endpoint = `/v2/evaluations/${args.params.id}`;
  const headers = getServerSideHeaders(args.context);

  const response = await apiClient.patch<PatchEvaluationResult>(endpoint, args.body, { headers });
  return response.data;
}

// 강의(course)의 강의평 목록
export async function fetchCourseEvaluations(args: Args<{ id: number }, GetCourseEvaluationsQuery>) {
  const endpoint = `/v2/courses/${args.params.id}/evaluations`;
  const headers = getServerSideHeaders(args.context);
  const params = toSearchParams(args.query);

  const response = await apiClient.get<GetCourseEvaluationsResult>(endpoint, { params, headers });
  return response.data;
}

// 강의(course)에 내가 쓴 강의평 목록
export async function fetchMyCourseEvaluations(args: Args<{ id: number }>) {
  const endpoint = `/v2/courses/${args.params.id}/evaluations/me`;
  const headers = getServerSideHeaders(args.context);

  const response = await apiClient.get<GetMyCourseEvaluationsResult>(endpoint, { headers });
  return response.data;
}

// 강의(course)의 항목별 평균 점수
export async function fetchEvaluationSummary(args: Args<{ id: number }>) {
  const endpoint = `/v2/courses/${args.params.id}/evaluation-summary`;
  const headers = getServerSideHeaders(args.context);

  const response = await apiClient.get<GetEvaluationSummaryResult>(endpoint, { headers });
  return response.data;
}

// 강의(course) 검색
export async function searchCourses(args: Args<undefined, SearchCoursesQuery>) {
  const endpoint = `/v2/courses`;
  const headers = getServerSideHeaders(args.context);
  const params = toSearchParams(args.query);

  const response = await apiClient.get<SearchCoursesResult>(endpoint, { params, headers });
  return response.data;
}

// 메인 화면 강의평 둘러보기 태그
export async function getEvaluationTags(args: Args = {}) {
  const endpoint = `/v2/evaluations/tags`;
  const headers = getServerSideHeaders(args.context);

  const response = await apiClient.get<GetEvaluationTagsResult>(endpoint, { headers });
  return response.data;
}

// 태그별 강의평 목록
export async function getTagEvaluations(args: Args<{ tag: EvaluationTagKey }, GetTagEvaluationsQuery>) {
  const endpoint = `/v2/evaluations/tags/${args.params.tag}`;
  const headers = getServerSideHeaders(args.context);
  const params = toSearchParams(args.query);

  const response = await apiClient.get<GetTagEvaluationsResult>(endpoint, { params, headers });
  return response.data;
}

export async function deleteEvaluation(args: Args<{ id: number }>) {
  const endpoint = `/v2/evaluations/${args.params.id}`;
  const headers = getServerSideHeaders(args.context);

  const response = await apiClient.delete<null>(endpoint, { headers });
  return response.data;
}

export async function postReportEvaluation(args: Args<{ id: number }, undefined, PostReportEvaluationBody>) {
  const endpoint = `/v2/evaluations/${args.params.id}/report`;
  const headers = getServerSideHeaders(args.context);

  const response = await apiClient.post<null>(endpoint, args.body, { headers });
  return response.data;
}

export async function listMyEvaluations(args: Args<undefined, ListMyEvaluationsQuery>) {
  const endpoint = `/v2/evaluations/me`;
  const headers = getServerSideHeaders(args.context);
  const params = toSearchParams(args.query);

  const response = await apiClient.get<ListMyEvaluationsResult>(endpoint, { headers, params });
  return response.data;
}

export async function likeEvaluation(args: Args<{ id: number }>) {
  const endpoint = `/v2/evaluations/${args.params.id}/like`;
  const headers = getServerSideHeaders(args.context);

  const response = await apiClient.post<EvaluationDTO>(endpoint, undefined, { headers });
  return response.data;
}

export async function unlikeEvaluation(args: Args<{ id: number }>) {
  const endpoint = `/v2/evaluations/${args.params.id}/like`;
  const headers = getServerSideHeaders(args.context);

  const response = await apiClient.delete<EvaluationDTO>(endpoint, { headers });
  return response.data;
}

export async function fetchEvaluation(args: Args<{ id: number }>) {
  const endpoint = `/v2/evaluations/${args.params.id}`;
  const headers = getServerSideHeaders(args.context);

  const response = await apiClient.get<EvaluationDTO>(endpoint, { headers });
  return response.data;
}
