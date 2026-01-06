type RequestData<T> = T extends "text"
  ? string
  : T extends "json"
  ? Record<string, number>
  : T extends "binary"
  ? Uint8Array
  : never;

function processRequest<T extends "text" | "json" | "binary">(
  type: T,
  data: RequestData<T>
): string {
  // 여기에 구현
  if (type === "text") {
    return `Processed: ${data}`;
  } else if (type === "json") {
    return `Processed: ${JSON.stringify(data)}`;
  } else if (type === "binary") {
    return `Processed: ${(data as Uint8Array).join(",")}`;
  }
  throw new Error("지원하지 않는 타입");
}

// 테스트 코드
console.log(processRequest("text", "Hello")); // "Processed: Hello"
console.log(processRequest("json", JSON.parse('{ "key": "value" }'))); // "Processed: [object Object]"
console.log(processRequest("binary", new Uint8Array([72, 101, 108, 108, 111]))); // "Processed: 72,101,108,108,111"
