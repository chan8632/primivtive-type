interface BaseUser {
  id: number;
  name: string;
}
// interface AdminUser extends BaseUser {
//   role: string;
// }
type AdminUser = BaseUser & {
  role: string;
};
// interface GuestUser extends BaseUser {
//   visitCount: number;
// }
type GuestUser = BaseUser & {
  visitCount: number;
};
const admin: AdminUser = {
  id: 1,
  name: "Alice",
  role: "Administrator",
};

const guest: GuestUser = {
  id: 2,
  name: "Bob",
  visitCount: 5,
};
