"""Gera o CSV e o Markdown do inventário a partir de pages.json (saída de analyze_pages.py).

Uso: python -I make_report.py <pages.json> <saida.csv> <saida.md>
"""
import csv
import json
import statistics
import sys
from collections import Counter, defaultdict

PAGES, OUT_CSV, OUT_MD = sys.argv[1:4]
rows = json.load(open(PAGES, encoding="utf-8"))
fam = json.load(open(PAGES.replace(".json", "_familias.json"), encoding="utf-8"))
by_path = {r["caminho"]: r for r in rows}

TYPE_ORDER = ["home", "área", "artigo", "artigo-local", "pergunta", "cidade", "cidade-área", "calculadora",
              "liminar", "blog", "guia", "institucional", "other"]
AREA_ORDER = ["trabalhista", "previdenciario", "geral", "consumidor", "familia", "penal", "civil"]
REC_ORDER = ["KEEP", "NOINDEX-CANDIDATE", "KEEP-OFF-FOCUS", "REVISAR"]
AL = {"trabalhista": "trabalhista", "previdenciario": "previdenciário", "geral": "geral",
      "consumidor": "consumidor", "familia": "família", "penal": "penal", "civil": "cível"}

# Sinais de busca e visitas anotados em _planos/SEO-MEDICAO.md (painel do Lovable e Search Console).
# Só para não decidir às cegas: nenhum desses números separa robô de gente.
VISITAS = {
    "/blog/recall-veiculos-indenizacao-consumidor": "14 visitas em 90 dias até 28/12, todas as origens",
    "/perguntas/loja-pode-negar-troca-sem-nota-fiscal": "13 visitas em 90 dias até 28/12, todas as origens",
    "/artigos/previdenciario/auxilio-reclusao": "12 visitas em 90 dias até 28/12, todas as origens",
    "/riccioadvocacia": "9 visitas da busca em 90 dias até 08/11",
    "/calculadoras": "4 visitas da busca em 90 dias até 08/11",
    "/artigos/consumidor/plano-saude-negou-camacari": "2 visitas da busca em 90 dias até 08/11",
    "/calculadora-bpc-loas": "2 visitas da busca em 90 dias até 08/11",
    "/blog/problemas-pacotes-viagem-cancelamento": "1 visita da busca em 30 dias até 09/11",
    "/artigos/consumidor/terminei-de-pagar-consorcio-e-agora": "3 das 5 primeiras impressões do domínio, 05 a 07/11",
}


def br(x, nd=2):
    return f"{x:.{nd}f}".replace(".", ",")


def milhar(n):
    return f"{n:,}".replace(",", ".")


# ---------------------------------------------------------------- CSV (vírgula como separador, ponto decimal)
cols = [
    ("url", lambda r: r["url"]),
    ("tipo", lambda r: r["tipo"]),
    ("subtipo", lambda r: r["subtipo"]),
    ("area", lambda r: r["area"]),
    ("area_no_arquivo_de_perguntas", lambda r: r["area_no_arquivo"]),
    ("cidade", lambda r: r["cidade"]),
    ("recomendacao", lambda r: r["recomendacao"]),
    ("motivo", lambda r: r["motivo"]),
    ("palavras_texto_principal", lambda r: r["palavras"]),
    ("palavras_incluindo_listas_de_links", lambda r: r["palavras_com_links"]),
    ("palavras_na_fonte_blog", lambda r: "" if r["palavras_na_fonte"] is None else r["palavras_na_fonte"]),
    ("similaridade_max_mesmo_tipo", lambda r: f"{r['sim_tipo']:.3f}"),
    ("mais_parecida_mesmo_tipo", lambda r: r["irma_tipo"]),
    ("similaridade_sem_nome_da_cidade", lambda r: "" if r["sim_sem_cidade"] is None else f"{r['sim_sem_cidade']:.3f}"),
    ("mais_parecida_sem_nome_da_cidade", lambda r: r["irma_sem_cidade"]),
    ("similaridade_max_qualquer_tipo", lambda r: f"{r['sim_qualquer']:.3f}"),
    ("mais_parecida_qualquer_tipo", lambda r: r["irma_qualquer"]),
    ("sinais_registrados_seo_medicao", lambda r: VISITAS.get(r["caminho"], "")),
    ("status_http", lambda r: r["status"]),
    ("url_final", lambda r: r["url_final"]),
    ("title", lambda r: " | ".join(r["titles"])),
    ("meta_description", lambda r: " | ".join(r["descs"])),
    ("h1", lambda r: " | ".join(r["h1s"])),
    ("meta_robots", lambda r: " | ".join(r["robots"])),
    ("x_robots_tag", lambda r: r["x_robots"]),
    ("canonical", lambda r: " | ".join(r["canon"])),
    ("anomalias", lambda r: "; ".join(r["anomalias"])),
]
with open(OUT_CSV, "w", encoding="utf-8-sig", newline="") as fh:
    w = csv.writer(fh)
    w.writerow([c for c, _ in cols])
    for r in sorted(rows, key=lambda r: r["i"]):
        w.writerow([fn(r) for _, fn in cols])

