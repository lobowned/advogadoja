"""Inventário das páginas do sitemap: tipo, área, palavras, quase-duplicação e recomendação.

Uso: python -I analyze_pages.py <pasta_html> <programmatic-faqs.ts> <blog-posts.ts> <saida.json>
Lê os HTML baixados por fetch_pages.py (sem JavaScript) e grava um JSON com uma linha por URL.
"""
import json
import re
import sys
import unicodedata
from collections import Counter, defaultdict

from bs4 import BeautifulSoup

HTMLDIR, FAQS_TS, POSTS_TS, OUT = sys.argv[1:5]
SITE = "https://riccioadvocacia.online"

# ---------------------------------------------------------------- dados do repositório (só leitura)
faq_src = open(FAQS_TS, encoding="utf-8").read()
FAQ_AREA = dict(re.findall(r"slug:\s*['\"]([^'\"]+)['\"].*?area:\s*['\"]([a-z]+)['\"]", faq_src, re.S))

posts_src = open(POSTS_TS, encoding="utf-8").read()
POST_SOURCE_WORDS = {}
POST_CATEGORY = {}
for m in re.finditer(r'slug:\s*"([^"]+)"(.*?)content:\s*`(.*?)`', posts_src, re.S):
    slug, mid, content = m.group(1), m.group(2), m.group(3)
    cat = re.search(r'category:\s*"([^"]+)"', mid)
    exc = re.search(r'excerpt:\s*"((?:[^"\\]|\\.)*)"', mid)
    txt = BeautifulSoup(content, "lxml").get_text(" ")
    if exc:
        txt = exc.group(1) + " " + txt
    POST_SOURCE_WORDS[slug] = len([t for t in txt.split() if re.search(r"\w", t)])
    POST_CATEGORY[slug] = cat.group(1) if cat else ""

# ---------------------------------------------------------------- classificação
AREA_SLUG = {
    "trabalhista": "trabalhista",
    "previdenciario": "previdenciario",
    "consumidor": "consumidor",
    "familia": "familia",
    "civil": "civil",
    "criminal": "penal",
    "penal": "penal",
}
CITY_SLUGS = [
    "vitoria-da-conquista", "vitoria-conquista", "feira-de-santana", "feira-santana", "lauro-de-freitas",
    "lauro-freitas", "porto-seguro", "salvador", "camacari", "itabuna", "ilheus", "juazeiro", "barreiras",
    "jequie", "alagoinhas", "polo-petroquimico",
]
CITY_NAME = {
    "vitoria-da-conquista": "Vitória da Conquista", "vitoria-conquista": "Vitória da Conquista",
    "feira-de-santana": "Feira de Santana", "feira-santana": "Feira de Santana",
    "lauro-de-freitas": "Lauro de Freitas", "lauro-freitas": "Lauro de Freitas", "porto-seguro": "Porto Seguro",
    "salvador": "Salvador", "camacari": "Camaçari", "itabuna": "Itabuna", "ilheus": "Ilhéus",
    "juazeiro": "Juazeiro", "barreiras": "Barreiras", "jequie": "Jequié", "alagoinhas": "Alagoinhas",
    "polo-petroquimico": "Camaçari",
}
# Para a similaridade "sem o nome da cidade": nomes e gentílicos viram um só marcador.
CITY_MASK = [
    "vitória da conquista", "vitoria da conquista", "feira de santana", "lauro de freitas", "porto seguro",
    "salvador", "camaçari", "camacari", "itabuna", "ilhéus", "ilheus", "juazeiro", "barreiras", "jequié",
    "jequie", "alagoinhas", "soteropolitanos", "soteropolitano", "soteropolitana", "feirenses", "feirense",
    "conquistenses", "conquistense", "camaçarienses", "camaçariense", "itabunenses", "itabunense",
    "ilheenses", "ilheense", "juazeirenses", "juazeirense", "barreirenses", "barreirense", "jequieenses",
    "jequieense", "alagoinhenses", "alagoinhense", "porto-segurenses", "porto-segurense",
]
CITY_MASK_RE = re.compile(r"\b(" + "|".join(re.escape(c) for c in sorted(CITY_MASK, key=len, reverse=True)) + r")\b")

