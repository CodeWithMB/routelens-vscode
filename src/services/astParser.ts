import * as ts from "typescript";

export interface DiscoveredEndpoint {
    method: string;
    path: string;
}

const httpMethods = new Set(["get", "put", "post", "patch", "delete"]);
export function extractEndpoints(
    sourceFile: ts.SourceFile
): DiscoveredEndpoint[]{
    const endpoints: DiscoveredEndpoint[] = [];
    findNodeType(sourceFile, endpoints);
    return endpoints;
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

function findNodeType(node: ts.Node, endpoints: DiscoveredEndpoint[], depth: number = 0): void {
    if(ts.isCallExpression(node)){
        if (ts.isPropertyAccessExpression(node.expression)) {
            // We'll inspect the method name here.
            const methodName = node.expression.name.text;
            if(httpMethods.has(methodName)){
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
        findNodeType(child, endpoints, depth + 1);
    });
}

const sampleCode = `
const router = Router();
router.get("/", getUsers);
router.post("/login", login);
`;

const sourceFile = parseSourceCode(sampleCode);

console.log(sourceFile.statements[1]);

const endpoints = extractEndpoints(sourceFile);
console.log("Discovered endpoints:", endpoints);