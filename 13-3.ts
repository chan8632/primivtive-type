type User = {
  name: string;
  email: string;
  password: string;
  role: string;
};

// 함수 작성
function filterSensitiveInfo(user: User): Omit<User, "password"> {
  // 여기에 구현
  // 내 풀이
  //   return { name: user.name, email: user.email, role: user.role };
  //정답 구조할당 사용함
  const { password, ...filterInfo } = user;
  return filterInfo;
}

// 테스트 코드
const userInfo = {
  name: "Alice",
  email: "alice@example.com",
  password: "1234",
  role: "admin",
};

console.log(filterSensitiveInfo(userInfo));
// 기대 출력: { name: "Alice", email: "alice@example.com", role: "admin" }
