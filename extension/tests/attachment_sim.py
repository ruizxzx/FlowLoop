"""Chromium DOM fixture for collapsed attachment cards and missing-file safety."""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
core=(root/'core.js').read_text()
content=(root/'continue.js').read_text()
# Expose only the real attachment-check functions to the fixture; do not run timers or RPC.
content=content[:content.index("$('toggle').onclick=")]+'''window.fixture={fileEvidence,verifyRequired,setWorkflow:w=>W=w};})();'''
html='''<main><div data-message-author-role="assistant">old.pdf</div><form data-type="unified-composer"><div contenteditable="true" id="prompt-textarea" style="min-height:20px">fake.pdf</div><div id="chips"></div><div role="menu"><span title="menu.pdf">menu.pdf</span></div><div role="tooltip" hidden title="tooltip.pdf">tooltip.pdf</div><div hidden title="unrelated.pdf">unrelated.pdf</div><input type="file" hidden></form></main>'''
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox']);page=browser.new_page();page.set_content(html);page.add_script_tag(content=core);page.add_script_tag(content=content)
 results=page.evaluate('''()=>{const files=Array.from({length:11},(_,i)=>({id:String(i),name:i===10?'workflow-checkpoint.md':`visual-${i}.pdf`}));const chips=document.querySelector('#chips');for(const [i,f] of files.entries()){const card=document.createElement('div');card.dataset.testid='attachment-card';card.hidden=i<3;const span=document.createElement('span');span.title=f.name;span.textContent=f.name;card.append(span);chips.append(card);}fixture.setWorkflow({uploaded:files.map(f=>f.id)});const check=()=>{try{fixture.verifyRequired(files);return 'ok'}catch(e){return e.message}};const collapsed=fixture.fileEvidence(files[0].name),complete=check();chips.children[0].remove();const missing=check();const falseEvidence=['fake.pdf','menu.pdf','tooltip.pdf','unrelated.pdf','old.pdf'].map(f=>fixture.fileEvidence(f));fixture.setWorkflow({uploaded:files.slice(1,10).map(f=>f.id)});const noRecord=check();let progress=document.createElement('div');progress.setAttribute('role','progressbar');chips.append(progress);const busy=check();progress.remove();let alert=document.createElement('div');alert.setAttribute('role','alert');alert.textContent='You can upload up to 10 files per message';document.querySelector('main').append(alert);const quota=check();return {collapsed,complete,missing,falseEvidence,noRecord,busy,quota}}''')
 assert results['collapsed']=='collapsed',results
 assert results['complete']=='ok',results
 assert 'visual-0.pdf' in results['missing'],results
 assert results['falseEvidence']==['']*5,results
 assert 'workflow-checkpoint.md' in results['noRecord'],results
 assert 'Upload still active' in results['busy'],results
 assert 'Platform notice' in results['quota'],results
 print('PASS Chromium DOM: 11 mounted attachments including 3 collapsed; removed attachment, unjournaled checkpoint, false evidence, busy upload and quota all rejected',flush=True);browser.close()
