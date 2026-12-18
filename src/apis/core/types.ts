import { UserDTO } from '@/dto/user';

export type GetMeResult = UserDTO;
export type PostEmailVerificationBody = { email: string };
export type PostEmailVerificationCodeBody = { code: string };
export type PostEmailVerificationCodeResult = { isEmailVerified: boolean };
