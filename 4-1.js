// 작업 상태를 나타내는 enum을 작성하세요.
// 여기에 작성
var TaskStatus;
(function (TaskStatus) {
    // 내 풀이
    //   Pending = "작업이 대기 중입니다.",
    //   InProgress = "작업이 진행 중입니다.",
    //   Completed = "작업이 완료되었습니다.",
    // 정답
    TaskStatus["Pending"] = "Pending";
    TaskStatus["InProgress"] = "InProgress";
    TaskStatus["Completed"] = "Completed";
})(TaskStatus || (TaskStatus = {}));
function getStatusMessage(status) {
    // 내 풀이
    // return status;
    switch (status) {
        case TaskStatus.Pending:
            return "작업이 대기중입니다.";
        case TaskStatus.InProgress:
            return "작업이 진행중입니다.";
        case TaskStatus.Completed:
            return "작업이 완료되었습니다";
        default:
            return "모름.";
    }
}
// 테스트 코드
console.log(getStatusMessage(TaskStatus.Pending)); // "작업이 대기 중입니다."
console.log(getStatusMessage(TaskStatus.InProgress)); // "작업이 진행 중입니다."
console.log(getStatusMessage(TaskStatus.Completed)); // "작업이 완료되었습니다."
