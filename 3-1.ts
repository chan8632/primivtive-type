// 인터페이스 작성
interface IUser {
  id: number;
  name: string;
}
// 타입 작성
type TUserWithEmail = {
  id: number,
  name: string,
  email?: string,
};
const user: IUser = {
  id: 1,
  name: "Alice",
};

const userWithEmail = {
  id: 2,
  name: "Bob",
  email: "bob@example.com",
};
