"""Regression: 11 attachments, 9 shortened to 'VISUAL-REFER...', deck tracking lost (cards remounted)."""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
content=(root/'continue.js').read_text();content=content[:content.index("$('toggle').onclick=")]+'''window.fixture={verifyRequired,setWorkflow:w=>W=w};})();'''
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox']);page=browser.new_page();page.set_content('<main><form data-type="unified-composer"><div id="chips" style="display:grid"></div><div contenteditable="true" id="prompt-textarea" style="min-height:20px"></div></form></main>');page.add_script_tag(content=(root/'core.js').read_text());page.add_script_tag(content=content)
 out=page.evaluate('''()=>{const names=['VISUAL-REFERENCES (8).pdf','VISUAL-REFERENCES (5).pdf','Example-Project-Context.zip','VISUAL-REFERENCES (4).pdf','VISUAL-REFERENCES (2).pdf','VISUAL-REFERENCES (3).pdf','VISUAL-REFERENCES (6).pdf','VISUAL-REFERENCES.pdf','VISUAL-REFERENCES (1).pdf','VISUAL-REFERENCES (7).pdf','workflow-checkpoint.md'];const files=names.map((name,i)=>({name,id:String(i)}));const chips=document.querySelector('#chips');
 const lab=n=>n.startsWith('Example')?'Example-Project-...':n.startsWith('workflow')?'workflow-chec...':'VISUAL-REFER...';
 for(const f of files){const c=document.createElement('div');c.innerHTML='<button aria-label="Remove file">x</button><span></span>';c.lastChild.textContent=lab(f.name);chips.append(c);}
 fixture.setWorkflow({id:'w',epoch:1,migrations:1,uploaded:files.map(f=>f.id)});
 const check=()=>{try{fixture.verifyRequired(files);return 'ok'}catch(e){return e.message}};
 const all=check();
 const extra=chips.children[0].cloneNode(true);chips.append(extra);const tooMany=check();extra.remove();
 const first=chips.children[0];first.remove();const tooFew=check();chips.prepend(first);
 const old=chips.children[2].lastChild.textContent;chips.children[2].lastChild.textContent='Other-file...';const wrong=check();chips.children[2].lastChild.textContent=old;
 chips.children[2].lastChild.textContent='Example-Project-OTHER.zip';const wrongFull=check();
 chips.children[2].lastChild.textContent='Example-Project-...';
 chips.innerHTML='';const row=document.createElement('div');chips.append(row);for(const f of files){const w=document.createElement('div');w.innerHTML='<div><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw="></div><div><svg width=10 height=10></svg><span class="truncate"></span></div>';w.querySelector('.truncate').textContent=lab(f.name);row.append(w);}
 const odd=check();row.children[0].remove();const oddFew=check();
 return {all,tooMany,tooFew,wrong,wrongFull,odd,oddFew}}''')
 assert out['all']=='ok',out
 for k in ('tooMany','tooFew','wrong','wrongFull'): assert 'not confirmed' in out[k],out
 assert out['odd']=='ok' and 'not confirmed' in out['oddFew'],out
 print('PASS truncated-label group accepted; extra/missing/mismatched tiles rejected',out['all']);browser.close()
