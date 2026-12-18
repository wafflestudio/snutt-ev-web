import { IS_SERVER } from '@/utils/env';

import { xAccessToken } from './cookie';
import { createClient } from './utils';

/**
 * SNUTT v2 API 클라이언트.
 * - 앱 식별: `x-os-type: web` + `x-client-key` (배포할 때 `NEXT_PUBLIC_CLIENT_KEY` 로 넣는다)
 * - 사용자 토큰: `Authorization: Bearer <access token>`. 서버에서는 getServerSideHeaders 가 요청 쿠키에서 넣는다
 */
const platformHeaders = {
  'x-os-type': 'web',
  'x-client-key': process.env.NEXT_PUBLIC_CLIENT_KEY ?? '',
};

export const apiClient = createClient(
  IS_SERVER
    ? { baseURL: process.env.SERVER_SIDE_API_URL, headers: platformHeaders }
    : {
        baseURL: process.env.NEXT_PUBLIC_API_URL,
        headers: { ...platformHeaders, ...(xAccessToken ? { authorization: `Bearer ${xAccessToken}` } : {}) },
      },
);
