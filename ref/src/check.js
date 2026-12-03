// node ref/src/check.js <lang> <reg>  → ελέγχει τη μετάφραση μιας περιοχής απέναντι στο αγγλικό
const fs=require('fs'),vm=require('vm'),path=require('path');
const [lang,reg]=process.argv.slice(2), D=__dirname;
function load(file){ const src=fs.readFileSync(file,'utf8'); const win={REF_TX:{ui:{reg:{}},R:{},A:{},E:{}}}; const ctx={window:win};
  if(/^\s*(\/\*[\s\S]*?\*\/\s*)?window\.REF_TX\s*=/.test(src)) vm.runInNewContext(src,ctx); else vm.runInNewContext(src,ctx);
  return win.REF_TX; }
const errs=[]; let A,B;
try{ A=load(path.join(D,'en',reg+'.js')); }catch(e){ console.log('EN LOAD',e.message); process.exit(2); }
try{ B=load(path.join(D,lang,reg+'.js')); }catch(e){ console.log('FAIL syntax:',e.message); process.exit(1); }
const greek=/[\u0370-\u03ff\u1f00-\u1fff]{2,}/, latinWord=/[A-Za-z]{4,}/;
function cmp(a,b,p){ if(Array.isArray(a)){ if(!Array.isArray(b)||a.length!==b.length) return errs.push(p+': array length '+(b&&b.length)+' vs '+a.length); a.forEach((x,i)=>cmp(x,b[i],p+'['+i+']')); return; }
  if(a&&typeof a==='object'){ if(!b||typeof b!=='object') return errs.push(p+': missing object'); for(const k of Object.keys(a)){ if(!(k in b)) errs.push(p+'.'+k+': missing'); else cmp(a[k],b[k],p+'.'+k); } for(const k of Object.keys(b)) if(!(k in a)) errs.push(p+'.'+k+': extra key'); return; }
  if(typeof a==='string'){ if(typeof b!=='string') return errs.push(p+': not a string');
    if(a.trim()&&!b.trim()) errs.push(p+': empty'); if(!a.trim()&&b.trim()) errs.push(p+': should be empty');
    const sa=a.split(' | ').length, sb=b.split(' | ').length; if(sa!==sb) errs.push(p+': " | " parts '+sb+' vs '+sa);
    const ha=(a.match(/💡/g)||[]).length, hb=(b.match(/💡/g)||[]).length; if(ha!==hb) errs.push(p+': 💡 count '+hb+' vs '+ha);
    if(greek.test(b)&&!greek.test(a)) errs.push(p+': Greek letters left: '+b.match(/\S*[Ͱ-Ͽ]\S*/)[0]);
    if(a.length>60&&b===a) errs.push(p+': identical to English (untranslated?)');
    if(a.length>80&&(b.length<a.length*(lang==='zh'?0.15:0.35)||b.length>a.length*(lang==='zh'?2:3))) errs.push(p+': suspicious length '+b.length+' vs '+a.length); } }
cmp(A,B,reg);
if(errs.length){ console.log('FAIL',errs.length+' problems'); errs.slice(0,40).forEach(e=>console.log(' -',e)); process.exit(1); }
console.log('OK',lang,reg,Object.keys(B.E).length,'entries');
