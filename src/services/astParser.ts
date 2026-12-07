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

export function findNodeType(node: ts.Node, depth: number = 0): void {
    if(ts.isCallExpression(node)){
        console.log("Found Expression: ", node.getText());
    }
    console.log(
        " ".repeat(depth * 2) + ts.SyntaxKind[node.kind]
    );

    ts.forEachChild(node, (child) => {
        findNodeType(child, depth + 1);
    });
}

const sampleCode = `
const router = Router();
router.get("/", getUsers);
router.post("/login", login);
`;

const sourceFile = parseSourceCode(sampleCode);

console.log(sourceFile.statements[1]);

findNodeType(sourceFile);