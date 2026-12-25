set -e; node --max-old-space-size=6000 build.mjs hd0; node tend.mjs hd0 >tend.txt
wait; for i in 0 1 2 3; do node --max-old-space-size=3000 ao.mjs hd0 $i 4 & done; wait; node ao.mjs hd0 merge 4; node ao3.mjs hd0/ao.bin ${APP:?}/ao2.bin; cp hd0/anatomy.bin ${APP:?}/anatomy2.bin; cp hd0/anatomy.json ${APP:?}/anatomy2.json
