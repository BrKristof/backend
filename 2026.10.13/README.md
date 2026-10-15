3 nagy mappám van

az első amit létrehozok az az app
ebbe csinalok meg egy mappat data néven ahol egy ts fájlba berakom az adatokat amit eltárolok és exportálom

ezután létrehozom a controllers nagy mappát 
ebbe egy run.ts fajlba megcsinalom mit fog kiirni a szerver inditaskor

letrehozom a routes nagy mappat
routes.ts faljba  importalok egy router-t és létrehozom
meghivatom vele a run.ts-t és utana exportálom

az app mappaba letrehozok egy app.ts-t 
importalom az express-t a routert és egy utvonalat ami eleri az adatok route-jat
az app hasznalja az routert és az utvonalat
eztuan exportalom

letrehozom a szerver.ts-t
importalom az appot és a dotenv-et
konfiguralom a dotenvet
beallitom a portot
az app figyeli melyik porton fut a szerver

a controllers mappaba letrehozom az adott adatoknak megfele cimet pl.(animals)

ezen belul letrehozom az animal.ts-t
itt letrehozok egy interface-t az adatoknak
ezutan egy 1 darabos class ami implementalja ezt
a constructor csak partial mer nem mindig az összes adatot fogom megadni
getter setterek, funkcio ami json faljba adja vissza az adatokat

letrehozom a manager class-t 
ez megkapja a konstruktoraba a reszleges allatok tömböt és peldányosítja azokat
felepitem a megfelelo metodusokat amik kellenek a get,set,post..-hoz

ebbol mar letretudom hozni a controller.ts-t
ide beimportalom a response request tipust, a data-t, az interfacet és a classokat