# ---------------------------------------------------------------- números usados no texto
n = len(rows)
recs = Counter(r["recomendacao"] for r in rows)
cand = [r for r in rows if r["recomendacao"] == "NOINDEX-CANDIDATE"]
kof = [r for r in rows if r["recomendacao"] == "KEEP-OFF-FOCUS"]
rev = [r for r in rows if r["recomendacao"] == "REVISAR"]
cand_by_words = sum(1 for r in cand if r["palavras"] < 500)
cand_by_sim = sum(1 for r in cand if r["sim_tipo"] >= 0.6)
max_sim_cand = max(r["sim_tipo"] for r in cand)
pairs_over_06 = sum(1 for r in rows if r["sim_tipo"] >= 0.6)
thin_all = sum(1 for r in rows if r["palavras"] < 500)
rest = [r for r in rows if r["recomendacao"] != "NOINDEX-CANDIDATE"]
thin_rest = sum(1 for r in rest if r["palavras"] < 500)
PROG = {"cidade-área", "artigo-local", "cidade", "pergunta", "liminar", "blog"}
thin_rest_focus_prog = [r for r in rest if r["palavras"] < 500 and r["tipo"] in PROG and r["area"] in ("trabalhista", "previdenciario", "geral")]
foco_perg = [r["palavras"] for r in rows if r["tipo"] == "pergunta" and r["area"] in ("trabalhista", "previdenciario", "geral")]
foco_ca = [r["palavras"] for r in rows if r["tipo"] == "cidade-área" and r["area"] in ("trabalhista", "previdenciario")]
cid = [r for r in rows if r["tipo"] == "cidade" and r["caminho"] != "/advogado-bahia"]
cid_sim = [r["sim_tipo"] for r in cid]
cid_simm = [r["sim_sem_cidade"] for r in cid]
blog_garbled = [r for r in rows if r["html_cru_no_texto"]]
nocanon = [r for r in rows if not r["canon"]]
canon_diff = [r for r in rows if r["canon"] and any(c.rstrip("/") != r["url"].rstrip("/") for c in r["canon"])]
noidx = [r for r in rows if any("noindex" in x.lower() for x in r["robots"]) or "noindex" in r["x_robots"].lower()]
not200 = [r for r in rows if r["status"] != 200]
redir = [r for r in rows if r["url_final"].rstrip("/") != r["url"].rstrip("/")]
h1dup = [r for r in rows if any(a.startswith("h1 repetido") for a in r["anomalias"])]
tdup = [r for r in rows if any(a.startswith("título repetido") for a in r["anomalias"])]
ddup = [r for r in rows if any(a.startswith("meta description repetida") for a in r["anomalias"])]
nearly_empty = sorted([r for r in rows if r["palavras"] < 50 and r["subtipo"].find("índice") < 0
                       and r["caminho"] not in ("/advogado-bahia",)], key=lambda r: r["palavras"])
robots_vals = Counter(" || ".join(r["robots"]) for r in rows)

L = []
add = L.append

add("# Inventário das páginas do sitemap: o que fica e o que pode sair do Google")
add("")
add("riccioadvocacia.online, os 373 endereços do sitemap, medidos em 28/12/2026 à noite. Trabalho só de leitura: nenhuma página "
    "foi alterada. Os endereços abaixo aparecem sem o domínio (https://riccioadvocacia.online). Dados completos, uma linha por "
    "endereço, em `_planos/inventario-paginas.csv`.")
