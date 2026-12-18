import Cookies from 'js-cookie';

import { truffleClient } from '@/truffle';
import { IS_SERVER } from '@/utils/env';

/** 앱이 웹뷰를 열기 전에 넣어 주는 v2 access token (JWT) */
const xAccessToken = IS_SERVER ? '' : Cookies.get('x-access-token');

if (xAccessToken === undefined) truffleClient.capture(new Error('token not provided in cookie'));

export { xAccessToken };
