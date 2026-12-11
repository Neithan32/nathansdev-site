# Nathan's Dev

Site pessoal estático criado para o domínio `nathansdev.com.br`.

## Executar localmente

Abra o arquivo `index.html` diretamente no navegador ou use um servidor local:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`.

## Publicar no GitHub Pages

1. Faça o push dos arquivos para o branch `main`.
2. No GitHub, acesse **Settings > Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Escolha o branch `main` e a pasta `/ (root)`.
5. Em **Custom domain**, confirme `nathansdev.com.br`.

O arquivo `CNAME` já contém o domínio personalizado.

## Configurar o DNS

No provedor onde o domínio foi registrado, configure:

- Um registro `A` para `@` apontando para `185.199.108.153`
- Um registro `A` para `@` apontando para `185.199.109.153`
- Um registro `A` para `@` apontando para `185.199.110.153`
- Um registro `A` para `@` apontando para `185.199.111.153`
- Um registro `CNAME` para `www` apontando para `Neithan32.github.io`

A propagação do DNS pode levar algumas horas. Depois disso, habilite
**Enforce HTTPS** nas configurações do GitHub Pages.
