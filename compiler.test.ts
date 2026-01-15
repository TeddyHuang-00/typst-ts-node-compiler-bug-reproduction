import { NodeCompiler } from "@myriaddreamin/typst-ts-node-compiler";
import { test, expect, describe, beforeAll } from "bun:test";

let compiler: NodeCompiler;

beforeAll(() => {
  compiler = NodeCompiler.create({
    workspace: ".",
  });
});

describe("Node Compiler", () => {
  describe("svg compilation", () => {
    test("directly compile to svg", () => {
      expect(
        compiler.svg({
          mainFilePath: "./test.typ",
          inputs: {
            args: "Some input string",
          },
        })
      ).toBeString();
    });
    test("indirectly compile to svg", () => {
      const doc = compiler.compile({
        mainFilePath: "./test.typ",
        inputs: {
          args: "Some input string",
        },
      });
      expect(doc.result).toBeDefined();
      // biome-ignore lint/style/noNonNullAssertion: Asserted above
      expect(compiler.svg(doc.result!)).toBeString();
    });
  });
  describe("plain svg compilation", () => {
    test("directly compile to plain svg", () => {
      expect(
        compiler.plainSvg({
          mainFilePath: "./test.typ",
          inputs: {
            args: "Some input string",
          },
        })
      ).toBeString();
    });
    test("indirectly compile to plain svg", () => {
      const doc = compiler.compile({
        mainFilePath: "./test.typ",
        inputs: {
          args: "Some input string",
        },
      });
      expect(doc.result).toBeDefined();
      // biome-ignore lint/style/noNonNullAssertion: Asserted above
      expect(compiler.svg(doc.result!)).toBeString();
    });
  });
});
