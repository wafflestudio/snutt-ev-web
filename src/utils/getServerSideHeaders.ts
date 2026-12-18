import { parse } from 'cookie';
import { GetServerSidePropsContext } from 'next';

import { APP_ENV } from '@/utils/env';

type ServerSideHeaders =
  | { Cookie: string; 'Accept-Language'?: string } // test 환경일 때 (msw 가 쿠키를 읽는다)
  | { authorization: string; 'Accept-Language'?: string }; // test 아닐 때

export const getServerSideHeaders = (context?: GetServerSidePropsContext): ServerSideHeaders | undefined => {
  if (context === undefined) return;
  if (context.req.headers.cookie === undefined) return;

  const acceptLanguage = context.req.headers['accept-language'];

  if (APP_ENV === 'test' && context.req.headers.cookie)
    return { Cookie: context.req.headers.cookie, ...(acceptLanguage && { 'Accept-Language': acceptLanguage }) };

  const token = parse(context.req.headers.cookie)['x-access-token'];

  if (!token) return;

  return {
    authorization: `Bearer ${token}`,
    ...(acceptLanguage && { 'Accept-Language': acceptLanguage }),
  };
};
