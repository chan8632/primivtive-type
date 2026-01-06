// 매개변수, 리턴타입 정의 필요
// function getFirstElement(array: []): unknown {
//   // 여기에 구현
//   try {
//     if (array.length > 0) {
//       return array[0];
//     }
//   } catch (error) {
//     throw new Error("undefined");
//   }
// }
// 매개변수, 리턴타입 정의 필요
//<T>가 있으면: "아, T는 호출할 때 결정되는 유연한 타입이구나"라고 인식함.
//2. 스코프 정의
//함수 전체에서 사용할 타입의 범위를 정합니다. 함수 이름 바로 뒤에 선언함으로써 **매개변수(array: T[])**와 **리턴 타입(T | undefined)**에서 쓰이는 T가 모두 동일한 타입임을 보장하게 됩니다.
function getFirstElement<T>(array: T[]): T | undefined {
  // 여기에 구현
  return array[0];
}
// 테스트 코드
console.log(getFirstElement([1, 2, 3])); // 1
console.log(getFirstElement(["a", "b", "c"])); // "a"
console.log(getFirstElement([])); // undefined
