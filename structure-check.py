from pathlib import Path
from html.parser import HTMLParser
import sys
root = Path(__file__).resolve().parent
class IDs(HTMLParser):
    def __init__(self): super().__init__();self.ids=[]
    def handle_starttag(self,tag,attrs):
        self.ids += [v for k,v in attrs if k=='id']
for f in sorted(root.glob('*.html')):
    p=IDs(); p.feed(f.read_text())
    assert len(p.ids)==len(set(p.ids)), f'Duplicate ids: {f}'
    for path in ['verify-email.js'] if f.name=='verify-email.html' else []:
        assert (root/path).exists(), path
for name in ['client-dashboard.html','freelancer-dashboard.html']:
    s=(root/name).read_text()
    for i in ('chat-block','chat-load-older','chat-retry','chat-send'):
        assert f'id="{i}"' in s, (name,i)
js=(root/'messaging.js').read_text();rules=(root/'firestore.rules').read_text()
assert 'SIGNATURE_MAX = 30000' in js
assert 'AVATAR_MIN_BYTES = 10000' in (root/'avatar.js').read_text()
assert 'AVATAR_MAX_BYTES = 200000' in (root/'avatar.js').read_text()
for term in ('validCloseConversation','blockedPair','verifiedForChat'):
    assert term in rules,term
assert 'verificationRequired' in (root/'auth-pages.js').read_text()
assert 'match /reports/' not in rules
for name in ['client-dashboard.html', 'freelancer-dashboard.html']:
    assert 'id="chat-report"' not in (root/name).read_text()
assert 'submitReport' not in js
print('HTML IDs, components, signature/photo limits, security-rule paths and report removal: OK')