add("")
add("## Como foi feito")
add("")
add("Baixei sem JavaScript cada endereço do sitemap no ar (idêntico ao `public/sitemap.xml`) e li o texto do HTML pré-montado, "
    "sem o rodapé, sem o bloco \"Links relacionados\" e sem as listas que só têm links internos, como \"Perguntas relacionadas\". "
    "Contei as palavras desse texto principal e comparei cada página com todas as do mesmo tipo por trechos de 5 palavras seguidas "
    "(índice de Jaccard: 0 = nada em comum, 1 = iguais); a medida \"sem cidade\" repete a conta trocando o nome da cidade por um "
    "marcador, para mostrar quando o texto é o mesmo molde. Regra pedida: candidata a noindex = área fora do foco (nem trabalhista, "
    "nem previdenciário, nem geral) + tipo programático (cidade-área, artigo local, cidade, pergunta, liminar, blog) + menos de "
    "500 palavras ou similaridade de 0,60 ou mais com uma irmã.")
add("")
add("## Em poucas linhas")
add("")
add(f"São {recs['NOINDEX-CANDIDATE']} candidatas a noindex, e todas entram pela contagem de palavras: nenhuma página do site chega "
    f"a 0,60 de similaridade com outra do mesmo tipo (a maior entre as candidatas é {br(max_sim_cand)}). Ou seja, o problema "
    f"dessas páginas é serem curtas, não serem cópias. O único grupo com cara de molde é o das 12 páginas de cidade "
    f"(`/advogado/<cidade>`): {br(min(cid_sim))} a {br(max(cid_sim))} de similaridade, e {br(min(cid_simm))} a {br(max(cid_simm))} "
    f"quando se tira o nome da cidade. Pela regra elas ficam, porque são de trabalho e INSS (área geral).")
add("")
add(f"Hoje {thin_all} das {n} páginas ({round(100 * thin_all / n)}%) têm menos de 500 palavras de texto principal, contando "
    f"índices e calculadoras. Tirando as {recs['NOINDEX-CANDIDATE']} candidatas, ficariam {len(rest)} páginas indexáveis, "
    f"{thin_rest} delas ({round(100 * thin_rest / len(rest))}%) ainda abaixo de 500 palavras. Dessas, "
    f"{len(thin_rest_focus_prog)} são programáticas do próprio foco e têm o mesmo tamanho das candidatas: as "
    f"{len(foco_ca)} cidade-área de trabalhista e INSS (mediana de {int(statistics.median(foco_ca))} palavras), as "
    f"{len(foco_perg)} perguntas de trabalho, INSS e gerais (mediana de {int(statistics.median(foco_perg))}) e as 13 páginas "
    f"de cidade (as 12 cidades e `/advogado-bahia`). O noindex limpa a parte de fora do foco; o mesmo problema continua "
    f"dentro do foco.")
add("")

# ---------------------------------------------------------------- resumo
add("## Resumo")
add("")
add("| Recomendação | Páginas | O que quer dizer |")
add("|---|---:|---|")
expl = {
    "KEEP": "trabalhista, previdenciário ou geral: fica como está",
    "NOINDEX-CANDIDATE": "fora do foco, programática e curta (ou repetida): candidata a noindex e a sair do sitemap",
    "KEEP-OFF-FOCUS": "artigo fora do foco, com 1.000 palavras ou mais e único: decisão em aberto",
    "REVISAR": "fora do foco, mas fora do alcance da regra (artigo com menos de 1.000 palavras, página de área, guia, "
               "calculadora, landing, ou programática longa e única)",
}
for k in REC_ORDER:
    add(f"| {k} | {recs.get(k, 0)} | {expl[k]} |")
add(f"| Total | {n} | |")
add("")
add("### Páginas por tipo e área")
add("")
areas_present = [a for a in AREA_ORDER if any(r["area"] == a for r in rows)]
add("| Tipo | " + " | ".join(AL[a] for a in areas_present) + " | Total |")
add("|---|" + "---:|" * (len(areas_present) + 1))
tab = defaultdict(Counter)
for r in rows:
    tab[r["tipo"]][r["area"]] += 1
for t in TYPE_ORDER:
    if t in tab:
        add(f"| {t} | " + " | ".join(str(tab[t].get(a, "")) for a in areas_present) + f" | {sum(tab[t].values())} |")
