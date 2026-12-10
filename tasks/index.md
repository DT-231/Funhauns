# Task order

| ID | Task | Depends on |
|---|---|---|
| T01 | [setup](T01-setup.md) | — |
| T02 | [test-infra](T02-test-infra.md) | T01 |
| T03 | [tokens](T03-tokens.md) | T01,T02 |
| T04 | [content](T04-content.md) | T01,T02 |
| T05 | [shell](T05-shell.md) | T03,T04 |
| T06 | [home](T06-home.md) | T05 |
| T07 | [categories](T07-categories.md) | T05 |
| T08 | [article](T08-article.md) | T04,T05 |
| T09 | [static](T09-static.md) | T05 |
| T10 | [forms](T10-forms.md) | T05,T09 |
| T11 | [content-release](T11-content-release.md) | T06,T07,T08 |
| T12 | [seo](T12-seo.md) | T07,T08,T09,T11 |
| T13 | [qa](T13-qa.md) | T10,T11,T12 |
| T14 | [deploy](T14-deploy.md) | T13 |
| T15 | [commerce](T15-commerce.md) | T14 |
