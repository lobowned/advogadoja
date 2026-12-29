"""Baixa o HTML (sem JavaScript) de cada URL do sitemap.

Uso: python -I fetch_pages.py <sitemap.xml> <pasta_saida>
Grava <pasta_saida>/<n>.html e <pasta_saida>/_meta.json (status, URL final, cabeçalhos úteis).
Ritmo: no máximo ~4 pedidos por segundo.
"""
import json
import re
import sys
import time
import urllib.error
import urllib.request

UA = "Mozilla/5.0"
sitemap, outdir = sys.argv[1], sys.argv[2]
xml = open(sitemap, encoding="utf-8").read()
urls = re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", xml)
print(f"{len(urls)} URLs no sitemap", flush=True)

meta = []
for i, url in enumerate(urls):
    rec = {"i": i, "url": url}
    for attempt in range(3):
        t0 = time.time()
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "pt-BR,pt;q=0.9"})
            with urllib.request.urlopen(req, timeout=40) as r:
                body = r.read()
                rec.update(
                    status=r.status,
                    final_url=r.geturl(),
                    content_type=r.headers.get("Content-Type", ""),
                    x_robots=r.headers.get("X-Robots-Tag", ""),
                    link_header=r.headers.get("Link", ""),
                    bytes=len(body),
                )
            open(f"{outdir}/{i:03d}.html", "wb").write(body)
            rec.pop("error", None)
            break
        except urllib.error.HTTPError as e:
            rec.update(status=e.code, final_url=e.geturl(), error=f"HTTP {e.code}")
            try:
                open(f"{outdir}/{i:03d}.html", "wb").write(e.read())
            except Exception:
                pass
            break
        except Exception as e:  # rede: tenta de novo
            rec.update(status=None, error=repr(e))
            time.sleep(2 + attempt * 3)
        finally:
            elapsed = time.time() - t0
            if elapsed < 0.25:
                time.sleep(0.25 - elapsed)
    meta.append(rec)
    if i % 25 == 0:
        print(i, rec.get("status"), url, flush=True)

json.dump(meta, open(f"{outdir}/_meta.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
bad = [m for m in meta if m.get("status") != 200]
print(f"fim: {len(meta)} baixadas, {len(bad)} com status diferente de 200", flush=True)
for m in bad:
    print("  ", m)
