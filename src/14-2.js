// 학생 점수 데이터 정의
var scores = {
    Alice: 85,
    Bob: 92,
    Charlie: 78,
};
// 평균 점수 계산 함수 작성
function calculateAverageScore(scores) {
    // 여기에 구현
    // es6여서 Object.keys를 모를 때.
    // const result = [] as number[];
    // for (let person in scores) {
    //   result.push(scores[person]);
    // }
    var keys = Object.keys(scores);
    return Object.values(scores).reduce(function (a, c) { return a + c; }, 0) / keys.length;
}
// 테스트 코드
console.log(calculateAverageScore(scores)); // 85
