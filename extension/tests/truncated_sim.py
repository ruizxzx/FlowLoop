"""Reproduce 11 uploaded cards, only final 2 exposing exact filenames."""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
content=(root/'continue.js').read_text();content=content[:content.index("$('toggle').onclick=")]+'''window.fixture={fileEvidence,verifyRequired,rememberAttachment,grantManual,setWorkflow:w=>W=w};})();'''
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=__import__('os').environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox']);page=browser.new_page();page.set_content('<main><form data-type="unified-composer"><div id="chips"></div><div contenteditable="true" id="prompt-textarea" style="min-height:20px"></div></form></main>');page.add_script_tag(content=(root/'core.js').read_text());page.add_script_tag(content=content)
 out=page.evaluate('''()=>{const names=['VISUAL-REFERENCES (8).pdf','VISUAL-REFERENCES (5).pdf','Example-Project-Context.zip','VISUAL-REFERENCES (4).pdf','VISUAL-REFERENCES (2).pdf','VISUAL-REFERENCES (3).pdf','VISUAL-REFERENCES (6).pdf','VISUAL-REFERENCES.pdf','VISUAL-REFERENCES (1).pdf','VISUAL-REFERENCES (7).pdf','workflow-checkpoint.md'];const files=names.map((name,i)=>({name,id:String(i)}));const chips=document.querySelector('#chips');for(const f of files){const c=document.createElement('div');c.className='preview';c.innerHTML='<button aria-label="Remove file">×</button><span></span>';c.lastChild.textContent=f.name;chips.append(c);fixture.rememberAttachment(f.name);}fixture.setWorkflow({id:'w',epoch:1,migrations:1,uploaded:files.map(f=>f.id)});for(let i=0;i<9;i++)chips.children[i].lastChild.textContent='Truncated...';const check=()=>{try{fixture.verifyRequired(files);return 'ok'}catch(e){return e.message}};const states=files.map(f=>fixture.fileEvidence(f.name)),all=check();chips.children[0].remove();const removed=check();const restored=document.createElement('div');restored.innerHTML='<button aria-label="Remove file">×</button><span>Truncated...</span>';chips.prepend(restored);const replacement=check();window.confirm=()=>true;fixture.grantManual(files);const manual=check();const alert=document.createElement('div');alert.setAttribute('role','alert');alert.textContent='File upload limit reached';document.querySelector('main').append(alert);const quota=check();alert.remove();fixture.setWorkflow({id:'w',epoch:2,migrations:1,uploaded:files.map(f=>f.id)});const expired=check();return {states,all,removed,replacement,manual,quota,expired};}''')
 assert out['states']==['tracked-card']*9+['visible']*2,out
 assert out['all']=='ok',out
 assert 'VISUAL-REFERENCES (8).pdf' in out['removed'],out
 assert 'VISUAL-REFERENCES (8).pdf' in out['replacement'],out
 assert out['manual']=='ok',out
 assert 'Platform notice' in out['quota'],out
 assert 'VISUAL-REFERENCES (8).pdf' in out['expired'],out
 print('PASS 11 cards, nine truncated labels, missing/replaced-card rejection, explicit one-time review and quota/epoch guards');browser.close()
