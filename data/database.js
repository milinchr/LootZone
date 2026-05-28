const produse = [
    {
        id: 1, joc: "Genshin Impact", nume: "Blessing of the Welkin Moon", tip: "Abonament", pret: 90, img: "images/produse/welkin_moon.png", promo: true,
        descriereScurta: "Abonament lunar cu Primogems zilnice pentru progres rapid.",
        descriere: "Activarea Blessing of the Welkin Moon iti ofera imediat Genesis Crystals si bonus zilnic de Primogems pe durata abonamentului. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Premium", livrare: "Activare in cont", valabilitate: "30 zile", timpLivrare: "~ 1-3 minute", regiune: "Global"
    },
    {
        id: 2, joc: "Genshin Impact", nume: "1980 Genesis Crystals", tip: "Valută", pret: 540, img: "images/produse/1980_cristals.png", promo: false,
        descriereScurta: "Pachet de valuta premium pentru summons si skin-uri.",
        descriere: "Genesis Crystals sunt livrate direct pe UID-ul tau, fiind ideale pentru banner-e limitate, costume si resurse rare. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Epic", livrare: "Top-up instant", valabilitate: "Permanent", timpLivrare: "~ 1-3 minute", regiune: "Global"
    },
    {
        id: 3, joc: "Valorant", nume: "Kuronami No Yaiba", tip: "Skin", pret: 950, img: "images/produse/valorant_skin.webp", promo: true,
        descriereScurta: "Skin bundle cu animatii premium si finisaj exclusiv.",
        descriere: "Kuronami No Yaiba aduce un design elegant cu efecte vizuale distincte, fiind una dintre cele mai cautate colectii din Valorant. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Legendary", livrare: "Cod / Gift", valabilitate: "Permanent", timpLivrare: "~ 2-5 minute", regiune: "Global"
    },
    {
        id: 4, joc: "Valorant", nume: "2150 VP", tip: "Valută", pret: 420, img: "images/produse/valorant_points.png", promo: false,
        descriereScurta: "Pachet VP pentru skin-uri, battle pass si upgrade-uri.",
        descriere: "Valorant Points sunt creditate rapid si pot fi folosite imediat pentru colectii noi si continut sezonier. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Standard", livrare: "Cod activare", valabilitate: "Permanent", timpLivrare: "~ 1-3 minute", regiune: "Global"
    },
    {
        id: 5, joc: "Fortnite", nume: "2800 V-Bucks", tip: "Valută", pret: 380, img: "images/produse/fortnite_2800.webp", promo: false,
        descriereScurta: "Valuta Fortnite pentru item shop si battle pass.",
        descriere: "Pachetul de 2800 V-Bucks este potrivit pentru achizitii rapide de skin-uri, emote-uri si acces la sezon. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Standard", livrare: "Cod digital", valabilitate: "Permanent", timpLivrare: "~ 1-3 minute", regiune: "Global"
    },
    {
        id: 6, joc: "Fortnite", nume: "Battle Pass Season 2", tip: "Pass", pret: 190, img: "images/produse/battle_pass.png", promo: true,
        descriereScurta: "Acces la recompense sezoniere exclusive.",
        descriere: "Battle Pass Season 2 iti deblocheaza misiuni speciale, skin-uri rare si bonus XP pentru progres accelerat. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Premium", livrare: "Activare in cont", valabilitate: "Sezon curent", timpLivrare: "~ 2-5 minute", regiune: "Global"
    },
    {
        id: 7, joc: "CS2", nume: "AK-47 Ice Coaled", tip: "Skin", pret: 340, img: "images/produse/cs2_skin.png", promo: false,
        descriereScurta: "Skin AK-47 cu design glacial si finisaj agresiv.",
        descriere: "AK-47 Ice Coaled este un skin apreciat pentru contrastul puternic si aspectul curat in inventarul competitiv. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Covert", livrare: "Steam Trade Offer", valabilitate: "Permanent", timpLivrare: "~ 2-5 minute", regiune: "Global"
    },
    {
        id: 8, joc: "CS2", nume: "M9 Bayonet Lore", tip: "Skin", pret: 4500, img: "images/produse/cs2_knife.png", promo: true,
        descriereScurta: "Cutit premium din seria Lore, item de colectie.",
        descriere: "M9 Bayonet Lore este un item iconic pentru jucatorii CS2, cu valoare ridicata in piata si aspect distinct. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Exceedingly Rare", livrare: "Steam Trade Offer", valabilitate: "Permanent", timpLivrare: "~ 2-10 minute", regiune: "Global"
    },
    {
        id: 9, joc: "CS2", nume: "Operation Pass", tip: "Permis", pret: 310, img: "images/produse/cs2_operationpass.png", promo: false,
        descriereScurta: "Permis de acces pentru misiuni si recompense operation.",
        descriere: "Operation Pass iti ofera acces la misiuni tematice, drop-uri unice si progres dedicat in cadrul operatiei active. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Premium", livrare: "Cod activare", valabilitate: "Operation curent", timpLivrare: "~ 1-3 minute", regiune: "Global"
    },
    {
        id: 10, joc: "League of Legends", nume: "3500 RP", tip: "Valută", pret: 520, img: "images/produse/lol_coins.avif", promo: false,
        descriereScurta: "Riot Points pentru campioni, skin-uri si pass.",
        descriere: "Pachetul de 3500 RP este ideal pentru colectii tematice, chroma packs si event pass-uri din LoL. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Standard", livrare: "Cod digital", valabilitate: "Permanent", timpLivrare: "~ 1-3 minute", regiune: "Global"
    },
    {
        id: 11, joc: "League of Legends", nume: "K/DA Kai'Sa Prestige", tip: "Skin", pret: 550, img: "images/produse/lol_skinwomen.png", promo: true,
        descriereScurta: "Skin Prestige pentru Kai'Sa din linia K/DA.",
        descriere: "K/DA Kai'Sa Prestige adauga efecte premium si un look exclusiv, foarte cautat de colectionarii League of Legends. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Mythic", livrare: "Gift / Cod", valabilitate: "Permanent", timpLivrare: "~ 2-5 minute", regiune: "Global"
    },
    {
        id: 12, joc: "Apex Legends", nume: "1000 Apex Coins", tip: "Valută", pret: 185, img: "images/produse/apex_coins.png", promo: false,
        descriereScurta: "Valuta Apex pentru battle pass si cosmetice.",
        descriere: "Apex Coins sunt livrate rapid si pot fi folosite pentru legend skins, pack-uri si event-uri limitate. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Standard", livrare: "Cod activare", valabilitate: "Permanent", timpLivrare: "~ 1-3 minute", regiune: "Global"
    },
    {
        id: 13, joc: "Dota 2", nume: "Dragonclaw Hook", tip: "Skin", pret: 2800, img: "images/produse/dota_skin.png", promo: false,
        descriereScurta: "Item legendar de colectie pentru eroul Pudge.",
        descriere: "Dragonclaw Hook este unul dintre cele mai emblematice obiecte cosmetice din Dota 2, cu impact vizual puternic pentru abilitatea Meat Hook. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Immortal", livrare: "Steam Trade Offer", valabilitate: "Permanent", timpLivrare: "~ 2 minute", regiune: "Global"
    },
    {
        id: 14, joc: "Arknights: Endfield", nume: "Starter Supply Pack", tip: "Set Joc", pret: 240, img: "images/produse/endfield_pack.png", promo: false,
        descriereScurta: "Pachet starter cu resurse esentiale de progres.",
        descriere: "Starter Supply Pack include moneda, materiale de upgrade si iteme utilitare pentru inceputul campaniei. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Rare", livrare: "Cod activare", valabilitate: "Consumabil", timpLivrare: "~ 1-3 minute", regiune: "Global"
    },
    {
        id: 15, joc: "Minecraft", nume: "1720 Minecoins", tip: "Valută", pret: 175, img: "images/produse/minecoins.png", promo: false,
        descriereScurta: "Minecoins pentru marketplace si pachete creative.",
        descriere: "Minecoins permit achizitia de skin packs, worlds si add-on-uri direct din Minecraft Marketplace. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Standard", livrare: "Cod digital", valabilitate: "Permanent", timpLivrare: "~ 1-3 minute", regiune: "Global"
    },
    {
        id: 16, joc: "Apex Legends", nume: "Battle Pass Premium", tip: "Pass", pret: 240, img: "images/produse/pass_apex.webp", promo: true,
        descriereScurta: "Pass sezonier cu recompense exclusive si boost XP.",
        descriere: "Battle Pass Premium pentru Apex Legends iti ofera acces la skin-uri rare, crafting materials si misiuni sezoniere pentru progres rapid. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Premium", livrare: "Activare in cont", valabilitate: "Sezon curent", timpLivrare: "~ 2-5 minute", regiune: "Global"
    },
    {
        id: 17, joc: "Dota 2", nume: "Battle Pass Compendium", tip: "Pass", pret: 290, img: "images/produse/dota_pass.png", promo: false,
        descriereScurta: "Compendium cu misiuni, cosmetice si recompense de sezon.",
        descriere: "Battle Pass Compendium aduce linii de quest, emoticoane, efecte speciale si bonusuri de progres pentru evenimentele competitive din Dota 2. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Epic", livrare: "Gift / Cod", valabilitate: "Sezon curent", timpLivrare: "~ 2-5 minute", regiune: "Global"
    },
    {
        id: 18, joc: "Arknights: Endfield", nume: "Monthly Access Pass", tip: "Abonament", pret: 130, img: "images/produse/endfield_pass.png", promo: false,
        descriereScurta: "Abonament lunar cu resurse zilnice pentru progres constant.",
        descriere: "Monthly Access Pass acorda bonusuri zilnice de currency si materiale de upgrade, ideal pentru jucatorii care vor progres stabil in Arknights: Endfield. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Rare", livrare: "Activare in cont", valabilitate: "30 zile", timpLivrare: "~ 1-3 minute", regiune: "Global"
    },
    {
        id: 19, joc: "Minecraft", nume: "Deluxe Skin Pack Bundle", tip: "Skin", pret: 220, img: "images/produse/skin_pack_minecraft.png", promo: true,
        descriereScurta: "Pachet premium cu skin-uri tematice pentru multiplayer.",
        descriere: "Deluxe Skin Pack Bundle include colectii variate de skin-uri pentru aventuri survival si mini-games, compatibile cu platformele principale Minecraft. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Premium", livrare: "Cod digital", valabilitate: "Permanent", timpLivrare: "~ 1-3 minute", regiune: "Global"
    },
    {
        id: 20, joc: "Genshin Impact", nume: "Battle Pass Gnostic Hymn", tip: "Pass", pret: 210, img: "images/produse/gnostic-hymn-genshin.webp", promo: false,
        descriereScurta: "Pass premium cu recompense suplimentare de sezon.",
        descriere: "Gnostic Hymn deblocheaza nivelul premium al battle pass-ului din Genshin Impact, cu materiale rare, Fragile Resin si primogems suplimentare. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Epic", livrare: "Activare in cont", valabilitate: "Sezon curent", timpLivrare: "~ 1-3 minute", regiune: "Global"
    },
    {
        id: 21, joc: "Valorant", nume: "Premium Battle Pass", tip: "Pass", pret: 205, img: "images/produse/valorant_pass.png", promo: false,
        descriereScurta: "Pass sezonier cu skin-uri, sprays si carduri exclusive.",
        descriere: "Valorant Premium Battle Pass include misiuni, recompense cosmetice si bonusuri XP utile pentru progres rapid pe durata actului curent. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Premium", livrare: "Cod activare", valabilitate: "Act curent", timpLivrare: "~ 1-3 minute", regiune: "Global"
    },
    {
        id: 22, joc: "Fortnite", nume: "Fortnite Crew Monthly", tip: "Abonament", pret: 260, img: "images/produse/fortnite-crew.png", promo: true,
        descriereScurta: "Abonament lunar cu V-Bucks, skin lunar si battle pass.",
        descriere: "Fortnite Crew ofera lunar continut exclusiv, V-Bucks si acces la pass-ul sezonier, fiind cea mai completa optiune pentru jucatorii activi. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Premium", livrare: "Activare in cont", valabilitate: "30 zile", timpLivrare: "~ 2-5 minute", regiune: "Global"
    },
    {
        id: 23, joc: "League of Legends", nume: "Event Pass Bundle", tip: "Pass", pret: 235, img: "images/produse/lol_pass.webp", promo: false,
        descriereScurta: "Pass de eveniment cu misiuni si token-uri pentru loot.",
        descriere: "Event Pass Bundle pentru League of Legends deblocheaza misiuni speciale si token-uri pentru skin-uri, chroma-uri si capsule tematice. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Epic", livrare: "Gift / Cod", valabilitate: "Eveniment curent", timpLivrare: "~ 2-5 minute", regiune: "Global"
    },
    {
        id: 24, joc: "Apex Legends", nume: "Legendary Skin Voucher", tip: "Skin", pret: 320, img: "images/produse/apex_skin.png", promo: false,
        descriereScurta: "Voucher pentru un skin legendar din rotatia disponibila.",
        descriere: "Legendary Skin Voucher ofera acces rapid la un cosmetic premium pentru legend-ul preferat, ideal pentru personalizare avansata in Apex Legends. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Legendary", livrare: "Cod activare", valabilitate: "Permanent", timpLivrare: "~ 1-3 minute", regiune: "Global"
    },
    {
        id: 25, joc: "Dota 2", nume: "Autograph Capsule 2022", tip: "Set Joc", pret: 175, img: "images/produse/capsule-dota.png", promo: true,
        descriereScurta: "Capsula digitala cu autografe si bonusuri de colectie.",
        descriere: "Autograph Capsule 2022 contine iteme de colectie tematice si efecte vizuale speciale pentru inventarul Dota 2. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Rare", livrare: "Steam Gift", valabilitate: "Permanent", timpLivrare: "~ 2-5 minute", regiune: "Global"
    },
    {
        id: 26, joc: "Arknights: Endfield", nume: "Operator Skin Ticket", tip: "Skin", pret: 195, img: "images/produse/skin_endfield.webp", promo: false,
        descriereScurta: "Ticket cosmetic pentru skin-uri speciale de operator.",
        descriere: "Operator Skin Ticket poate fi folosit pentru activarea unui skin special din selectie, oferind un plus vizual echipei tale in Endfield. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Epic", livrare: "Activare in cont", valabilitate: "Consumabil", timpLivrare: "~ 1-3 minute", regiune: "Global"
    },
    {
        id: 27, joc: "Minecraft", nume: "Realms Plus 30 Zile", tip: "Abonament", pret: 165, img: "images/produse/minecraft_pass.png", promo: false,
        descriereScurta: "Abonament pentru server privat Realms Plus.",
        descriere: "Realms Plus 30 Zile permite gazduirea unui server privat cu acces pentru prieteni si continut suplimentar din catalogul oficial Minecraft. În plus, produsul este verificat pentru compatibilitate și livrat prin fluxul securizat LootZone, astfel încât activarea să fie rapidă și sigură.",
        raritate: "Standard", livrare: "Cod digital", valabilitate: "30 zile", timpLivrare: "~ 1-3 minute", regiune: "Global"
    }
];

