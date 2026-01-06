// 학생 점수 데이터 정의
var scores = {
    Alice: 85,
    Bob: 92,
    Charlie: 78,
};
// 평균 점수 계산 함수 작성
function calculateAverageScore(scores) {
    // 여기에 구현
    return Object.values(scores).reduce(function (a, c) { return a + c; }, 0);
}
// 테스트 코드
console.log(calculateAverageScore(scores)); // 85
