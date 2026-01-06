// 조건부 타입 정의
// 내 대답
// type IsArray<T> = T extends [] ? true : false;
// 정답
type IsArray<T> = T extends Array<any> ? true : false;

