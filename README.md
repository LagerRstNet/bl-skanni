# QR skanni

Ein stök vefsíða sem les QR-kóða / strikamerki lifandi með myndavél símans og skilar niðurstöðunni til baka í Búnaðarlista (claude.ai artifact).

- Engin gögn eru geymd hér og ekkert er sent á vefþjón: kóðinn er lesinn í vafranum.
- Færibreytur koma í `#`-hluta slóðar: `c` (númer eintaks), `a` (auðkenni artifact), `d` (order code úr pöntun, notaður til að þjappa svarið).
- Skil fara aðeins á `https://claude.ai/artifact/<a>#z<c>-<þjappað>`.

## Söfn (fylgja með í möppunni)

- `zxing_reader.js`, `zxing_reader.wasm` – [zxing-wasm](https://github.com/Sec-ant/zxing-wasm) 3.1.6 (MIT), byggt á [zxing-cpp](https://github.com/zxing-cpp/zxing-cpp) (Apache-2.0).
- `pako_deflate.min.js` – [pako](https://github.com/nodeca/pako) 2.1.0 (MIT AND Zlib).

## bunadur/ – flýtileið á heimaskjá

`bunadur/` er lítil ræsisíða (manifest + RST Net merki) svo hægt sé að setja Búnaðarlistann á heimaskjá síma undir heitinu „Búnaður“. Hún geymir engin gögn; hún vísar aðeins áfram á Búnaðarlistann á claude.ai (sem krefst innskráningar og aðgangs).
