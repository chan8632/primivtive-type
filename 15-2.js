function getValue(obj, key) {
    //   return "기대 출력:" + obj[K as string];
    return obj[key];
}
// 테스트 코드
var user = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
};
console.log(getValue(user, "name")); // 기대 출력: "Alice"
console.log(getValue(user, "email")); // 기대 출력: "alice@example.com"