AREA_HUBS = {f"/advogado-{k}": v for k, v in AREA_SLUG.items() if k != "penal"}
CONSUMER_LANDINGS = {
    "/advogado-problemas-voo", "/advogado-negativacao-indevida", "/advogado-plano-saude-cobertura-negada",
    "/advogado-cobranca-indevida", "/advogado-produto-defeituoso", "/fraude-bancaria", "/advogado-cartao-consignado",
}
CALC_AREA = {
    "/calculadora-trabalhista": "trabalhista", "/calculadora-horas-extras": "trabalhista",
    "/calculadora-insalubridade": "trabalhista", "/calculadora-seguro-desemprego": "trabalhista",
    "/calculadora-fgts": "trabalhista", "/calculadora-pensao": "familia", "/calculadora-partilha-bens": "familia",
    "/calculadora-aposentadoria": "previdenciario", "/calculadora-auxilio-doenca": "previdenciario",
    "/calculadora-bpc-loas": "previdenciario", "/calculadora-pensao-morte": "previdenciario",
    "/calculadora-atualizacao-divida": "civil", "/calculadora-aluguel-atrasado": "civil",
    "/calculadora-devolucao-dobro": "consumidor", "/calculadoras": "geral",
}
# Perguntas que o arquivo de dados marca como "geral" mas tratam de Juizado Especial Cível (causas de
# consumo e cíveis): área corrigida pelo assunto da página.
FAQ_AREA_OVERRIDE = {
    "juizado-especial-salvador-onde-fica": "civil",
    "juizado-especial-feira-de-santana": "civil",
    "juizado-especial-vitoria-conquista": "civil",
    "juizado-especial-itabuna": "civil",
}


def city_of(path):
    last = path.rstrip("/").split("/")[-1]
    for c in CITY_SLUGS:
        if re.search(rf"(^|-){re.escape(c)}(-bahia)?$", last) or re.search(rf"(^|-){re.escape(c)}(-|$)", last):
            return CITY_NAME[c]
    return ""


