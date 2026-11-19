"""Writes the translatable-string catalogue (English source) for the design system's labels."""
import os, html
OUT = os.path.join(os.path.dirname(__file__), '..', 'angular-starter', 'src', 'locale')
def unit(mid, text, target=None):
    t = f'\n        <target>{html.escape(target)}</target>' if target else ''
    return f'      <trans-unit id="{mid}" datatype="html">\n        <source>{html.escape(text)}</source>{t}\n      </trans-unit>'
def write(msgs):
    seen = {}
    for mid, text in msgs: seen.setdefault(mid, text)
    os.makedirs(OUT, exist_ok=True)
    for name, lang in (('messages.xlf', None),):
        body = '\n'.join(unit(m, t) for m, t in sorted(seen.items()))
        head = f'<?xml version="1.0" encoding="UTF-8" ?>\n<xliff version="1.2" xmlns="urn:oasis:names:tc:xliff:document:1.2">\n  <file source-language="en"{(" target-language=\"" + lang + "\"") if lang else ""} datatype="plaintext" original="ng2.template">\n    <body>\n'
        open(os.path.join(OUT, name), 'w').write(head + body + '\n    </body>\n  </file>\n</xliff>\n')
    print(f'wrote {len(seen)} messages to {OUT}')