tot = Counter(r["area"] for r in rows)
add("| Total | " + " | ".join(str(tot.get(a, 0)) for a in areas_present) + f" | {n} |")
add("")
add("Tipos: \"área\" reúne as páginas de cada área (`/advogado-trabalhista` etc.), as landings de área (`/prev`, `/criminal`, "
    "`/advogado-trabalhista-online`, `/riccioadvocacia`) e as landings de assunto (`/prev/bpc-loas`, `/fraude-bancaria` etc.). "
    "\"other\" são os índices `/artigos`, `/perguntas` e `/blog`. Nas perguntas, a área vem do arquivo "
    "`src/data/programmatic-faqs.ts`, conferida pelo título; as 4 de Juizado Especial que o arquivo marca como \"geral\" foram "
    "contadas como cível, porque tratam de causas cíveis e de consumo. As 2 páginas de precatório foram contadas como cível.")
add("")
add("### Recomendação por tipo")
add("")
add("| Tipo | " + " | ".join(REC_ORDER) + " |")
add("|---|" + "---:|" * len(REC_ORDER))
rt = defaultdict(Counter)
for r in rows:
    rt[r["tipo"]][r["recomendacao"]] += 1
for t in TYPE_ORDER:
    if t in rt:
        add(f"| {t} | " + " | ".join(str(rt[t].get(k, "")) for k in REC_ORDER) + " |")
add("")

# ---------------------------------------------------------------- candidatas
add(f"## Candidatas a noindex e a sair do sitemap ({len(cand)})")
add("")
add(f"Todas com menos de 500 palavras ({cand_by_words} de {len(cand)}); nenhuma pela similaridade ({cand_by_sim}). "
    "\"Mais parecida\" é a página do mesmo tipo com mais trechos em comum.")
add("")
groups = [
    ("cidade-área", None, "Cidade + área"),
    ("artigo-local", None, "Artigos locais de consumidor"),
    ("liminar", None, "Liminares de plano de saúde"),
    ("pergunta", "consumidor", "Perguntas de consumidor"),
    ("pergunta", "civil", "Perguntas cíveis"),
    ("pergunta", "familia", "Perguntas de família"),
    ("pergunta", "penal", "Perguntas penais"),
]
for tipo, area, label in groups:
    rs = [r for r in cand if r["tipo"] == tipo and (area is None or r["area"] == area)]
    if not rs:
        continue
    add(f"### {label} ({len(rs)})")
    add("")
    add("| Endereço | Área | Palavras | Similaridade máx. | Mais parecida |")
    add("|---|---|---:|---:|---|")
    for r in sorted(rs, key=lambda r: (AREA_ORDER.index(r["area"]), r["caminho"])):
        vis = f" ({VISITAS[r['caminho']]})" if r["caminho"] in VISITAS else ""
        irma = f"`{r['irma_tipo']}`" if r["irma_tipo"] else "nenhuma (0 trechos em comum)"
        add(f"| `{r['caminho']}`{vis} | {AL[r['area']]} | {r['palavras']} | {br(r['sim_tipo'])} | {irma} |")
    add("")
add("Nas liminares, a página React acrescenta uma lista de quatro direitos (cerca de 40 palavras) que não está no HTML "
    "pré-montado; nenhuma chega perto de 500 com ela.")
add("")

# ---------------------------------------------------------------- keep-off-focus
add(f"## KEEP-OFF-FOCUS: artigos longos e únicos fora do foco ({len(kof)})")
add("")
add("Ficam até haver decisão. Pelo SEO-LOOP.md (28/12), quase todas as 226 impressões dos últimos 3 meses vieram de artigos de "
    "consumidor e penal, no começo de novembro; a anotação não diz de quais.")
add("")
add("| Endereço | Área | Palavras | Similaridade máx. |")
add("|---|---|---:|---:|")
for r in sorted(kof, key=lambda r: (AREA_ORDER.index(r["area"]), -r["palavras"])):
    add(f"| `{r['caminho']}` | {AL[r['area']]} | {milhar(r['palavras'])} | {br(r['sim_tipo'])} |")
add("")

# ---------------------------------------------------------------- revisar
add(f"## REVISAR: fora do foco, mas a regra não alcança ({len(rev)})")
add("")
add("A regra pedida não cobre estas páginas. Ficam listadas para a decisão não deixar buraco.")
add("")


def rev_table(rs, extra=None):
    add("| Endereço | Tipo | Área | Palavras | Similaridade máx. | Observação |")
    add("|---|---|---|---:|---:|---|")
    for r in rs:
        obs = (extra(r) if extra else "") or ""
        if r["caminho"] in VISITAS:
            obs = (obs + "; " if obs else "") + VISITAS[r["caminho"]]
        add(f"| `{r['caminho']}` | {r['tipo']} | {AL[r['area']]} | {milhar(r['palavras'])} | {br(r['sim_tipo'])} | {obs} |")
    add("")