def classify(path):
    """Devolve (tipo, subtipo, area, area_no_arquivo)."""
    p = path.rstrip("/") or "/"
    seg = p.strip("/").split("/")
    if p == "/":
        return "home", "", "geral", ""
    if p in AREA_HUBS:
        return "área", "página da área", AREA_HUBS[p], ""
    if p == "/criminal":
        return "área", "landing da área", "penal", ""
    if p == "/advogado-trabalhista-online":
        return "área", "landing da área", "trabalhista", ""
    if p == "/prev":
        return "área", "landing da área", "previdenciario", ""
    if p == "/riccioadvocacia":
        return "área", "landing trabalho + INSS", "geral", ""
    if p in ("/prev/sobre", "/prev/contato"):
        return "institucional", "site do INSS (/prev)", "previdenciario", ""
    if p.startswith("/prev/"):
        return "área", "landing de assunto", "previdenciario", ""
    if p in CONSUMER_LANDINGS:
        return "área", "landing de assunto", "consumidor", ""
    if p.startswith("/liminar-"):
        return "liminar", "landing de liminar (plano de saúde)", "consumidor", ""
    if p == "/advogado-bahia":
        return "cidade", "estado (índice das cidades)", "geral", ""
    if seg[0] == "advogado" and len(seg) == 2:
        return "cidade", "", "geral", ""
    m = re.match(r"^/advogado-(trabalhista|previdenciario|consumidor|familia|civil|criminal)-(.+)$", p)
    if m and m.group(2) != "online":
        return "cidade-área", "", AREA_SLUG[m.group(1)], ""
    if p == "/artigos":
        return "other", "índice dos artigos", "geral", ""
    if seg[0] == "artigos" and len(seg) == 3:
        niche = AREA_SLUG.get(seg[1], seg[1])
        if seg[1] == "consumidor" and city_of(p):
            return "artigo-local", "", niche, ""
        return "artigo", "", niche, ""
    if p == "/perguntas":
        return "other", "índice das perguntas", "geral", ""
    if seg[0] == "perguntas" and len(seg) == 2:
        data_area = FAQ_AREA.get(seg[1], "")
        area = FAQ_AREA_OVERRIDE.get(seg[1], data_area or "geral")
        return "pergunta", ("pergunta local" if city_of(p) else ""), area, data_area
    if p == "/blog":
        return "other", "índice do blog", "consumidor", ""
    if seg[0] == "blog" and len(seg) == 2:
        cat = POST_CATEGORY.get(seg[1], "")
        area = {"Consumidor": "consumidor", "Financeiro": "consumidor", "Trânsito": "civil"}.get(cat, "consumidor")
        return "blog", f"categoria no blog: {cat}" if cat else "", area, ""
    if p in CALC_AREA:
        return "calculadora", ("índice das calculadoras" if p == "/calculadoras" else ""), CALC_AREA[p], ""
    if seg[0] == "guia" and len(seg) == 2:
        return "guia", "guia pilar", AREA_SLUG.get(seg[1], seg[1]), ""
    if p in ("/privacidade", "/termos-de-uso", "/advogado-gilberto-riccio"):
        return "institucional", "", "geral", ""
    if p in ("/como-conferir-precatorio-de-familiar-falecido", "/vender-precatorio-o-que-saber-antes"):
        return "guia", "precatório", "civil", ""
    return "other", "", "geral", ""


# ---------------------------------------------------------------- texto
TAGS = (
    "strong|blockquote|section|article|thead|tbody|table|small|span|code|div|h1|h2|h3|h4|h5|h6|"
    "ul|ol|li|em|tr|td|th|br|hr|p|a|b|i|u"
)
# Restos de HTML que aparecem como texto no HTML pré-montado dos posts do /blog (o "<" virou "&lt;" e o
# ">" foi apagado): "<p class="mb-4"Texto", "<strongpalavra</strong". Sem re.I de propósito.
LEFTOVER_TAG_RE = re.compile(r"</?(?:" + TAGS + r')(?:\s+[\w:-]+="[^"]*")*\s*/?')


def words(text):
    return [t for t in text.split() if re.search(r"\w", t)]


def norm_tokens(text, mask_city=False):
    t = text.lower()
    if mask_city:
        t = CITY_MASK_RE.sub(" xcidadex ", t)
    return re.findall(r"[^\W_]+", t)


def shingles(tokens, k=5):
    if len(tokens) < k:
        return {hash(tuple(tokens))} if tokens else set()
    return {hash(tuple(tokens[i : i + k])) for i in range(len(tokens) - k + 1)}


def jaccard(a, b):
    if not a or not b:
        return 0.0
    inter = len(a & b)
    return inter / (len(a) + len(b) - inter)


def is_internal(href):
    return bool(href) and (href.startswith("/") or href.startswith(SITE))


def main_text(main):
    """Texto do <main> sem o rodapé, sem <nav> e sem as listas que só têm links internos (e o título delas)."""
    removed_lists = []
    for nav in main.find_all("nav"):
        nav.decompose()
    for p in main.find_all("p"):
        if p.get_text(" ", strip=True).startswith("Riccio Advocacia · Dr."):
            p.decompose()
    for lst in main.find_all(["ul", "ol"]):
        lis = lst.find_all("li", recursive=False)
        if not lis:
            continue
        pure = True
        for li in lis:
            a = li.find_all("a")
            if len(a) != 1 or not is_internal(a[0].get("href", "")):
                pure = False
                break
            if li.get_text(" ", strip=True) != a[0].get_text(" ", strip=True):
                pure = False
                break
        if pure:
            prev = lst.find_previous_sibling()
            if prev is not None and prev.name in ("h2", "h3", "h4"):
                removed_lists.append(prev.get_text(" ", strip=True))
                prev.decompose()
            lst.decompose()
    return main.get_text(" ", strip=True), removed_lists


