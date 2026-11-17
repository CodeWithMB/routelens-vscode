import * as ts from "typescript";


export function parseSourceCode(content: string): ts.SourceFile {
    const sourceFile = ts.createSourceFile(
        "sample.ts",
        content,
        ts.ScriptTarget.Latest,
        true
    );

    return sourceFile;
}
const sampleCode = `
const router = Router();
router.get("/", getUsers);
router.post("/login", login);
`;

const sourceFile = parseSourceCode(sampleCode);

console.log(sourceFile);