"""Gera os cards do README em assets/, nas versoes clara e escura.

Usa apenas dados publicos do GitHub e a biblioteca padrao do Python.
Se alguma consulta falhar, o script para antes de sobrescrever os cards.
"""
import json
import os
import re
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta
from html import escape
from pathlib import Path
from zoneinfo import ZoneInfo

USER = "luizMM"
FRASES = ["AI Engineering", "Cloud e infraestrutura", "Sistemas embarcados"]
# Cards de projeto: arquivo, nome, numero, legenda, descricao em duas linhas e tecnologias.
PROJETOS = [
    ("projeto-agente", "Agente LLM supervisionado", "100%", "local, com Ollama",
     ("Agente que testa segurança web e", "só age com aprovação. Em dupla."), "Python · Qwen3 · Ollama · Docker"),
    ("projeto-barenn", "Barenn", "4,8×", "mais rápida na CPU",
     ("Rede neural em C++ que otimizei", "e depois portei para CUDA."), "C++ · CUDA · AVX2 · OpenMP"),
    ("projeto-gamevault", "GameVault", "7", "serviços da AWS",
     ("Marketplace com pagamentos", "assíncronos, feito em dupla."), "FastAPI · React · Lambda"),
]
# Arquivos de shader que o Unity gera sozinho distorcem o card de linguagens.
LINGUAGENS_IGNORADAS = {"ShaderLab", "HLSL"}
OUT = Path(__file__).resolve().parents[2] / "assets"
API = "https://api.github.com"
FUSO = ZoneInfo("America/Sao_Paulo")

TEMAS = {
    "dark": dict(texto="#e6edf3", fraco="#8b949e", borda="#30363d", cor="#a371f7",
                 trilho="#21262d", niveis=["#1c2129", "#4c2f91", "#6e40c9", "#8957e5", "#bc8cff"]),
    "light": dict(texto="#1f2328", fraco="#59636e", borda="#d0d7de", cor="#8250df",
                  trilho="#eaeef2", niveis=["#ebedf0", "#d8b9ff", "#b083f0", "#8250df", "#5a32a3"]),
}
MESES = "jan fev mar abr mai jun jul ago set out nov dez".split()


# ---------- dados ----------

def get(url):
    headers = {"User-Agent": "profile-cards"}
    token = os.environ.get("GITHUB_TOKEN")
    if token and url.startswith(API):
        headers["Authorization"] = f"Bearer {token}"
    with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=30) as r:
        return r.read().decode()


def api(path):
    return json.loads(get(API + path) or "null")


def ler_dias(html):
    """Extrai {data: (contribuicoes, nivel)} do calendario publico do perfil."""
    totais = {}
    for alvo, texto in re.findall(r'<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<', html):
        n = re.match(r"([\d,]+) contribution", texto)
        totais[alvo] = int(n[1].replace(",", "")) if n else 0
    dias = {}
    for td in re.findall(r"<td[^>]*data-date=[^>]*>", html):
        attr = dict(re.findall(r'([\w-]+)="([^"]*)"', td))
        dias[date.fromisoformat(attr["data-date"])] = (totais[attr["id"]], int(attr["data-level"]))
    if not dias:
        raise RuntimeError("calendario de contribuicoes vazio ou com formato novo")
    return dias


