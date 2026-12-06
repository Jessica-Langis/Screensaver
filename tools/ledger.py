# usage: python tools/ledger.py ID "status text" < handoff.txt   -- sets the ledger row and appends the handoff block
import sys, re
i, status = sys.argv[1], sys.argv[2]; body = sys.stdin.read().rstrip('\n')
s = open('Phase1.md', encoding='utf-8', newline='').read()
s, n = re.subn(r'\| %s \| [^|]*\| [^\r\n]*\|' % re.escape(i), '| %s | %s | see handoff |' % (i, status), s); assert n == 1, n
s = s.rstrip('\n') + '\n\n### Handoff — %s (2026-12-05)\n```text\n%s\n```\n' % (i, body)
open('Phase1.md', 'w', encoding='utf-8', newline='').write(s)