# ---------------------------------------------------------------- leitura das páginas
meta = json.load(open(f"{HTMLDIR}/_meta.json", encoding="utf-8"))
rows = []
for rec in meta:
    url = rec["url"]
    path = url.replace(SITE, "") or "/"
    raw = open(f"{HTMLDIR}/{rec['i']:03d}.html", encoding="utf-8", errors="replace").read()
    soup = BeautifulSoup(raw, "lxml")
    head = soup.head or soup
    titles = [t.get_text(" ", strip=True) for t in head.find_all("title")]
    descs = [m.get("content", "") for m in soup.find_all("meta", attrs={"name": re.compile(r"^description$", re.I)})]
    robots = [
        f"{m.get('name').lower()}: {m.get('content', '')}"
        for m in soup.find_all("meta", attrs={"name": re.compile(r"^(robots|googlebot)$", re.I)})
    ]
    canon = [
        l.get("href", "")
        for l in soup.find_all("link")
        if "canonical" in [x.lower() for x in (l.get("rel") or [])]
    ]
    refresh = [m.get("content", "") for m in soup.find_all("meta", attrs={"http-equiv": re.compile("refresh", re.I)})]
    root = soup.find("div", id="root")
    main = root.find("main") if root else None
    all_h1 = [h.get_text(" ", strip=True) for h in soup.find_all("h1")]
    full_main_text = main.get_text(" ", strip=True) if main else ""
    txt, removed_lists = main_text(main) if main else ("", [])
    garbled = bool(re.search(r'<(?:p|h2|h3|ul|li|strong|div)\b[^<]{0,80}?(class="|>)?', txt)) and "class=\"" in txt
    leftovers = 0
    if garbled:
        leftovers = len(LEFTOVER_TAG_RE.findall(txt))
        txt = LEFTOVER_TAG_RE.sub(" ", txt)
        full_main_text = LEFTOVER_TAG_RE.sub(" ", full_main_text)
    tipo, subtipo, area, area_dados = classify(path)
    rows.append(
        dict(
            i=rec["i"], url=url, caminho=path, tipo=tipo, subtipo=subtipo, area=area, area_no_arquivo=area_dados,
            cidade=city_of(path) if tipo in ("cidade-área", "artigo-local", "pergunta", "cidade") else "",
            status=rec.get("status"), url_final=rec.get("final_url", ""), x_robots=rec.get("x_robots", ""),
            titles=titles, descs=descs, robots=robots, canon=canon, refresh=refresh, h1s=all_h1,
            palavras=len(words(txt)), palavras_com_links=len(words(full_main_text)),
            listas_de_links_retiradas=removed_lists, html_cru_no_texto=garbled, restos_de_tag=leftovers,
            palavras_na_fonte=POST_SOURCE_WORDS.get(path.split("/")[-1]) if tipo == "blog" else None,
            _txt=txt,
        )
    )

# ---------------------------------------------------------------- similaridade
for r in rows:
    toks = norm_tokens(r["_txt"])
    r["_sh"] = shingles(toks)
    r["_shm"] = shingles(norm_tokens(r["_txt"], mask_city=True))

LOCAL_TYPES = {"cidade", "cidade-área", "artigo-local", "pergunta"}
by_type = defaultdict(list)
for r in rows:
    by_type[r["tipo"]].append(r)


def best(r, pool, key):
    bs, bu = 0.0, ""
    for o in pool:
        if o is r:
            continue
        s = jaccard(r[key], o[key])
        if s > bs:
            bs, bu = s, o["caminho"]
    return round(bs, 3), bu