def coletar():
    hoje = date.today()
    perfil = api(f"/users/{USER}")
    repos = api(f"/users/{USER}/repos?per_page=100")
    calendario = f"https://github.com/users/{USER}/contributions"
    anos = range(int(perfil["created_at"][:4]), hoje.year + 1)
    busca = lambda tipo: api("/search/issues?per_page=1&q=" + urllib.parse.quote(f"author:{USER} type:{tipo}"))["total_count"]

    def commits(repo):
        """Horarios locais dos meus commits na branch principal do repositorio."""
        horarios, pagina = [], 1
        while True:
            lista = api(f"/repos/{repo['full_name']}/commits?author={USER}&per_page=100&page={pagina}")
            horarios += [datetime.fromisoformat(c["commit"]["author"]["date"].replace("Z", "+00:00")).astimezone(FUSO) for c in lista]
            if len(lista) < 100:
                return horarios
            pagina += 1

    with ThreadPoolExecutor(6) as pool:
        ultimo_ano = pool.submit(lambda: ler_dias(get(calendario)))
        historico = pool.map(lambda a: ler_dias(get(f"{calendario}?from={a}-01-01&to={a}-12-31")), anos)
        prs, issues = pool.submit(busca, "pr"), pool.submit(busca, "issue")
        meus = [(r, h) for r, h in zip(repos, pool.map(commits, repos)) if h]
        linguagens = {}
        for langs in pool.map(lambda x: api(f"/repos/{x[0]['full_name']}/languages"), meus):
            for nome, tamanho in langs.items():
                if nome not in LINGUAGENS_IGNORADAS:
                    linguagens[nome] = linguagens.get(nome, 0) + tamanho
        todos = {}
        for ano in historico:
            todos.update(ano)
        return dict(
            hoje=hoje, ano=ultimo_ano.result(),
            dias={d: v for d, v in todos.items() if d <= hoje},
            horarios=[h for _, hs in meus for h in hs], commits=sum(len(h) for _, h in meus), prs=prs.result(), issues=issues.result(), n_repos=len(meus),
            repos=sorted(((r["name"], len(h)) for r, h in meus if r["name"] != USER), key=lambda x: -x[1])[:5],
            linguagens=sorted(linguagens.items(), key=lambda x: -x[1]),
        )


def sequencias(dias, hoje):
    """Devolve (inicio, tamanho) da sequencia atual e da maior."""
    maior, inicio, n = (None, 0), None, 0
    for d in sorted(dias):
        if dias[d][0]:
            inicio, n = (inicio, n + 1) if n else (d, 1)
            if n > maior[1]:
                maior = (inicio, n)
        elif d != hoje:  # o dia de hoje ainda pode receber commits
            n = 0
    return (inicio if n else None, n), maior


# ---------- desenho ----------

def num(n):
    return f"{n:,}".replace(",", ".")


def dia(d, com_ano=True):
    return f"{d.day} {MESES[d.month - 1]}" + (f" {d.year}" if com_ano else "")


