import { rest } from 'msw';

import { GetMeResult, PostEmailVerificationCodeResult } from '@/apis/core/types';

type Problem = { type: string; title: string; detail: string; status: number };

export const coreHandlers = [
  rest.get<never, never, GetMeResult>('*/v2/users/me', (req, res, ctx) => {
    const { TEST_USER_EMAIL_VERIFIED = 'true' } = req.cookies;

    return res(
      ctx.json({
        id: 1,
        localId: 'woohm402',
        nickname: '와플',
        nicknameTag: '1234',
        email: null,
        isEmailVerified: TEST_USER_EMAIL_VERIFIED === 'true',
        authProviders: ['LOCAL'],
        isAdmin: false,
      }),
    );
  }),

  rest.post<{ email: string }, never, Problem | null>('*/v2/users/me/email/verification', (req, res, ctx) => {
    const { TEST_USER_EMAIL_VERIFICATION_STATUS } = req.cookies;

    if (!req.body.email.includes('@snu.ac.kr')) return res(ctx.status(400));

    if (TEST_USER_EMAIL_VERIFICATION_STATUS === 'ALREADY_VERIFIED')
      return res(
        ctx.status(409),
        ctx.json({
          type: '/problems/duplicate-email',
          title: '이메일 중복',
          detail: '해당 이메일로 인증된 다른 계정이 있습니다',
          status: 409,
        }),
      );

    return res(ctx.status(200));
  }),

  rest.post<{ code: string }, never, PostEmailVerificationCodeResult | Problem>(
    '*/v2/users/me/email/verification/code',
    (req, res, ctx) => {
      const { TEST_USER_EMAIL_VERIFICATION_CODE = '111111' } = req.cookies;

      if (TEST_USER_EMAIL_VERIFICATION_CODE !== req.body.code)
        return res(
          ctx.status(400),
          ctx.json({
            type: '/problems/invalid-verification-code',
            title: '올바르지 않은 인증 코드',
            detail: '인증 코드가 유효하지 않습니다',
            status: 400,
          }),
        );

      return res(ctx.json({ isEmailVerified: true }));
    },
  ),
];