al_rev = sorted([r for r in rev if r["tipo"] == "artigo-local"], key=lambda r: r["palavras"])
add(f"### Artigos locais com pouco mais de 500 palavras ({len(al_rev)})")
add("")
add(f"São da mesma família das 8 candidatas (16 artigos locais de consumidor, de 455 a 770 palavras); ficaram de fora só por "
    f"passar do corte ({al_rev[0]['palavras']} a {al_rev[-1]['palavras']} palavras). Se a ideia é tratar o molde, o natural é "
    f"decidir os 16 juntos.")
add("")
rev_table(al_rev)

lp = sorted([r for r in rev if r["tipo"] in ("área",) and r["subtipo"] == "landing de assunto"], key=lambda r: r["palavras"])
hubs = sorted([r for r in rev if r["tipo"] == "área" and r["subtipo"] != "landing de assunto"], key=lambda r: r["caminho"])
add(f"### Landings de assunto e páginas de área fora do foco ({len(lp) + len(hubs)})")
add("")
add("Quatro landings de consumidor são as páginas mais rasas do site: o HTML pré-montado tem de 20 a 30 palavras, e a versão "
    "React (título, subtítulo e quatro direitos, sem perguntas) fica em torno de 60 a 80. Se o critério é \"fora do foco e "
    "raso\", elas se encaixam melhor que muitas candidatas; só ficaram fora porque a regra não inclui landings. "
    "`/advogado-cartao-consignado` fala com quem tem desconto no benefício do INSS: o assunto é bancário, mas o público é o do foco.")
add("")


def obs_area(r):
    if r["caminho"] == "/advogado-cartao-consignado":
        return "público do INSS (desconto no benefício)"
    if r["caminho"] == "/criminal":
        return "HTML pré-montado só com título e chamada; a página React tem mais texto"
    if r["subtipo"] == "landing de assunto" and r["palavras"] < 50:
        return "rasa também depois do JavaScript"
    return ""


rev_table(lp + hubs, obs_area)

arts = sorted([r for r in rev if r["tipo"] == "artigo"], key=lambda r: (AREA_ORDER.index(r["area"]), r["palavras"]))
add(f"### Artigos fora do foco com menos de 1.000 palavras ({len(arts)})")
add("")
add(f"Nenhum é curto ({min(r['palavras'] for r in arts)} a {max(r['palavras'] for r in arts)} palavras) nem repetido. "
    "A regra só não diz o que fazer com eles.")
add("")
rev_table(arts)

blogs = sorted([r for r in rev if r["tipo"] == "blog" or r["caminho"] == "/blog"], key=lambda r: r["caminho"])
add(f"### Blog ({len(blogs)})")
add("")
add("Os 12 posts são longos e únicos, por isso não entraram como candidatos. O `/blog` é só o índice deles; se os posts "
    "saírem do Google, o índice pode ir junto. Atenção: no HTML pré-montado dos 12 posts o código HTML aparece como texto "
    "(ver Anomalias); as palavras acima já descontam esses restos e batem com o texto de `src/data/blog-posts.ts`.")
add("")
rev_table(blogs, lambda r: "categoria Trânsito" if r["area"] == "civil" else ("índice do blog" if r["caminho"] == "/blog" else ""))

others = sorted([r for r in rev if r["tipo"] in ("guia", "calculadora")], key=lambda r: (r["tipo"], r["caminho"]))
add(f"### Guias e calculadoras fora do foco ({len(others)})")
add("")


def obs_other(r):
    if "precatorio" in r["caminho"]:
        return "precatório, frente ativa do escritório; não é programática"
    if r["caminho"] == "/calculadora-devolucao-dobro":
        return "HTML pré-montado quase vazio; a calculadora aparece com o JavaScript"
    if r["tipo"] == "guia":
        return "guia pilar longo"
    return "ferramenta; o texto é curto por natureza"


rev_table(others, obs_other)
covered = set(id(r) for r in al_rev + lp + hubs + arts + blogs + others)
leftover = [r for r in rev if id(r) not in covered]
if leftover:
    add("### Outras")
    add("")
    rev_table(leftover)

