import * as ts from "typescript";

export interface DiscoveredEndpoint {
    method: string;
    path: string;
}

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
    const httpMethods = ["get", "put", "post", "patch", "delete"];
    const endpoints: DiscoveredEndpoint[] = [];

    if(ts.isCallExpression(node)){
        if (ts.isPropertyAccessExpression(node.expression)) {
            // We'll inspect the method name here.
            const methodName = node.expression.name.text;
            if(httpMethods.includes(methodName)){
                const method = methodName.toUpperCase();
                const firstArgument = node.arguments[0];
                if(firstArgument && ts.isStringLiteral(firstArgument)){
                    const routePath = firstArgument.text;
                    console.log("Route Path: ", routePath);
                    endpoints.push({
                        method,
                        path: routePath
                    });
                }
                console.log("Method Name: ", method);
            }
        }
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