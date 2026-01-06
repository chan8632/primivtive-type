// 로그 수준을 나타내는 enum 작성
// 여기에 작성
const enum logtype {
  Start = "Start",
  Error = "Error",
  Debug = "Debug",
}
// 로그 함수 타입을 정의하세요.
// 여기에 작성
// 내 대답
// interface IlogMessage {
//   logMessage: (message: string, level: logtype) => void;
// }
// 정답
type TLogMessage = (message: string, level: logtype) => void;
// 로그 함수 구현
const logMessage: TLogMessage = (message, level) => {
  switch (level) {
    case logtype.Start:
      return console.log("[INFO]" + message);
    case logtype.Error:
      return console.log("[Error]" + message);
    case logtype.Debug:
      return console.log("[Debug]" + message);
    default:
      return console.log("알 수 없음.");
  }
};

// 테스트 코드
logMessage("시스템이 시작되었습니다.", logtype.Start);
logMessage("네트워크 연결 실패!", logtype.Error);
logMessage("디버깅 모드 활성화", logtype.Debug);
