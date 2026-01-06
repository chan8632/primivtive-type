// 매개변수, 리턴타입 정의 필요
function isNumberArray<T>(array: T[]): boolean | undefined {
  // 여기에 구현
  // [].every((item) => typeof item === 'number') 는 true임.
  // 왜냐, every는 인덱스로 접근하는 게 아니라, 배열의 내부요소를 하나씩 방문하는데,
  // 빈 배열은 방문조차 못하기에 반례를 찾지 못해 true로 리턴해버린다.
  return array.every((item) => typeof item === "number");
}

// 테스트 코드
console.log(isNumberArray([1, 2, 3])); // true
console.log(isNumberArray(["a", "b", "c"])); // false
console.log(isNumberArray([])); // true (빈 배열은 숫자 배열로 간주)
