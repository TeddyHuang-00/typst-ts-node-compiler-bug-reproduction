import { NodeCompiler } from "@myriaddreamin/typst-ts-node-compiler";

const compiler = NodeCompiler.create({
  workspace: ".",
});
compiler.svg({
  mainFilePath: "./test.typ",
  inputs: {
    args: "Some input string",
  },
});
console.log("This compiles!");

compiler.plainSvg({
  mainFilePath: "./test.typ",
  inputs: {
    args: "Some input string",
  },
});
console.log("This will fail!");
