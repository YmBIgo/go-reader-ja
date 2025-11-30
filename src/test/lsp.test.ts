import * as assert from 'assert';
import {
    getFunctionContentFromLineAndCharacter,
    getFileLineAndCharacterFromFunctionName
} from "../core/lsp";
import kubelet_content from "./stub/lsp/kubelet_content.json";
import kubectl_cmd_content from "./stub/lsp/kubectl_cmd_content.json";
import path from "path";

// please edit pathToYourDirectory when you want to test it.
const pathToYourDirectory = "/Users/kazuyakurihara/Documents/work/llm/OJT/go-reader-ja"

suite('Extension LSP', () => {
    // getFunctionContentFromLineAndCharacter
    // 行数・何文字目・ファイルパスから、関数の内容を取得
    // resolution.rb
    test("getFunctionContentFromLineAndCharacter kubelet.go", async() => {
        const stubFilePath = path.resolve(pathToYourDirectory, "src", "test", "stub", "lsp", "kubelet.go");
        for (let i = 0; i < kubelet_content.length; i++) {
            const currentFileContent = kubelet_content[i];
            const functionContent = await getFunctionContentFromLineAndCharacter(
                stubFilePath,
                currentFileContent.line,
                currentFileContent.character
            );
            console.log("function content diff", functionContent.length, currentFileContent.functionContent.length);
            assert.strictEqual(functionContent, currentFileContent.functionContent);
        }
    });
    test("getFunctionContentFromLineAndCharacter cmd.go", async () => {
        const stubFilePath = path.resolve(pathToYourDirectory, "src", "test", "stub", "lsp", "cmd.go");
        for (let i = 0; i < kubectl_cmd_content.length; i++) {
            const currentFileContent = kubectl_cmd_content[i];
            const functionContent = await getFunctionContentFromLineAndCharacter(
                stubFilePath,
                currentFileContent.line,
                currentFileContent.character
            );
            console.log("function content diff", functionContent.length, currentFileContent.functionContent.length);
            assert.strictEqual(functionContent, currentFileContent.functionContent);
        }
    })

    // getFileLineAndCharacterFromFunctionName
    // 関数の先頭１行目とファイルパスから、行数・何文字目かを取得
    // kubelet.go isFirst
    test('getFileLineAndCharacterFromFunctionName isFirst kubelet.go', async() => {
        const stubFilePath = path.resolve(pathToYourDirectory, "src", "test", "stub", "lsp", "kubelet.go");
        for(let i = 0; i < kubelet_content.length; i++) {
            const currentFileContent = kubelet_content[i];
            const [line, character] = await getFileLineAndCharacterFromFunctionName(
                stubFilePath,
                currentFileContent.firstLine,
                currentFileContent.firstLine,
                true
            );
            console.log("current kubelet.go : ", currentFileContent.line, currentFileContent.character);
            assert.strictEqual(currentFileContent.queryLine, line);
            assert.strictEqual(currentFileContent.queryCharacter, character);
        }
    });
    // kubelet.go !isFirst
    test('getFileLineAndCharacterFromFunctionName !isFirst kubelet.go', async() => {
        const stubFilePath = path.resolve(pathToYourDirectory, "src", "test", "stub", "lsp", "kubelet.go");
        for(let i = 0; i < kubelet_content.length; i++) {
            const currentFileContent = kubelet_content[i];
            const [line, character] = await getFileLineAndCharacterFromFunctionName(
                stubFilePath,
                currentFileContent.firstLine,
                currentFileContent.functionName,
                false
            );
            console.log("current kubelet.go : ", currentFileContent.line, currentFileContent.character);
            assert.strictEqual(currentFileContent.line, line);
            assert.strictEqual(currentFileContent.character, character);
        }
    });
});