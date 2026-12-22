// Steg 2 · Komponenten visar listan och skickar HANDLINGAR uppåt. Den ändrar inget själv.
// UPPGIFT:
//   - Tom lista: <Card rubrik="Mina lån"><p>Du har inte lånat något än.</p></Card>
//   - Annars <Card rubrik="Mina lån"> med en <ul className="lan"> där varje lån är en <li key={pryl.id}> med:

//       <span className="lan__namn">{pryl.namn}</span>
//       Button "−" med etikett `Färre dagar: ${pryl.namn}`, avstängd när dagar <= MIN_DAGAR  → dispatch({ typ: "andraDagar", id, dagar: dagar - 1 })
//       <span>{dagar} dagar</span>
//       Button "+" med etikett `Fler dagar: ${pryl.namn}`, avstängd när dagar >= MAX_DAGAR  → dispatch({ typ: "andraDagar", id, dagar: dagar + 1 })
//       <span className="lan__summa">{formatPris(pryl.prisPerDag * dagar)}</span>
//       Button "Ta bort" med etikett `Ta bort: ${pryl.namn}` → dispatch({ typ: "taBort", id })

//     och efter listan: <p><strong>Totalt: {formatPris(totalSumma(lan))}</strong></p> samt Button "Töm listan" → dispatch({ typ: "tomma" })

/*Stegvis lösa uppgiften
1. Importera hjälpfunktioner och komponenter – Hämta in Card, Button, MIN_DAGAR, MAX_DAGAR, formatPris och totalSumma från dina övriga filer i projektet.
2. Ta bort platshållarna – Radera void lan;, void dispatch; och den tillfälliga <div>-raden nu när du ska använda propsen på riktigt.
3. Hantera tom lista (if (lan.length === 0)) – Returnera <Card rubrik="Mina lån"><p>Du har inte lånat något än.</p></Card> direkt om arrayen saknar element.
4. Returnera huvudkortet och listan – Om listan har innehåll, returnera <Card rubrik="Mina lån"> med en <ul className="lan"> inuti.
5. Loopa igenom lånen (lan.map(...)) – Skapa en <li key={pryl.id}> för varje lån i listan (där du plockar ut pryl och dagar).
6. Visa prylens namn – Lägg in <span className="lan__namn">{pryl.namn}</span> först på raden i ditt <li>-element.
7. Knapp för att minska dagar ("−") – Skapa en Button med tillgänglighetsetikett (Färre dagar: ${pryl.namn}), inaktiverad vid dagar <= MIN_DAGAR, som anropar dispatch({ typ: "andraDagar", id: pryl.id, dagar: dagar - 1 }).
8. Visa antal dagar – Lägg till <span>{dagar} dagar</span> mellan minus- och plusknappen.
9. Knapp för att öka dagar ("+") – Skapa en Button med etikett Fler dagar: ${pryl.namn}, inaktiverad vid dagar >= MAX_DAGAR, som anropar dispatch({ typ: "andraDagar", id: pryl.id, dagar: dagar + 1 }).
10. Visa radens delsumma – Räkna ut och formatera priset för lånet med <span className="lan__summa">{formatPris(pryl.prisPerDag * dagar)}</span>.
11. Knapp för att ta bort raden ("Ta bort") – Skapa en Button med etikett Ta bort: ${pryl.namn} som skickar dispatch({ typ: "taBort", id: pryl.id }).
12. Visa totalsumman efter </ul> – Lägg till <p><strong>Totalt: {formatPris(totalSumma(lan))}</strong></p> nedanför listan men fortfarande inuti <Card>.
13. Knapp för att tömma allt ("Töm listan") – Lägg till en sista Button längst ner i kortet som anropar dispatch({ typ: "tomma" }).
import type { Lan, LanAction } from '../types.ts'

En reducer är som en lagerarbetare för din lånelista.
Istället för att knapparna i Lanelista och Prylar  ändrar i listan (lan), skickar de beställning (dispatch) Ta bort / låna
som talar om vad användaren gjorde. Reducern (lanReducer) tar emot beställningen och räknar ut hur den nya listan ska se ut.

• Komponenterna beställer (dispatch): När du klickar på +, Ta bort eller Låna skickas ett meddelande/ action, tex { typ: "taBort", id: 2 }.
Komponenten bryr sig inte om hur listan uppdateras.
• Reducern utför reglerna (lanReducer): Den tar den nuvarande listan + meddelandet, kollar i sin switch-sats vilken regel som gäller (t.ex. "antal dagar får aldrig bli mer än 14" eller "samma pryl får inte läggas till två gånger"), och bygger en helt ny lista.
• All logik på ett ställe: Eftersom all kod som ändrar listan ligger samlad i en enda ren funktion utan React-kod, är det superenkelt att läsa reglerna och testa dem med Vitest.


*/

import Card from './Card.tsx'
import Button from './Button.tsx'
//import { lanReducer } from "../utils/lanReducer.ts";
import { MIN_DAGAR, MAX_DAGAR, totalSumma } from '../utils/lanReducer.ts'
import { formatPris } from '../utils/format.ts'
import type { Lan, LanAction } from '../types.ts'

type LanelistaProps = {
    lan: Lan[]
    dispatch: (action: LanAction) => void
}

export default function Lanelista({ lan, dispatch }: LanelistaProps) {
    if (lan.length === 0) {
        return (
            <Card rubrik="Mina lån">
                <p>Du har inte lånat något än.</p>
            </Card>
        )
    }

    return (
        <Card rubrik="Mina lån">
            <ul className="lan">
                {lan.map(({ pryl, dagar }) => (
                    <li key={pryl.id}>
                        <span className="lan__namn">{pryl.namn}</span>
                        <Button
                            etikett={`Färre dagar: ${pryl.namn}`}
                            disabled={dagar <= MIN_DAGAR}
                            onClick={() =>
                                dispatch({
                                    typ: 'andraDagar',
                                    id: pryl.id,
                                    dagar: dagar - 1
                                })
                            }
                        >
                            −
                        </Button>
                        <span>{dagar} dagar</span>
                        <Button
                            etikett={`Fler dagar: ${pryl.namn}`}
                            disabled={dagar >= MAX_DAGAR}
                            onClick={() =>
                                dispatch({
                                    typ: 'andraDagar',
                                    id: pryl.id,
                                    dagar: dagar + 1
                                })
                            }
                        >
                            +
                        </Button>
                        <span className="lan__summa">
                            {formatPris(pryl.prisPerDag * dagar)}
                        </span>
                        <Button
                            etikett={`Ta bort: ${pryl.namn}`}
                            onClick={() =>
                                dispatch({ typ: 'taBort', id: pryl.id })
                            }
                        >
                            Ta bort
                        </Button>
                    </li>
                ))}
            </ul>
            <p>
                <strong>Totalt: {formatPris(totalSumma(lan))}</strong>
            </p>
            <Button onClick={() => dispatch({ typ: 'tomma' })}>
                Töm listan
            </Button>
        </Card>
    )
}
