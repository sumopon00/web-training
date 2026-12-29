const args: string[] = process.argv;
const target = args[2];
function greet(name?: string): void {
  if (name) {
    console.log(`こんにちは、${name}さん`);
  } else {
    console.log("名前を指定してください")
    process.exit(1);
  }
}

greet(target);