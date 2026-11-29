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

export function findNodeType(sourceFile: ts.SourceFile): void {
    ts.forEachChild(sourceFile, (child) => {
        console.log("AST CHILD KIND: ", ts.SyntaxKind[child.kind]);
    })
}
const sampleCode = `
const router = Router();
router.get("/", getUsers);
router.post("/login", login);
`;

const sourceFile = parseSourceCode(sampleCode);

console.log(sourceFile.statements[1]);

findNodeType(sourceFile);