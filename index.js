import { readFile } from "fs/promises";

const main = async () => {
  const input = await readFile("./test-input.txt", "utf-8");
  console.log(input);
};

main();
