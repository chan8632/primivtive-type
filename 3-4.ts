// Product 타입 작성
// 여기에 작성
type TProduct = {
    id: number,
    name: string,
    price: number
}

// DiscountedProduct 타입 작성 (Product 확장)
// 여기에 작성
type TDiscountedProduct = TProduct & {
    discount: string;
};
const normalProduct = {
  id: 1,
  name: "Laptop",
  price: 1000,
};

const discountedProduct = {
  id: 2,
  name: "Smartphone",
  price: 800,
  discount: 10,
};
