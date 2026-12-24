# Barra di stato per Claude Code

<img src="anteprima.png" width="480" alt="Due esempi della barra: limiti usati con l'ora in cui ripartono, costo della sessione con quello dell'ultima richiesta tra parentesi, modello ed effort">

La riga in fondo al terminale di [Claude Code](https://code.claude.com/docs/en/statusline). Mostra:

- **5h** e **7g**: quanto hai usato del limite di 5 ore e di quello di 7 giorni. L'ora accanto è quando il limite riparte. La barra è arancione, gialla dal 70% e rossa dal 90%.
- **12,80 $ (0,35 $)**: il costo della sessione e, tra parentesi, quello dell'ultima richiesta. È una stima a prezzo di listino: con un abbonamento non è quello che paghi.
- **Opus 5.6 max**: il modello in uso e il suo effort.

In una finestra larga sta tutto su una riga, in una stretta va a capo e le barre si accorciano.

## Installazione

Servono [Node.js](https://nodejs.org) (dalla versione 18) e Git. Su ogni computer basta un comando. Su Windows:

```
npx.cmd -y github:Intorpiditoo/claude-statusline
```

Su Mac e Linux:

```
npx -y github:Intorpiditoo/claude-statusline
```

Il comando copia `statusline.mjs` nella cartella `.claude` del tuo utente e aggiunge a `settings.json` la voce `statusLine`. Le altre impostazioni restano come sono.

- **Aggiornarla:** rilancia lo stesso comando.
- **Toglierla:** cancella la voce `statusLine` da `settings.json`.

I limiti si vedono con un abbonamento Claude, dopo la prima risposta della sessione.
