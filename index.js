import express from "express";
const app = express();
const PORT = 3000;

app.use(express.json());

app.listen(PORT, (hiba) => {
    if (hiba) throw hiba;
    console.log(`Server is running on port ${PORT}`);
})

const adatok = {
kovetkezoId: 16,
konyvek: [
{ id: 1, cim: "A Pál utcai fiúk", szerzo: "Molnár Ferenc", ev: 1906, olvasott: true },
{ id: 2, cim: "Egri csillagok", szerzo: "Gárdonyi Géza", ev: 1899, olvasott: false },
{ id: 3, cim: "A láthatatlan ember", szerzo: "Gárdonyi Géza", ev: 1902, olvasott: false },
{ id: 4, cim: "Az arany ember", szerzo: "Jókai Mór", ev: 1872, olvasott: false },
{ id: 5, cim: "A kőszívű ember fiai", szerzo: "Jókai Mór", ev: 1869, olvasott: true },
{ id: 6, cim: "Légy jó mindhalálig", szerzo: "Móricz Zsigmond", ev: 1920, olvasott: true },
{ id: 7, cim: "Rokonok", szerzo: "Móricz Zsigmond", ev: 1932, olvasott: false },
{ id: 8, cim: "Tüskevár", szerzo: "Fekete István", ev: 1957, olvasott: true },
{ id: 9, cim: "Vuk", szerzo: "Fekete István", ev: 1965, olvasott: true },
{ id: 10, cim: "Abigél", szerzo: "Szabó Magda", ev: 1970, olvasott: false },
{ id: 11, cim: "Az ajtó", szerzo: "Szabó Magda", ev: 1987, olvasott: false },
{ id: 12, cim: "Édes Anna", szerzo: "Kosztolányi Dezső", ev: 1926, olvasott: false },
{ id: 13, cim: "Pacsirta", szerzo: "Kosztolányi Dezső", ev: 1924, olvasott: false },
{ id: 14, cim: "Toldi", szerzo: "Arany János", ev: 1847, olvasott: true },
{ id: 15, cim: "Utas és holdvilág", szerzo: "Szerb Antal", ev: 1937, olvasott: false },
],
};

app.get("/api/konyvek", (req, res) => {
res.json(adatok.konyvek);
});

app.post("/api/konyvek", (req, res) => {
const { cim, szerzo, ev, olvasott } = req.body;
if (!cim || !szerzo) {
return res.status(400).json({ hiba: "A cím és a szerző megadása kötelező." });

const uj = {
id: adatok.kovetkezoId,
cim,
szerzo,
ev: ev ?? null,
olvasott: olvasott ?? false,
};
adatok.kovetkezoId += 1;
adatok.konyvek.push(uj);
res.status(201).json(uj);
}});

app.put("/api/konyvek/:id", (req, res) => {
const id = Number(req.params.id);
const index = adatok.konyvek.findIndex((k) => k.id === id);
if (index === -1) {
return res.status(404).json({ hiba: "Nincs ilyen azonosítójú könyv." });
}
const { cim, szerzo, ev, olvasott } = req.body;
if (!cim || !szerzo) {
return res.status(400).json({ hiba: "A cím és a szerző megadása kötelező." });
}
const csere = {
id,
cim,
szerzo,
ev: ev ?? null,
olvasott: olvasott ?? false,
};
adatok.konyvek[index] = csere;
res.json(csere);
});