def svg(w, h, t, titulo, corpo, moldura=True):
    borda = f'<rect x=".5" y=".5" width="{w - 1}" height="{h - 1}" rx="6" fill="none" stroke="{t["borda"]}"/>' if moldura else ""
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img" aria-label="{escape(titulo)}">
<style>text{{font:400 13px -apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans",Helvetica,Arial,sans-serif;fill:{t["texto"]}}}.t{{font-weight:600;font-size:14px;fill:{t["cor"]}}}.f{{fill:{t["fraco"]}}}.p{{font-size:11px}}.b{{font-weight:600}}.g{{font-weight:600;font-size:28px}}</style>
{borda}{corpo}</svg>
'''


def txt(x, y, s, cls="", ancora="start"):
    return f'<text x="{x}" y="{y}" class="{cls}" text-anchor="{ancora}">{escape(str(s))}</text>'


W, H = 400, 190


def card(t, titulo, corpo):
    return svg(W, H, t, titulo, txt(20, 32, titulo, "t") + corpo)


def card_stats(d, t):
    linhas = [("Commits", d["commits"]), ("Pull requests", d["prs"]), ("Issues", d["issues"]), ("Repositórios com commits meus", d["n_repos"])]
    return card(t, "Estatísticas", "".join(
        txt(20, 66 + i * 30, a, "f") + txt(W - 20, 66 + i * 30, num(b), "b", "end") for i, (a, b) in enumerate(linhas)))


def barras(t, itens, rotulo):
    topo, corpo = max(v for _, v in itens), ""
    for i, (nome, v) in enumerate(itens):
        y = 62 + i * 25
        corpo += txt(20, y, nome if len(nome) <= 28 else nome[:27] + "…")
        corpo += f'<rect x="225" y="{y - 8}" width="100" height="6" rx="3" fill="{t["trilho"]}"/>'
        corpo += f'<rect x="225" y="{y - 8}" width="{max(6, 100 * v / topo):.1f}" height="6" rx="3" fill="{t["cor"]}"/>'
        corpo += txt(W - 20, y, rotulo(v), "f", "end")
    return corpo


def card_linguagens(d, t):
    total = sum(v for _, v in d["linguagens"])
    return card(t, "Linguagens mais usadas",
                barras(t, d["linguagens"][:5], lambda v: f"{100 * v / total:.1f}%".replace(".", ",")))


def card_repos(d, t):
    return card(t, "Onde mais contribuí", txt(W - 20, 32, "commits", "f p", "end") + barras(t, d["repos"], num))


def card_sequencia(d, t):
    (ini, n), (ini_m, m) = sequencias(d["dias"], d["hoje"])
    total = sum(v for v, _ in d["dias"].values())

    def periodo(i, k):
        if k < 2:
            return dia(i) if k else ""
        fim = i + timedelta(k - 1)
        return f"{i.day if i.month == fim.month else dia(i, False)} a {dia(fim)}"

    colunas = [(total, "Contribuições", f"desde {min(d['dias']).year}"), (n, "Sequência atual", periodo(ini, n) or "dias"),
               (m, "Maior sequência", periodo(ini_m, m))]
    corpo = "".join(txt(x, 98, num(a), "g", "middle") + txt(x, 124, b, "", "middle") + txt(x, 144, c, "f p", "middle")
                    for x, (a, b, c) in zip((70, 200, 330), colunas))
    corpo += "".join(f'<path d="M{x} 72V146" stroke="{t["borda"]}"/>' for x in (135, 265))
    return card(t, "Sequência de dias", corpo)


def colunas(t, titulo, valores, rotulos, largura):
    """Card com barras verticais; a maior fica em destaque."""
    topo, passo, corpo = max(valores) or 1, (W - 40) / len(valores), ""
    for i, (v, rotulo) in enumerate(zip(valores, rotulos)):
        x, alt = 20 + passo * (i + .5), 84 * v / topo if v else 2
        cor = f'fill="{t["cor"]}"' + ("" if v == topo else ' opacity=".5"') if v else f'fill="{t["trilho"]}"'
        corpo += f'<rect x="{x - largura / 2:.1f}" y="{152 - alt:.1f}" width="{largura}" height="{alt:.1f}" rx="{min(2, alt / 2):.1f}" {cor}/>'
        if v:
            corpo += txt(f"{x:.1f}", f"{146 - alt:.1f}", v, "f n", "middle")
        if rotulo:
            corpo += txt(f"{x:.1f}", 171, rotulo, "f p", "middle")
    return card(t, titulo, "<style>.n{font-size:10px}</style>" + corpo)


def card_horarios(d, t):
    horas = [h.hour for h in d["horarios"]]
    return colunas(t, "Commits por horário", [horas.count(h) for h in range(24)],
                   [f"{h}h" if h % 3 == 0 else "" for h in range(24)], 9)


def card_semana(d, t):
    dias = [h.weekday() for h in d["horarios"]]
    return colunas(t, "Commits por dia da semana", [dias.count(i) for i in range(7)],
                   ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"], 22)


def tom(cor, f):
    return "#" + "".join(f"{int(int(cor[i:i + 2], 16) * f):02x}" for i in (1, 3, 5))


def card_calendario(d, t):
    w, h, tx, ty = 804, 420, 12, 5.4
    ano = {k: v for k, v in d["ano"].items() if k <= d["hoje"]}
    domingo = min(ano) - timedelta((min(ano).weekday() + 1) % 7)
    pico = max(v for v, _ in ano.values()) or 1
    corpo = ""
    ordem = sorted(ano, key=lambda k: (sum(divmod((k - domingo).days, 7)), k))
    for k in ordem:
        s, ds = divmod((k - domingo).days, 7)
        v, nivel = ano[k]
        alt = 4 + 56 * (v / pico) ** .5 if v else 0
        x, y, a, b = 108 + (s - ds) * tx, 70 + (s + ds) * ty, tx * .9, ty * .9
        cor, yt = t["niveis"][nivel], y - alt
        pts = lambda *p: " ".join(f"{px:.1f},{py:.1f}" for px, py in p)
        if v:
            corpo += f'<polygon points="{pts((x - a, yt), (x, yt + b), (x, y + b), (x - a, y))}" fill="{tom(cor, .78)}"/>'
            corpo += f'<polygon points="{pts((x + a, yt), (x, yt + b), (x, y + b), (x + a, y))}" fill="{tom(cor, .6)}"/>'
        corpo += f'<polygon points="{pts((x, yt - b), (x + a, yt), (x, yt + b), (x - a, yt))}" fill="{cor}"/>'
    melhor = max(ano, key=lambda k: ano[k][0])
    corpo += txt(20, 32, "Contribuições no último ano", "t")
    corpo += txt(w - 20, 56, num(sum(v for v, _ in ano.values())), "g", "end") + txt(w - 20, 78, "contribuições", "f", "end")
    corpo += txt(20, h - 46, num(ano[melhor][0]), "g") + txt(20, h - 24, f"no dia mais ativo, {dia(melhor)}", "f")
    return svg(w, h, t, "Calendário 3D de contribuições no último ano", corpo)


def card_projeto(nome, numero, legenda, descricao, techs):
    def desenhar(d, t):
        w = 265
        seta = f'<path d="M{w - 29} 31l8-8m-6.5 0h6.5v6.5" fill="none" stroke="{t["fraco"]}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>'
        corpo = txt(20, 32, nome, "t") + seta
        corpo += f'<text x="20" y="78" class="g">{escape(numero)}<tspan dx="8" style="font-size:13px">{escape(legenda)}</tspan></text>'
        corpo += "".join(txt(20, 108 + 19 * i, linha, "f") for i, linha in enumerate(descricao))
        corpo += f'<path d="M20 145.5H{w - 20}" stroke="{t["borda"]}"/>' + txt(20, 168, techs, "f p")
        return svg(w, H, t, f"{nome}: {numero} {legenda}", corpo)
    return desenhar


def digitando(d, t):
    w, h, passo, total = 420, 32, 11, 5 * len(FRASES)
    corpo = '<g class="m">'
    for i, frase in enumerate(FRASES):
        n, x0 = len(frase), (w - len(frase) * passo) / 2
        # digita em 1,4 s, segura, apaga em 0,6 s; o ciclo comeca com a primeira frase ja escrita
        quadros = [(5 * i + .05 + 1.4 * k / n, k) for k in range(1, n + 1)]
        quadros += [(5 * i + 4.3 + .6 * k / n, n - k) for k in range(1, n + 1)]
        quadros = sorted(((q - 2) % total, k) for q, k in quadros)
        quadros.insert(0, (0, 0 if i else n))
        tempos = ";".join(f"{q / total:.4f}" for q, _ in quadros)
        anim = lambda attr, vals: (f'<animate attributeName="{attr}" calcMode="discrete" dur="{total}s" repeatCount="indefinite" '
                                   f'keyTimes="{tempos}" values="{";".join(vals)}"/>')
        corpo += f'<clipPath id="c{i}"><rect x="{x0}" y="0" height="{h}" width="{0 if i else n * passo}">{anim("width", [str(k * passo) for _, k in quadros])}</rect></clipPath>'
        corpo += f'<text class="d" x="{x0}" y="22" textLength="{n * passo}" clip-path="url(#c{i})">{escape(frase)}</text>'
        corpo += f'<rect x="{x0}" y="6" width="2" height="20" fill="{t["cor"]}" opacity="0">{anim("x", [str(x0 + k * passo + 1) for _, k in quadros])}{anim("opacity", ["1" if k else "0" for _, k in quadros])}</rect>'
    corpo += f'</g><text class="s" x="{w / 2}" y="22" text-anchor="middle">{escape(" · ".join(FRASES))}</text>'
    corpo += (f'<style>.d{{font:500 18px ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,monospace;fill:{t["cor"]}}}'
              f'.s{{display:none;font-size:14px;fill:{t["cor"]}}}@media(prefers-reduced-motion:reduce){{.m{{display:none}}.s{{display:block}}}}</style>')
    return svg(w, h, t, ", ".join(FRASES), corpo, moldura=False)


CARDS = dict(digitando=digitando, estatisticas=card_stats, linguagens=card_linguagens,
             sequencia=card_sequencia, repositorios=card_repos, calendario=card_calendario,
             horarios=card_horarios, semana=card_semana,
             **{arquivo: card_projeto(*resto) for arquivo, *resto in PROJETOS})


def main():
    dados = coletar()
    prontos = {f"{nome}-{tema}.svg": f(dados, t) for nome, f in CARDS.items() for tema, t in TEMAS.items()}
    OUT.mkdir(exist_ok=True)
    for nome, conteudo in prontos.items():
        (OUT / nome).write_text(conteudo, encoding="utf-8")
    print({k: v for k, v in dados.items() if k not in ("dias", "ano", "horarios")})


if __name__ == "__main__":
    main()
