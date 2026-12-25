# Barra di stato per Claude Code

Limiti usati, costi e modello, sempre in vista in fondo al terminale di [Claude Code](https://code.claude.com/docs/en/statusline). Sta su una riga e, in una finestra stretta, su due.

<p>
  <picture>
    <source media="(max-width: 600px)" srcset="./immagini/colori-telefono.png">
    <img src="./immagini/colori.png" width="838" alt="La barra su una riga nei tre colori: arancione, gialla dal 70% del limite e rossa dal 90%">
  </picture>
</p>

<p>
  <picture>
    <source media="(max-width: 600px)" srcset="./immagini/due-righe-telefono.png">
    <img src="./immagini/due-righe.png" width="838" alt="La barra su due righe: sopra i limiti, sotto i costi e il modello">
  </picture>
</p>

| Nella barra | Che cosa vuol dire |
| :-- | :-- |
| **5h**&nbsp;e&nbsp;**7g** | Quanto hai usato del limite di 5 ore e di quello di 7 giorni. |
| **18:30** | Quando il limite riparte. Per quello di 7 giorni compare dal 70%. |
| **12,80&nbsp;$**&nbsp;(0,35&nbsp;$) | Il costo della sessione e, tra parentesi, quello dell'ultima richiesta. È una stima a prezzo di listino: con un abbonamento non è quello che paghi. |
| **Opus&nbsp;5.6**&nbsp;max | Il modello in uso e il suo effort. |

## Installazione

Servono [Node.js](https://nodejs.org) (dalla versione 18) e Git. Su ogni computer basta un comando:

```
npx -y github:Intorpiditoo/claude-statusline
```

PowerShell di solito blocca `npx`. Lì usa:

```
npx.cmd -y github:Intorpiditoo/claude-statusline
```

Il comando copia `statusline.mjs` nella cartella `.claude` del tuo utente e aggiunge a `settings.json` la voce `statusLine`. Le altre impostazioni restano come sono.

- **Aggiornarla:** rilancia lo stesso comando.
- **Toglierla:** cancella la voce `statusLine` da `settings.json`.

I limiti si vedono con un abbonamento Claude, dopo la prima risposta della sessione.
