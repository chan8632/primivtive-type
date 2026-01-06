// User 타입을 작성하세요.
// 여기에 작성
// interface IAddress {
//   city: string;
//   zipCode: number;
// }
// interface IUser {
//   id: number;
//   name: string;
//   address: IAddress;
// }
// 정답
interface IUser {
  id: number;
  name: string;
  address: {
    city: string;
    zipCode: number;
  };
}
// User 타입을 사용하여 아래 객체를 작성하세요.
const user: IUser = {
  id: 1,
  name: "Alice",
  address: {
    city: "Seoul",
    zipCode: 12345,
  },
};