# ---------------------------------------------------------------- anomalias
add("## Anomalias de canonical e noindex")
add("")
add(f"Nenhuma página com canonical diferente do próprio endereço ({len(canon_diff)}), nenhuma com noindex ({len(noidx)}), "
    f"nenhum cabeçalho X-Robots-Tag, nenhum redirecionamento ({len(redir)}) e todas responderam 200 ({n - len(not200)} de {n}). "
    f"Todas trazem uma única meta robots, \"index, follow\". O robots.txt não bloqueia nenhuma das candidatas, então um noindex "
    f"futuro seria lido pelo Google.")
add("")
for r in nocanon:
    add(f"A única exceção é a home (`{r['caminho']}`), sem canonical no HTML pré-montado. É de propósito: o mesmo arquivo serve de "
        "reserva para endereços sem HTML próprio (`noCanonical` em `scripts/vite-plugin-static-seo.ts`). Depois do JavaScript, "
        "`src/pages/Index.tsx` põe `https://riccioadvocacia.online`, que é o mesmo endereço.")
add("")
add("Este levantamento lê o HTML sem JavaScript. A conferência no navegador (item 37 do SEO-LOOP.md, 28/12) cobriu só as 122 "
    "páginas de trabalhista e INSS; as de fora do foco não foram abertas assim. Foi depois do JavaScript que 6 liminares "
    "chegaram a apontar o canonical para outro domínio. Para cobrir esse ponto sem abrir o navegador, li os 129 arquivos "
    "JavaScript publicados: as 7 liminares apontam para o próprio endereço, e nenhum canonical escrito por extenso usa outro "
    "domínio (o único \"advogadoja.com\" é o e-mail contato@advogadoja.com.br, em `src/lib/prev-config.ts`). Os canonicals "
    "montados por modelo também usam o domínio certo: perguntas, artigos e cidade-área saem do mesmo código das páginas do foco "
    "que passaram na conferência, e os dois modelos só de fora do foco apontam para o próprio endereço "
    "(`src/pages/LocalSEOArticle.tsx` nos artigos locais, `src/pages/BlogArticle.tsx` nos posts do blog).")
add("")
add("### Outras coisas técnicas que apareceram")
add("")
add(f"No HTML pré-montado dos {len(blog_garbled)} posts do `/blog`, o código HTML aparece como texto: o leitor sem JavaScript "
    "(Bing, robôs de IA, a primeira leitura do Google) vê coisas como `<p class=\"mb-4\"Uma multa...`. A causa está em "
    "`scripts/vite-plugin-static-seo.ts`: os posts são HTML e passam por `mdParagraphs`, feita para Markdown, que apaga o `>` e "
    "escapa o `<`. Depois do JavaScript a página aparece certa.")
add("")
if h1dup:
    add("`/advogado-trabalhista` e `/advogado-trabalhista-online` têm o mesmo h1 no HTML pré-montado (\"Advogado Trabalhista "
        "Online\") e títulos que começam igual. Na landing, o h1 pré-montado é tirado do título; o da versão React é \"Demitido? "
        "Entenda os seus direitos\". As duas disputam a mesma busca.")
    add("")
add(f"Títulos repetidos entre páginas: {len(tdup)}. Meta descriptions repetidas: {len(ddup)}. Todas as páginas têm um título, "
    "uma meta description e um h1.")
add("")
add("Para quem for aplicar o noindex: o `index.html` base traz `<meta name=\"robots\" content=\"index, follow\" />` sem "
    "`data-rh`, e `renderHtml` não tira essa tag. Uma página marcada com noindex ficaria com as duas. O Google obedece à mais "
    "restritiva, então funcionaria, mas o limpo é tirar a tag base nessas páginas.")
add("")

# ---------------------------------------------------------------- grupos repetidos
add("## Grupos mais repetidos")
add("")
add("Média da similaridade de todos os pares dentro de cada família de molde (3 páginas ou mais). A coluna \"sem cidade\" "
    "troca o nome da cidade por um marcador.")
add("")
add("| Família | Páginas | Média | Par mais parecido | Média sem cidade | Palavras (mediana) | Recomendação |")
add("|---|---:|---:|---:|---:|---:|---|")
recs_of = defaultdict(Counter)
for r in rows:
    pass
