// Product 타입 작성
// 여기에 작성
// type Product = {
//     id: number,
//     name: string,
//     price: number
// }
interface Product {
  id: number;
  name: string;
  price: number;
}
// Order 타입 작성
// 여기에 작성
// type Order = {
//     orderId: number,
//     products: Product[],
//     totalPrice : number,
// }
interface Order {
  orderId: number;
  products: Product[];
  totalPrice: number;
}
// Order 타입을 사용하여 아래 객체를 작성하세요.
const order = {
  orderId: 101,
  products: [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Mouse", price: 50 },
  ],
  totalPrice: 1050,
};
