import * as vscode from 'vscode';
import * as cp from 'child_process';
import * as path from 'path';

const DOCS_URL = 'https://docs.radixdlt.com/';
const EXT_NAME = 'Scrypto Assistant';

/** Checks whether the `scrypto` CLI is available on PATH. */
function scryptoCliAvailable(): Promise<boolean> {
    return new Promise((resolve) => {
        cp.exec('scrypto --version', (error) => resolve(!error));
    });
}

async function ensureCli(): Promise<boolean> {
    if (await scryptoCliAvailable()) {
        return true;
    }
    const action = await vscode.window.showWarningMessage(
        `${EXT_NAME}: o Scrypto CLI não foi encontrado neste computador. Instale o Scrypto CLI para compilar e testar contratos.`,
        'Abrir instruções de instalação',
        'Ignorar'
    );
    if (action === 'Abrir instruções de instalação') {
        await vscode.env.openExternal(vscode.Uri.parse(DOCS_URL));
    }
    return false;
}

/** Runs a scrypto command in a dedicated integrated terminal. */
async function runInTerminal(command: string, terminalName: string): Promise<void> {
    if (!(await ensureCli())) {
        return;
    }
    const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
    const terminal = vscode.window.createTerminal({
        cwd: workspaceFolder?.uri.fsPath,
        name: terminalName,
    });
    terminal.show();
    terminal.sendText(command);
}

const BLUEPRINT_TEMPLATE = `use scrypto::prelude::*;

#[blueprint]
mod \${1:my_blueprint} {
    struct \${2:MyBlueprint} {
        vault: Vault,
    }

    impl \${2:MyBlueprint} {
        pub fn instantiate() -> Global<\${2:MyBlueprint}> {
            let vault = Vault::new(XRD);

            Self {
                vault,
            }
            .instantiate()
            .prepare_to_globalize(OwnerRole::None)
            .globalize()
        }

        pub fn deposit(&mut self, bucket: Bucket) {
            self.vault.put(bucket);
        }

        pub fn withdraw(&mut self, amount: Decimal) -> Bucket {
            self.vault.take(amount)
        }
    }
}
`;

async function createBlueprintFile(): Promise<void> {
    const name = await vscode.window.showInputBox({
        placeHolder: 'my_blueprint',
        prompt: 'Nome do blueprint (snake_case)',
        validateInput: (value) =>
            /^[a-z][a-z0-9_]*$/.test(value)
                ? undefined
                : 'Use apenas letras minúsculas, números e underscore, começando com letra.',
    });
    if (!name) {
        return;
    }
    const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
    if (!workspaceFolder) {
        vscode.window.showWarningMessage(
            `${EXT_NAME}: abra uma pasta no VS Code antes de criar um blueprint.`
        );
        return;
    }
    const fileName = `${name}.rs`;
    const filePath = path.join(workspaceFolder.uri.fsPath, 'src', fileName);
    const content = BLUEPRINT_TEMPLATE.replace(/\$\{1:my_blueprint\}/g, name)
        .replace(
            /\$\{2:MyBlueprint\}/g,
            name
                .split('_')
                .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
                .join('')
        )
        .replace(/\$\{\d+:[^}]*\}/g, '');
    await vscode.workspace.fs.writeFile(vscode.Uri.file(filePath), Buffer.from(content, 'utf8'));
    const doc = await vscode.workspace.openTextDocument(vscode.Uri.file(filePath));
    await vscode.window.showTextDocument(doc);
    vscode.window.showInformationMessage(`${EXT_NAME}: blueprint criado em src/${fileName}`);
}

async function newProject(): Promise<void> {
    const name = await vscode.window.showInputBox({
        placeHolder: 'meu-projeto-scrypto',
        prompt: 'Nome do novo projeto Scrypto',
        validateInput: (value) =>
            /^[a-z][a-z0-9-]*$/.test(value)
                ? undefined
                : 'Use apenas letras minúsculas, números e hífen, começando com letra.',
    });
    if (!name) {
        return;
    }
    if (!(await ensureCli())) {
        return;
    }
    const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
    const terminal = vscode.window.createTerminal({
        cwd: workspaceFolder?.uri.fsPath,
        name: 'Scrypto: New Project',
    });
    terminal.show();
    terminal.sendText(`scrypto new-package ${name}`);
    vscode.window.showInformationMessage(
        `${EXT_NAME}: criando o projeto "${name}" no terminal.`
    );
}

export function activate(context: vscode.ExtensionContext): void {
    const newBlueprint = vscode.commands.registerCommand(
        'scrypto-assistant.newBlueprint',
        createBlueprintFile
    );
    const build = vscode.commands.registerCommand('scrypto-assistant.build', () =>
        runInTerminal('scrypto build', 'Scrypto: Build')
    );
    const test = vscode.commands.registerCommand('scrypto-assistant.test', () =>
        runInTerminal('scrypto test', 'Scrypto: Test')
    );
    const newProjectCmd = vscode.commands.registerCommand(
        'scrypto-assistant.newProject',
        newProject
    );

    context.subscriptions.push(newBlueprint, build, test, newProjectCmd);

    // Diagnostics note: warn once per session if the Scrypto CLI is missing.
    void scryptoCliAvailable().then((available) => {
        if (!available) {
            void vscode.window.showInformationMessage(
                `${EXT_NAME}: Scrypto CLI não detectado. Os comandos de build/test precisam dele — veja https://docs.radixdlt.com/ para instalar.`,
                'Abrir documentação'
            ).then((action) => {
                if (action === 'Abrir documentação') {
                    void vscode.env.openExternal(vscode.Uri.parse(DOCS_URL));
                }
            });
        }
    });
}

export function deactivate(): void {
    // Nothing to clean up.
}
