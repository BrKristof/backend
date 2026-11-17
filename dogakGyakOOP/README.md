eloszor letrehozom az app mappat ezen belul a data mappat
letrehozom a tablazatot mysql segitsegevel

letrehzom a .env faljt
beallitom a host,user,password,database,port

config.ts letrehozasa
importalom a dotenv-et
letrehozok egy config osztalyt 
a constructoraba returnelem a host,user,password,database-t

letrehozom a controller mappat
ebbe a run.ts fajlt

letrehozm a routes mappat
ebbe a routes.ts-t
importalom a routert az expressbol meg a run.ts-t

ezutan letrehozom az app mappaba az app.ts-t
importalom az express,router,cors fajlokat
letrehozom az appot es kiimportalom

letrehozom a server.ts-t
importalom bele az appot es a dotenvet

a controllerbe csinalok egy animals mappat
ebbe egy animals.ts-t
importalom a mysql-t es a ResultSetHeader-t es a config-ot
itt csinalok egy interfacet amibol egy classt
utana a managert hozom letre

utana jon a controller.ts amibe a managerbe letrehozott functionjeimet fogom hasznalni
ezeket ki is exportalom

ezutan a routes.ts amibel a get,put,patch ... utvonalak vannak

ezutan importalom ezeket az app ts-be
es ha minden igaz ennyi


