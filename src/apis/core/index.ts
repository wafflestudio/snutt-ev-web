import { apiClient } from '@/clients/apiClient';
import { Args } from '@/utils/apiArgs';
import { getServerSideHeaders } from '@/utils/getServerSideHeaders';

import type {
  GetMeResult,
  PostEmailVerificationBody,
  PostEmailVerificationCodeBody,
  PostEmailVerificationCodeResult,
} from './types';

// 메일 인증 여부(isEmailVerified)도 여기서 본다
export async function getMe(args: Args) {
  const endpoint = `/v2/users/me`;
  const headers = getServerSideHeaders(args.context);

  const response = await apiClient.get<GetMeResult>(endpoint, { headers });
  return response.data;
}

export async function postEmailVerification(args: Args<undefined, undefined, PostEmailVerificationBody>) {
  const endpoint = `/v2/users/me/email/verification`;
  const headers = getServerSideHeaders(args.context);

  const response = await apiClient.post<null>(endpoint, args.body, { headers });
  return response.data;
}

export async function postEmailVerificationCode(args: Args<undefined, undefined, PostEmailVerificationCodeBody>) {
  const endpoint = `/v2/users/me/email/verification/code`;
  const headers = getServerSideHeaders(args.context);

  const response = await apiClient.post<PostEmailVerificationCodeResult>(endpoint, args.body, { headers });
  return response.data;
}
