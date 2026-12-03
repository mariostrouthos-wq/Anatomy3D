# python3 ref/src/build.py <lang> … → ref/<lang>.js από τα κομμάτια ref/src/<lang>/<περιοχή>.js (σειρά όπως παρακάτω)
import sys, subprocess, os
D=os.path.dirname(os.path.abspath(__file__)); ORDER='sh arm wh cs hn ts ls pel hip thi kn leg af gen'.split()
for lang in sys.argv[1:]:
    parts=[]
    for r in ORDER:
        f=f'{D}/{lang}/{r}.js'
        if not os.path.exists(f): sys.exit(f'{lang}: missing {r}')
        ok=subprocess.run(['node',f'{D}/check.js',lang,r],capture_output=True,text=True).stdout
        if not ok.startswith('OK'): sys.exit(f'{lang} {r}: {ok[:300]}')
        parts.append(open(f).read().rstrip('\n')+'\n')
    open(f'{D}/../{lang}.js','w').write('\n'.join(parts)); print(lang,'built',sum(map(len,parts)))