moldes = [m for m in fam["moldes"] if m["n"] >= 3]
label_fam = {
    "cidade": "Cidades (`/advogado/<cidade>`)",
    "pergunta juizado-especial*": "Perguntas de Juizado Especial",
    "cidade-área penal": "Cidade-área criminal",
    "liminar": "Liminares de plano de saúde",
    "cidade-área familia": "Cidade-área família",
    "cidade-área trabalhista": "Cidade-área trabalhista",
    "pergunta procon*": "Perguntas de Procon por cidade",
    "cidade-área previdenciario": "Cidade-área previdenciário",
    "cidade-área consumidor": "Cidade-área consumidor",
    "artigo-local": "Artigos locais de consumidor",
    "pergunta inss*": "Perguntas de INSS por cidade",
    "pergunta direitos-trabalhadores*": "Perguntas de direitos do trabalhador por cidade",
    "blog": "Posts do blog",
}
for m in moldes[:8]:
    members = [r for r in rows if (
        (m["familia"] == "cidade" and r["tipo"] == "cidade" and r["caminho"] != "/advogado-bahia")
        or (m["familia"].startswith("cidade-área ") and r["tipo"] == "cidade-área" and r["area"] == m["familia"].split(" ")[1])
        or (m["familia"] in ("liminar", "artigo-local", "blog", "calculadora", "guia") and r["tipo"] == m["familia"])
        or (m["familia"].startswith("pergunta ") and m["familia"].endswith("*") and r["tipo"] == "pergunta"
            and r["caminho"].split("/")[-1].startswith(m["familia"].split(" ")[1].rstrip("*")))
    )]
    rc = Counter(r["recomendacao"] for r in members)
    rtxt = ", ".join(f"{k} {v}" for k, v in rc.most_common())
    add(f"| {label_fam.get(m['familia'], m['familia'])} | {m['n']} | {br(m['media'])} | {br(m['maximo'])} | "
        f"{br(m['media_sem_cidade'])} | {m['palavras_mediana']} | {rtxt} |")
add("")
core = [c for c in fam["familias_0.5"] if c["tipo"] == "cidade"]
if core:
    c = core[0]
    add(f"O núcleo das cidades: {c['n']} páginas ligadas entre si com 0,50 ou mais (média {br(c['media'])}; "
        f"{br(c['media_sem_cidade'])} sem o nome da cidade): "
        + ", ".join(f"`{p}`" for p in c["paginas"]) + ". O texto próprio de cada cidade é uma frase de contexto, a linha dos "
        "tribunais e três itens de \"Destaques da região\"; a chamada e as três perguntas com resposta são as mesmas, com o nome "
        "da cidade trocado (`src/data/city-page.ts`).")
    add("")
add("Fora das cidades, nenhuma família de 3 páginas ou mais passa de 0,12 de média (o par das Varas do Trabalho, Salvador e "
    "Feira de Santana, fica em 0,19): as páginas de cidade-área, os artigos locais e as perguntas de Procon foram escritos um a um.")
add("")

# ---------------------------------------------------------------- observações
add("## Para a decisão")
add("")
add("A medida foi feita no HTML sem JavaScript. Depois do JavaScript o Google vê a página React, que acrescenta cabeçalho, "
    "rodapé e chamadas iguais em todas as páginas: a similaridade só pode subir, nunca cair, e o texto próprio de cada página "
    "continua o mesmo (a não ser nas landings de componente, comentadas acima).")
add("")
add("Quatro páginas de fora do foco aparecem com algum sinal em `SEO-MEDICAO.md`: `/perguntas/loja-pode-negar-troca-sem-nota-fiscal` "
    "(candidata; 13 visitas em 90 dias, somando todas as origens), `/blog/recall-veiculos-indenizacao-consumidor` (REVISAR; 14), "
    "`/artigos/consumidor/plano-saude-negou-camacari` (REVISAR; 2 visitas da busca até 08/11) e "
    "`/artigos/consumidor/terminei-de-pagar-consorcio-e-agora` (REVISAR; 3 das 5 primeiras impressões do domínio). Nenhum desses "
    "números separa robô de gente; servem só de aviso.")
add("")
add("Sitemap e páginas lidos em 28/12/2026. Os scripts deste levantamento ficaram na pasta temporária da sessão, que pode ser "
    "apagada; para repetir a medida depois do noindex, vale guardá-los no repositório.")
add("")

open(OUT_MD, "w", encoding="utf-8").write("\n".join(L))
print(f"MD: {len(L)} linhas; CSV: {len(rows)} linhas")
print(recs)
print("thin_all", thin_all, "rest", len(rest), "thin_rest", thin_rest, "thin_rest_focus_prog", len(thin_rest_focus_prog))
