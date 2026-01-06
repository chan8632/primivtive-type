function getButtonClass(style: "primary" | "secondary" | "danger"): string {
  switch (style) {
    case "primary":
      return "btn-primary";
    case "secondary":
      return "btn-secondary";
    case "danger":
      return "btn-danger";
    default:
      throw new Error("오류발생");
  }
}

// 테스트 코드
console.log(getButtonClass("primary")); // "btn-primary"
console.log(getButtonClass("secondary")); // "btn-secondary"
console.log(getButtonClass("danger")); // "btn-danger"
// try {
//   console.log(getButtonClass("unknown"));
// } catch (error) {
//   console.log(error);
// } // 오류 발생
