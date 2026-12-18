/** v2 UserResponse */
export interface UserDTO {
  id: number;
  localId: string | null;
  nickname: string;
  nicknameTag: string;
  email: string | null;
  isEmailVerified: boolean;
  authProviders: ('LOCAL' | 'FACEBOOK' | 'APPLE' | 'GOOGLE' | 'KAKAO')[];
  isAdmin: boolean;
}
