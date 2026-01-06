// 로그 함수 구현
var logMessage = function (message, level) {
    switch (level) {
        case "Start" /* logtype.Start */:
            return console.log("[INFO]" + message);
        case "Error" /* logtype.Error */:
            return console.log("[Error]" + message);
        case "Debug" /* logtype.Debug */:
            return console.log("[Debug]" + message);
        default:
            return console.log("알 수 없음.");
    }
};
// 테스트 코드
logMessage("시스템이 시작되었습니다.", "Start" /* logtype.Start */);
logMessage("네트워크 연결 실패!", "Error" /* logtype.Error */);
logMessage("디버깅 모드 활성화", "Debug" /* logtype.Debug */);
