#!/usr/bin/env python3
import base64
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent
DIST = ROOT / "dist"


def tokens(b):
    c, d, s, m, ty = b["colors"], b["dark"], b["shape"], b["motion"], b["type"]["scale"]
    common = {
        "font": f"'{b['font']['family']}', ui-sans-serif, system-ui, sans-serif",
        "action": c["action"],
        "action-h": c["actionHover"],
        "glow": c["glow"],
        "r": f"{s['radius']}px",
        "u": f"{s['unit']}px",
        "ease": m["ease"],
        "t1": f"{m['fast']}ms",
        "t2": f"{m['base']}ms",
        "t3": f"{m['slow']}ms",
        **{f"f{i + 1}": f"{v}px" for i, v in enumerate(ty)},
        "grain": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .05 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
    }
    derived = {
        "sky-strong": "color-mix(in srgb, var(--sky) 60%, var(--ink))",
        "muted": "color-mix(in srgb, var(--ink) 64%, var(--bg))",
        "line": "color-mix(in srgb, var(--ink) 10%, transparent)",
        "line-strong": "color-mix(in srgb, var(--ink) 24%, transparent)",
        "glass": "color-mix(in srgb, var(--bg) 72%, transparent)",
        "edge": "var(--line)",
        "backdrop": "var(--ground) var(--grain)",
    }
    light = {
        "bg": c["bg"],
        "ground": c["ground"],
        "surface": c["bg"],
        "ink": c["ink"],
        "sky": c["sky"],
        "secondary": c["secondary"],
        "hi": "inset 0 1px 0 rgba(255,255,255,.6)",
        **derived,
    }
    dark = {
        "bg": d["bg"],
        "ground": d["ground"],
        "surface": d["surface"],
        "ink": d["ink"],
        "sky": d["sky"],
        "secondary": d["secondary"],
        "hi": "inset 0 1px 0 rgba(255,255,255,.05)",
    }
    themes = {}
    for th in b["themes"]:
        themes[th["id"]] = {
            "light": {"bg": th["bg"], "surface": th["bg"], "ground": th["ground"], "ink": th["ink"], "sky": th["sky"],
                      "secondary": f"color-mix(in srgb, {th['sky']} 40%, {th['bg']})",
                      "action": th["action"], "action-h": th["actionHover"]},
            "dark": {**dark, "sky": f"color-mix(in srgb, {th['sky']} 22%, {d['bg']})", "action": th["action"], "action-h": th["actionHover"]},
        }
        light_map = {"surface": "surface", "nav": "glass", "edge": "edge", "backdrop": "backdrop", "sheet": "sheet", "muted": "muted", "line": "line", "lineStrong": "line-strong", "mesh": "mesh"}
        themes[th["id"]]["light"].update({v: th[k] for k, v in light_map.items() if k in th})
        if "dark" in th:
            td = th["dark"]
            themes[th["id"]]["dark"].update({light_map.get(k, k): v for k, v in td.items() if k != "nav"}, **({"glass": td["nav"]} if "nav" in td else {}))
    return {"common": common, "light": light, "dark": dark, "themes": themes}


def css_block(sel, *maps):
    body = "".join(f"--{k}:{v};" for mp in maps for k, v in mp.items())
    return f"{sel}{{{body}}}\n"


def main():
    b = json.loads((ROOT / "brand.json").read_text())
    data = json.loads((ROOT / "data.json").read_text())
    tk = tokens(b)
    font = base64.b64encode((ROOT / b["font"]["file"]).read_bytes()).decode()
    face = (
        f"@font-face{{font-family:'{b['font']['family']}';src:url(data:font/woff2;base64,{font}) format('woff2');"
        "font-weight:200 900;font-stretch:75% 125%;font-style:normal;font-display:swap}\n"
    )
    tokens_css = css_block(":root", tk["common"], tk["light"]) + css_block("html[data-theme=dark]", tk["dark"])
    for tid, th in tk["themes"].items():
        tokens_css += css_block(f"html[data-scheme={tid}]", th["light"])
        tokens_css += css_block(f"html[data-theme=dark][data-scheme={tid}]", th["dark"])
    DIST.mkdir(exist_ok=True)
    (DIST / "tokens.json").write_text(json.dumps(tk, indent=2))
    (DIST / "tokens.css").write_text(tokens_css)
    js_json = lambda o: json.dumps(o).replace("</", "<\\/")
    html = (ROOT / "src" / "index.html").read_text()
    for key, val in {
        "{{title}}": b["name"],
        "{{desc}}": f"{b['spoken']}, a rebrandable CRM and content dashboard with sample data. Drag-and-drop pipeline, contacts, tasks, intake forms, reports and a content studio, on frosted glass over blurred red and black forms with a short gear intro.",
        "{{css}}": face + tokens_css + (ROOT / "src" / "app.css").read_text(),
        "{{brand}}": js_json(b),
        "{{data}}": js_json(data),
        "{{js}}": (ROOT / "src" / "app.js").read_text().replace("</script", "<\\/script"),
    }.items():
        html = html.replace(key, val)
    (DIST / "index.html").write_text(html)
    print(f"built dist/index.html ({len(html) // 1024} KB) for {b['name']}")


if __name__ == "__main__":
    main()
