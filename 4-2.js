// 작업 상태를 나타내는 enum 작성
// 여기에 작성
var TaskStatus;
(function (TaskStatus) {
    TaskStatus["Pending"] = "Pending";
    TaskStatus["InProgress"] = "InProgress";
    TaskStatus["Completed"] = "Completed";
    TaskStatus["Failed"] = "Failed";
})(TaskStatus || (TaskStatus = {}));
function processTask(status, input) {
    // 여기에 구현
    // 내 풀이
    //   if (status === TaskStatus.Pending && typeof input === "string") {
    //     return input.toUpperCase();
    //   } else if (status === TaskStatus.InProgress && typeof input === "string") {
    //     return input.toLowerCase();
    //   } else if (status === TaskStatus.Completed && typeof input === "string") {
    //     return "완료:" + input;
    //   } else if (status === TaskStatus.Failed) {
    //     return "에러: 작업이 실패했습니다.";
    //   } else {
    //     return "에러: 입력값은 문자열이어야 합니다.";
    //   }
    // 정답풀이
    if (typeof input !== "string") {
        throw new Error("입력값은 문자열이어야 합니다");
    }
    switch (status) {
        case TaskStatus.Pending:
            return input.toUpperCase();
        case TaskStatus.InProgress:
            return input.toLowerCase();
        case TaskStatus.Completed:
            return "완료: " + input;
        case TaskStatus.Failed:
            throw new Error("작업이 실패했습니다.");
        default:
            throw new Error("알 수 없다.");
    }
}
// 1. 정상 작동 케이스
try {
    console.log(processTask(TaskStatus.Pending, "task1"));
    console.log(processTask(TaskStatus.InProgress, "TaskA"));
    console.log(processTask(TaskStatus.Completed, "Report1"));
}
catch (error) {
    console.log("여기서는 에러가 안 나야 정상입니다.");
}
console.log("--------------------------------");
// 2. 에러 케이스 테스트 (TaskStatus.Failed)
try {
    // 이 함수는 에러를 'throw' 하므로 console.log가 실행되기 전에 catch로 넘어갑니다.
    processTask(TaskStatus.Failed, "TaskX");
}
catch (error) {
    // 여기서 에러 메시지를 잡아서 출력합니다.
    if (error instanceof Error) {
        console.log("에러: " + error.message);
    }
}
// 3. 에러 케이스 테스트 (잘못된 입력 타입)
try {
    processTask(TaskStatus.Pending, 42);
}
catch (error) {
    if (error instanceof Error) {
        console.log("에러: " + error.message);
        // 출력: 의도된 에러 포착 2: 입력값은 문자열이어야 합니다
    }
}
