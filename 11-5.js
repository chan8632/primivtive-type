// 매개변수, 리턴 타입 정의 필요
// 내 풀이
// function pluck<T>(array: T[], key: T): T[] | undefined | void {
// 정답
function pluck(array, key) {
    return array.map(function (item) { return item[key]; });
}
// 테스트 코드
var users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
];
console.log(pluck(users, "id")); // [1, 2]
console.log(pluck(users, "name")); // ["Alice", "Bob"]
