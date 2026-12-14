# esteira-canario

Repositório **propositalmente vulnerável**: cada arquivo planta uma falha que a esteira DevSecOps TEM que achar.
Roda toda semana (`canario.ps1` em k8s/esteira). Se algum estágio deixar de detectar a sua falha, a esteira quebrou
e o operador recebe aviso. **Não use este código para nada.** O segredo em `config.js` é falso.

| Falha plantada | Arquivo | Estágio que deve pegar |
|---|---|---|
| chave de API falsa e senha em URL | config.js | secrets (Gitleaks) |
| `eval` com entrada do usuário, `child_process.exec` | server.js | SAST (Semgrep) |
| lodash 4.17.15, minimist 0.0.8 (CVEs) | package.json | SCA (Trivy) |
| bucket S3 público e sem criptografia | infra/main.tf | IaC (Checkov) |
| imagem base node:14 (fim de vida), roda como root | Dockerfile | Hadolint / Trivy imagem / versões (EOL) |
| rota que devolve 500 descrita na OpenAPI | server.js + openapi.json | contrato |
| erro devolve stack trace, sem cabeçalhos de segurança | server.js | smoke |
| página com exceção JavaScript não tratada | server.js (/pagina) | navegador (Chromium) |
| testes cobrem pouco | test/ | cobertura |
| código duplicado, catch vazio, variáveis sem uso | server.js | Sonar (code smell) |
| sem SECURITY.md / CODEOWNERS / plano de incidentes | — | conformidade |