for r in rows:
    r["sim_tipo"], r["irma_tipo"] = best(r, by_type[r["tipo"]], "_sh")
    if r["tipo"] in LOCAL_TYPES:
        r["sim_sem_cidade"], r["irma_sem_cidade"] = best(r, by_type[r["tipo"]], "_shm")
    else:
        r["sim_sem_cidade"], r["irma_sem_cidade"] = None, ""
    r["sim_qualquer"], r["irma_qualquer"] = best(r, rows, "_sh")

# ---------------------------------------------------------------- recomendação
FOCUS = {"trabalhista", "previdenciario", "geral"}
PROG = {"cidade-área", "artigo-local", "cidade", "pergunta", "liminar", "blog"}
for r in rows:
    w, s = r["palavras"], r["sim_tipo"]
    if r["area"] in FOCUS:
        rec, why = "KEEP", "área do foco ou geral"
    elif r["tipo"] in PROG and (w < 500 or s >= 0.6):
        parts = []
        if w < 500:
            parts.append(f"{w} palavras (< 500)")
        if s >= 0.6:
            parts.append(f"similaridade {s:.2f} com {r['irma_tipo']}")
        rec, why = "NOINDEX-CANDIDATE", "; ".join(parts)
    elif r["tipo"] == "artigo" and w >= 1000 and s < 0.6:
        rec, why = "KEEP-OFF-FOCUS", "artigo longo e único fora do foco"
    else:
        if r["tipo"] == "artigo":
            why = f"artigo fora do foco com {w} palavras (< 1.000)"
        elif r["tipo"] in PROG:
            why = f"programática fora do foco, mas com {w} palavras e similaridade {s:.2f}"
        else:
            why = f"{r['tipo']} fora do foco (tipo que a regra não cobre)"
        rec = "REVISAR"
    r["recomendacao"], r["motivo"] = rec, why

# ---------------------------------------------------------------- anomalias técnicas
title_count = Counter(t for r in rows for t in r["titles"][:1])
desc_count = Counter(d for r in rows for d in r["descs"][:1])
h1_count = Counter(h for r in rows for h in r["h1s"][:1])
home_title = next((r["titles"][0] for r in rows if r["caminho"] == "/" and r["titles"]), None)
for r in rows:
    a = []
    own = r["url"].rstrip("/")
    if r["status"] != 200:
        a.append(f"status HTTP {r['status']}")
    if r["url_final"] and r["url_final"].rstrip("/") != own:
        a.append(f"redireciona para {r['url_final']}")
    if r["refresh"]:
        a.append(f"meta refresh: {r['refresh'][0]}")
    if not r["canon"]:
        a.append("sem canonical no HTML")
    elif len(r["canon"]) > 1:
        a.append(f"{len(r['canon'])} canonicals")
    if r["canon"] and any(c.rstrip("/") != own for c in r["canon"]):
        a.append(f"canonical diferente da URL: {r['canon'][0]}")
    rob = " ".join(r["robots"]).lower() + " " + r["x_robots"].lower()
    if "noindex" in rob:
        a.append("noindex")
    if "nofollow" in rob:
        a.append("nofollow")
    if len([x for x in r["robots"] if x.startswith("robots")]) > 1:
        a.append("mais de uma meta robots")
    if len(r["titles"]) != 1:
        a.append(f"{len(r['titles'])} títulos")
    if len(r["descs"]) != 1:
        a.append(f"{len(r['descs'])} meta descriptions")
    if len(r["h1s"]) == 0:
        a.append("sem h1")
    elif len(r["h1s"]) > 1:
        a.append(f"{len(r['h1s'])} h1")
    if r["titles"] and title_count[r["titles"][0]] > 1:
        a.append("título repetido em outra página")
    if r["titles"] and r["caminho"] != "/" and r["titles"][0] == home_title:
        a.append("título igual ao da home")
    if r["descs"] and desc_count[r["descs"][0]] > 1:
        a.append("meta description repetida em outra página")
    if r["h1s"] and h1_count[r["h1s"][0]] > 1:
        a.append("h1 repetido em outra página")
    if r["html_cru_no_texto"]:
        a.append(f"HTML cru aparece como texto no HTML pré-montado ({r['restos_de_tag']} restos de tag)")
    r["anomalias"] = a

