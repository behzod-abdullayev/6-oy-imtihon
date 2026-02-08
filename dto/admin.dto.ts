export interface ChangeRoleDto {
  userId: number;
  newRole: 'user' | 'seller' | 'admin' | 'superAdmin';
}