# ---------------------------------------------------------------- famílias de quase-duplicadas
# Componentes ligados (dentro do mesmo tipo) por pares com similaridade >= limiar; média de todos os pares.
import statistics
from itertools import combinations


def families(thr):
    out = []
    for tipo, pool in by_type.items():
        parent = {id(r): id(r) for r in pool}

        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        for a, b in combinations(pool, 2):
            if jaccard(a["_sh"], b["_sh"]) >= thr:
                parent[find(id(a))] = find(id(b))
        comps = defaultdict(list)
        for r in pool:
            comps[find(id(r))].append(r)
        for c in comps.values():
            if len(c) < 2:
                continue
            pairs = [jaccard(a["_sh"], b["_sh"]) for a, b in combinations(c, 2)]
            pairs_m = [jaccard(a["_shm"], b["_shm"]) for a, b in combinations(c, 2)]
            out.append(
                dict(
                    limiar=thr, tipo=tipo, n=len(c), areas=sorted({r["area"] for r in c}),
                    media=round(statistics.mean(pairs), 3), minimo=round(min(pairs), 3), maximo=round(max(pairs), 3),
                    media_sem_cidade=round(statistics.mean(pairs_m), 3), paginas=sorted(r["caminho"] for r in c),
                )
            )
    return sorted(out, key=lambda x: (-x["media"], -x["n"]))


# Famílias por molde (tipo + área + prefixo do endereço), para medir o grupo inteiro mesmo quando
# os pares ficam abaixo do limiar.
def template_key(r):
    p, t = r["caminho"], r["tipo"]
    if t == "cidade-área":
        return f"cidade-área {r['area']}"
    if t == "pergunta":
        last = p.split("/")[-1]
        for pre in ("procon-", "juizado-especial-", "vara-trabalho-", "inss-", "direitos-trabalhadores-"):
            if last.startswith(pre):
                return f"pergunta {pre.rstrip('-')}*"
        if r["cidade"]:
            return "pergunta local (outras)"
        return f"pergunta {r['area']}"
    if t == "cidade" and p == "/advogado-bahia":
        return None  # índice das cidades, não é do molde
    if t in ("cidade", "artigo-local", "liminar", "blog", "calculadora", "guia"):
        return t
    return None


tpl = defaultdict(list)
for r in rows:
    k = template_key(r)
    if k:
        tpl[k].append(r)
template_families = []
for k, c in tpl.items():
    if len(c) < 2:
        continue
    pairs = [jaccard(a["_sh"], b["_sh"]) for a, b in combinations(c, 2)]
    pairs_m = [jaccard(a["_shm"], b["_shm"]) for a, b in combinations(c, 2)]
    template_families.append(
        dict(
            familia=k, n=len(c), media=round(statistics.mean(pairs), 3), mediana=round(statistics.median(pairs), 3),
            maximo=round(max(pairs), 3), media_sem_cidade=round(statistics.mean(pairs_m), 3),
            palavras_mediana=int(statistics.median(r["palavras"] for r in c)),
            areas=sorted({r["area"] for r in c}),
        )
    )
template_families.sort(key=lambda x: -x["media"])

json.dump(
    {"familias_0.5": families(0.5), "familias_0.6": families(0.6), "moldes": template_families},
    open(OUT.replace(".json", "_familias.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1,
)
json.dump({r["caminho"]: r["_txt"] for r in rows}, open(OUT.replace(".json", "_textos.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=0)

for r in rows:
    for k in ("_txt", "_sh", "_shm"):
        r.pop(k, None)
json.dump(rows, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(Counter(r["recomendacao"] for r in rows))
print(Counter((r["tipo"]) for r in rows))
