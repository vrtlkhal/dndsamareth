(() => {
"use strict";
const A = "https://www.aidedd.org/regles-24/";
const CL = A + "classes/";
const ES = A + "origines-des-personnages/description-des-especes/";
const HI = A + "origines-des-personnages/description-des-historiques/";

const CLASSES = {
  bar:{n:"Barbare",d:"Guerrier sauvage porté par la Rage : il frappe plus fort et encaisse mieux. Simple, solide, spectaculaire.",c:"Force",dv:12,l1:["Rage : bonus aux dégâts et résistance aux coups","Défense sans armure (10 + Dextérité + Constitution)","Bottes d'arme"],sub:[["Voie de l'Arbre-Monde","barbare/#arbre-monde"],["Voie du Berserker","barbare/#berserker"],["Voie du Cœur sauvage","barbare/#coeur-sauvage"],["Voie du Zélateur","barbare/"]],u:"barbare/"},
  brd:{n:"Barde",d:"Artiste dont la musique est magie : il soutient ses alliés, charme, trompe, et sait un peu de tout.",c:"Charisme",dv:8,l1:["Inspiration bardique : offre un dé bonus à un allié","Sorts (charme, soins, illusions)"],sub:[["Collège de la Danse","barde/#danse"],["Collège du Savoir","barde/#savoir"],["Collège de la Séduction","barde/#seduction"],["Collège de la Vaillance","barde/#vaillance"]],u:"barde/"},
  clr:{n:"Clerc",d:"Serviteur d'un dieu : il soigne, protège et frappe de lumière divine. Le pilier du groupe.",c:"Sagesse",dv:8,l1:["Sorts divins préparés chaque jour","Ordre divin : protecteur ou thaumaturge"],sub:[["Domaine de la Guerre","clerc/#guerre"],["Domaine de Lumière","clerc/#lumière"],["Domaine de la Ruse","clerc/#ruse"],["Domaine de la Vie","clerc/#vie"]],u:"clerc/"},
  dru:{n:"Druide",d:"Gardien de la nature : sorts des éléments et des bêtes, soins, et dès le niveau 2 il prend forme animale.",c:"Sagesse",dv:8,l1:["Sorts de la nature préparés chaque jour","Druidique, la langue secrète des druides","Forme animale au niveau 2"],sub:[["Cercle des Astres","druide/"],["Cercle de la Terre","druide/#terre"],["Cercle de la Lune","druide/#lune"],["Cercle des Mers","druide/#mers"]],u:"druide/"},
  ens:{n:"Ensorceleur",d:"La magie coule dans son sang : moins de sorts qu'un magicien, mais dès le niveau 2 il les tord (plus loin, plus fort, deux à la fois).",c:"Charisme",dv:6,l1:["Sorts innés, sans grimoire","Sorcellerie innée","Points de sorcellerie et métamagie au niveau 2"],sub:[["Sorcellerie aberrante","ensorceleur/"],["Sorcellerie draconique","ensorceleur/#draconique"],["Sorcellerie mécanique","ensorceleur/"],["Sorcellerie sauvage","ensorceleur/#sauvage"]],u:"ensorceleur/"},
  gue:{n:"Guerrier",d:"Maître des armes et des armures. Le plus simple à jouer et le plus robuste : il a toujours une réponse en combat.",c:"Force ou Dextérité",dv:10,l1:["Style de combat (archerie, défense, duel…)","Second souffle : se soigne en plein combat","Bottes d'arme"],sub:[["Champion","guerrier/#champion"],["Chevalier occulte","guerrier/#chevalier-occulte"],["Maître de guerre","guerrier/#maitre-guerre"],["Soldat psi","guerrier/"]],u:"guerrier/"},
  mag:{n:"Magicien",d:"Érudit des arcanes : la plus grande bibliothèque de sorts, consignée dans un grimoire. Puissant, mais fragile.",c:"Intelligence",dv:6,l1:["Grimoire : on y ajoute les sorts trouvés","Savoir rituel","Restauration magique"],sub:[["Abjurateur","magicien/#abjurateur"],["Devin","magicien/#devin"],["Évocateur","magicien/#evocateur"],["Illusionniste","magicien/#illusionniste"]],u:"magicien/"},
  moi:{n:"Moine",d:"Artiste martial : coups rapides à mains nues, grande mobilité, et dès le niveau 2 des techniques de souffle.",c:"Dextérité et Sagesse",dv:8,l1:["Arts martiaux : frappe à mains nues en action bonus","Défense sans armure (10 + Dextérité + Sagesse)"],sub:[["Credo des Éléments","moine/#element"],["Credo de la Miséricorde","moine/"],["Credo de l'Ombre","moine/#ombre"],["Credo de la Paume","moine/#paume"]],u:"moine/"},
  occ:{n:"Occultiste",d:"Il a passé un pacte avec une entité. Peu d'emplacements de sorts, mais qui reviennent vite, et des dons étranges permanents.",c:"Charisme",dv:8,l1:["Magie de pacte : peu de sorts, rechargés au repos court","Manifestations : pouvoirs permanents au choix"],sub:[["Protecteur Archifée","occultiste/#archifee"],["Protecteur Céleste","occultiste/#celeste"],["Protecteur Fiélon","occultiste/#fielon"],["Protecteur Grand Ancien","occultiste/#grand-ancien"]],u:"occultiste/"},
  pal:{n:"Paladin",d:"Chevalier lié par un serment : armure lourde, soins par imposition des mains, frappes divines. Le héros en première ligne.",c:"Force et Charisme",dv:10,l1:["Imposition des mains : une réserve de 5 PV de soins","Sorts divins","Bottes d'arme"],sub:[["Serment des Anciens","paladin/#anciens"],["Serment de Dévotion","paladin/#devotion"],["Serment de Gloire","paladin/#gloire"],["Serment de Vengeance","paladin/#vengeance"]],u:"paladin/"},
  rod:{n:"Rôdeur",d:"Chasseur des terres sauvages : arc ou deux lames, pistage, survie, et un peu de magie de la nature.",c:"Dextérité et Sagesse",dv:10,l1:["Sorts de la nature","Ennemi juré (marque du chasseur)","Bottes d'arme"],sub:[["Belluaire","rodeur/#belluaire"],["Chasseur","rodeur/#chasseur"],["Traqueur des ténèbres","rodeur/#traqueur-tenebres"],["Vagabond féerique","rodeur/"]],u:"rodeur/"},
  rou:{n:"Roublard",d:"Expert de l'ombre : discrétion, serrures, pièges, et une attaque sournoise dévastatrice quand l'ennemi a le dos tourné.",c:"Dextérité",dv:8,l1:["Attaque sournoise : gros dégâts une fois par tour","Expertise : double bonus sur deux compétences","Argot des voleurs","Bottes d'arme"],sub:[["Âme acérée","roublard/"],["Arnaqueur arcanique","roublard/#arnaqueur-arcanique"],["Assassin","roublard/#assassin"],["Voleur","roublard/#voleur"]],u:"roublard/"}
};

const SPECIES = {
  aas:{n:"Aasimar",d:"Mortel touché par le plan céleste, souvent guidé par une voix angélique.",t:["Résiste aux dégâts nécrotiques et radiants","Vision dans le noir","Soigne d'un toucher, une fois par repos long","Connaît le tour de magie lumière","Niveau 3 : révélation céleste (ailes, aura ou éclat)"],u:null},
  dra:{n:"Drakéide",d:"Descendant des dragons, fier et imposant.",t:["Ascendance draconique : choisit son dragon, qui fixe son élément","Souffle en cône ou en ligne","Résistance à son élément","Vision dans le noir (18 m)","Niveau 5 : ailes spectrales"],u:ES+"#drakeide"},
  elf:{n:"Elfe",d:"Peuple ancien et gracieux, lié au monde féerique.",t:["Lignage : drow, haut-elfe ou elfe des bois (sorts et bonus)","Avantage contre le charme","Maîtrise d'Intuition, de Perception ou de Survie","Transe : 4 h de méditation au lieu de dormir","Vision dans le noir (18 m)"],u:ES+"#elfe"},
  gno:{n:"Gnome",d:"Petit, curieux, inventif ou ami des bêtes.",t:["Avantage aux sauvegardes d'Intelligence, Sagesse, Charisme","Lignage : gnome des forêts (illusions, parle aux animaux) ou des roches (petits appareils mécaniques)","Vision dans le noir (18 m)"],u:ES+"#gnome"},
  gol:{n:"Goliath",d:"Descendant des géants, immense et endurant.",t:["Ascendance gigante : un pouvoir selon le géant (téléportation, feu, givre, pierre, tempête…)","Vitesse 10,50 m","Forte carrure","Niveau 5 : forme de géant"],u:ES+"#goliath"},
  hal:{n:"Halfelin",d:"Petit, discret, brave et incroyablement chanceux.",t:["Chance : relance un 1 naturel au d20","Brave : avantage contre la peur","Se faufile entre les créatures plus grandes","Se cache facilement"],u:ES+"#halfelin"},
  hum:{n:"Humain",d:"Le plus répandu et le plus polyvalent des peuples.",t:["Ingénieux : une Inspiration héroïque à chaque repos long","Une compétence en plus","Un don d'origine en plus"],u:ES+"#humain"},
  nai:{n:"Nain",d:"Robuste et tenace, né de la pierre et de la forge.",t:["Résistance au poison","+1 PV par niveau","Perçoit les vibrations à travers la pierre","Vision dans le noir (36 m)"],u:ES+"#nain"},
  orc:{n:"Orc",d:"Féroce et endurant, refuse de tomber.",t:["Acharnement : remonte à 1 PV au lieu de 0, une fois par repos long","Poussée d'adrénaline : fonce en action bonus","Vision dans le noir (36 m)"],u:ES+"#orc"},
  tie:{n:"Tieffelin",d:"Porte la marque des plans infernaux dans son sang.",t:["Héritage : abyssal (poison), chthonien (nécrotique) ou infernal (feu)","Résistance et sorts selon l'héritage","Tour de magie thaumaturgie","Vision dans le noir (18 m)"],u:ES+"#tieffelin"}
};

const BACKGROUNDS = {
  aco:{n:"Acolyte",c:["Intelligence","Sagesse","Charisme"],f:"Initié à la magie (clerc)",s:"Intuition et Religion",o:"Matériel de calligraphe",a:"acolyte"},
  arn:{n:"Artisan",c:["Force","Dextérité","Intelligence"],f:"Façonneur",s:"Investigation et Persuasion",o:"Outils d'artisan au choix",a:"artisan"},
  ati:{n:"Artiste",c:["Force","Dextérité","Charisme"],f:"Musicien",s:"Acrobaties et Représentation",o:"Instrument de musique au choix",a:"artiste"},
  cha:{n:"Charlatan",c:["Dextérité","Constitution","Charisme"],f:"Doué",s:"Escamotage et Tromperie",o:"Matériel de contrefaçon",a:"charlatan"},
  cri:{n:"Criminel",c:["Dextérité","Constitution","Intelligence"],f:"Vigilant",s:"Escamotage et Discrétion",o:"Outils de voleur",a:"criminel"},
  erm:{n:"Ermite",c:["Constitution","Sagesse","Charisme"],f:"Guérisseur",s:"Médecine et Religion",o:"Matériel d'herboriste",a:"ermite"},
  fer:{n:"Fermier",c:["Force","Constitution","Sagesse"],f:"Robuste",s:"Dressage et Nature",o:"Outils de charpentier",a:"fermier"},
  gar:{n:"Garde",c:["Force","Intelligence","Sagesse"],f:"Vigilant",s:"Athlétisme et Perception",o:"Boîte de jeux au choix",a:"garde"},
  gui:{n:"Guide",c:["Dextérité","Constitution","Sagesse"],f:"Initié à la magie (druide)",s:"Discrétion et Survie",o:"Outils de cartographe",a:"guide"},
  mch:{n:"Marchand",c:["Constitution","Intelligence","Charisme"],f:"Chanceux",s:"Dressage et Persuasion",o:"Instruments de navigateur",a:"marchand"},
  mrn:{n:"Marin",c:["Force","Dextérité","Sagesse"],f:"Bagarreur de tavernes",s:"Acrobaties et Perception",o:"Instruments de navigateur",a:"marin"},
  nob:{n:"Noble",c:["Force","Intelligence","Charisme"],f:"Doué",s:"Histoire et Persuasion",o:"Boîte de jeux au choix",a:"noble"},
  sag:{n:"Sage",c:["Constitution","Intelligence","Sagesse"],f:"Initié à la magie (magicien)",s:"Arcanes et Histoire",o:"Matériel de calligraphe",a:"sage"},
  scr:{n:"Scribe",c:["Dextérité","Intelligence","Sagesse"],f:"Doué",s:"Investigation et Perception",o:"Matériel de calligraphe",a:"scribe"},
  sol:{n:"Soldat",c:["Force","Dextérité","Constitution"],f:"Sauvagerie martiale",s:"Athlétisme et Intimidation",o:"Jeu au choix",a:"soldat"},
  voy:{n:"Voyageur",c:["Dextérité","Sagesse","Charisme"],f:"Chanceux",s:"Discrétion et Intuition",o:"Outils de voleur",a:"voyageur"}
};

/* Repères diégétiques communs. f = fait établi ; x = true → à fixer par le MJ (affiché comme tel). */
const REPERES = [
  {t:"Le monde", l:[
    {f:"Tu vis en Faerûn, le grand continent de Toril, dans les Royaumes oubliés."},
    {f:"Tu es sur la Côte des Épées : une longue côte de cités marchandes, de forêts et de ruines, de Padhiver au nord jusqu'aux frontières d'Amn au sud, en passant par Eauprofonde et la Porte de Baldur."},
    {f:"L'époque : l'an 1370 du Calendrier des Vallées, juste après la crise des Enfants de Bhaal (1368–1369)."},
    {f:"L'aventure commence au col des Crocs, où la route du Commerce franchit les pics des Nuages."}]},
  {t:"La ville", l:[
    {f:"Dans la région prospère Sam'Areth, ville marchande taillée dans la montagne : on y vend de tout, on y fait fortune vite."},
    {f:"Elle fut fondée en 934 par trois maisons, naine, humaine et halfeline."}]},
  {t:"Château-Suif", l:[
    {f:"Château-Suif (Candlekeep) est une forteresse-bibliothèque bâtie sur un éperon rocheux de la côte. Elle garde le plus grand trésor de savoir des Royaumes."},
    {f:"Des moines y veillent sur les livres. Pour entrer, il faut leur offrir un ouvrage qu'ils ne possèdent pas encore."}]},
  {t:"La magie et les dieux", l:[
    {f:"Toute magie puise dans la Toile, une trame invisible qui enveloppe le monde. Les mages l'étudient, les ensorceleurs la portent dans le sang, les prêtres la reçoivent de leurs dieux."},
    {f:"Les dieux existent, et parfois répondent. Chaque peuple, chaque métier honore les siens."},
    {f:"La Toile est intacte ; depuis 1358, une nouvelle Mystra, jadis mortelle, la garde."},
    {f:"La magie n'est ni rare ni banale : on croise des mages en ville, mais un objet enchanté reste un trésor."}]},
  {t:"La vie quotidienne", l:[
    {f:"On commerce en pièces d'or (règle de notre table : on ne compte qu'en or)."},
    {f:"Tout le monde parle le commun. Chaque personnage connaît une autre langue."},
    {f:"Les routes sont sûres le jour près des villes, beaucoup moins la nuit et au-delà."}]},
  {t:"Ce soir, à l'auberge", l:[
    {f:"Tu dors à la Herse, l'auberge de la petite place forte qui garde le col des Crocs : à une dizaine de jours de cheval de la Porte de Baldur, à trois ou quatre jours de Sam'Areth."},
    {f:"C'est la nuit de Mi-Hiver, et une tempête ferme le col."},
    {f:"Chacun a sa raison d'être là : c'est l'une des questions du questionnaire."},
    {f:"Aucun de vous ne connaît les autres."},
    {f:"Ce qui se murmure dans la salle commune : le Maître du Jeu te le dira à la table."}]}
];

const ABIL = ["Force","Dextérité","Constitution","Intelligence","Sagesse","Charisme"];
const ABIL_IC = ["for","dex","con","int","sag","cha"];
const THEME_IC = {"L'origine":"origine","L'apparence":"apparence","Le caractère":"caractere","L'histoire":"histoire","L'auberge":"auberge","La route":"origine","Le style":"style","Le joueur":"joueur","Apparence":"apparence","Caractère":"caractere","Histoire":"histoire"};
const v2 = (k, cls = "v2i") => el("img", {class:cls, src:`img/v2/${k}.webp?v=1`, width:"128", height:"128", alt:"", "aria-hidden":"true", loading:"lazy"});

/* type: c = choix noté, t = texte libre. w = poids {clé: points}. */
const Q = [
  {p:"Le joueur",id:"nom",type:"t",q:"Ton prénom, et le nom de ton personnage s'il en porte déjà un.",ph:"Ex. : Marc — Aldric de Valombre"},
  {p:"Le joueur",id:"plaisir",type:"c",q:"Autour de la table, qu'est-ce qui te réjouit le plus ?",o:[
    ["Les combats qui claquent",{bar:2,gue:2,pal:1,moi:1}],
    ["Parler, convaincre, bluffer",{brd:2,occ:1,rou:1,pal:1,ens:1}],
    ["Résoudre les énigmes, comprendre le monde",{mag:2,clr:1,dru:1,occ:1}],
    ["Explorer, fouiller, survivre",{rod:2,rou:1,dru:1,moi:1}]]},
  {p:"Le joueur",id:"complexite",type:"c",q:"Quelle part de mécanique veux-tu manier ?",h:"Les lanceurs de sorts gèrent une liste de sorts et des « emplacements » qui se vident quand on lance un sort, et se rechargent après un repos.",o:[
    ["Le moins possible : je veux agir, pas calculer",{bar:2,gue:2,rou:1,pal:1}],
    ["Quelques choix à chaque tour",{rod:1,moi:1,pal:1,clr:1,occ:1}],
    ["Plein d'options, j'aime optimiser",{mag:2,dru:2,brd:1,ens:1,clr:1}]]},
  {p:"Le joueur",id:"magie",type:"c",q:"Quelle place la magie tient-elle dans sa vie ?",o:[
    ["Aucune : il s'en méfie ou s'en passe",{bar:2,gue:2,rou:2,moi:1}],
    ["Un peu, en appoint",{pal:2,rod:2,gue:1,rou:1}],
    ["Au cœur du personnage",{mag:2,ens:2,occ:2,dru:1,clr:1,brd:1}]]},
  {p:"Le joueur",id:"place",type:"c",q:"Au sein d'une compagnie, où se tient-il ?",h:"Sans carte ni figurines, on parle en zones : au contact de l'ennemi, proche, ou loin.",o:[
    ["Devant : je prends les coups",{bar:2,gue:2,pal:2}],
    ["Derrière : je frappe de loin",{rod:2,mag:1,ens:1,occ:1,gue:1}],
    ["Au milieu : je soigne et je soutiens",{clr:2,brd:2,dru:2,pal:1}],
    ["Dans l'ombre, là où on ne m'attend pas",{rou:2,moi:1,occ:1,rod:1}]]},
  {p:"L'origine",id:"peuple",type:"c",q:"De quel peuple est-il issu ?",h:"L'espèce donne des capacités (vision dans le noir, souffle, chance…) ; les bonus aux caractéristiques viennent de l'historique.",o:[
    ["Un peuple ancien et gracieux",{elf:2}],
    ["Petit et malin",{gno:2,hal:2}],
    ["Robuste et têtu, sous la montagne",{nai:2}],
    ["Des géants",{gol:2}],
    ["Des dragons",{dra:2}],
    ["Marqué par les plans infernaux",{tie:2}],
    ["Touché par le plan céleste",{aas:2}],
    ["Féroce et endurant",{orc:2}],
    ["Humain, tout simplement",{hum:2}]]},
  {p:"Le style",id:"porte",type:"c",q:"Une lourde porte verrouillée barre la route. Que fais-tu ?",h:"Chaque tentative incertaine se résout par un jet de d20 + modificateur, contre une difficulté que seul le MJ connaît.",o:[
    ["Je l'enfonce",{bar:2,gue:1,gol:1},"Devant un obstacle, la force d'abord."],
    ["Je la crochète",{rou:2,cri:1},"Aucune serrure ne lui résiste longtemps."],
    ["Je cherche un sort ou un mécanisme caché",{mag:2,ens:1,gno:1},"Un obstacle est une énigme à comprendre."],
    ["Je convaincs le garde de l'ouvrir",{brd:2,pal:1,occ:1,cha:1},"Les mots ouvrent plus de portes que les clés."],
    ["Je cherche une autre entrée",{rod:2,moi:1,dru:1},"Il y a toujours un autre chemin."]]},
  {p:"Le style",id:"source",type:"c",q:"D'où ton personnage tire-t-il sa force ?",h:"Chaque classe repose sur une caractéristique principale : c'est là qu'il faudra placer ton meilleur score.",o:[
    ["De l'entraînement et de la discipline",{gue:2,moi:2},"Sa force vient de l'entraînement et de la discipline."],
    ["D'une fureur intérieure",{bar:2},"Une fureur sourde gronde en son cœur."],
    ["D'un dieu, d'une foi",{clr:2,pal:2},"Sa force lui vient d'une foi."],
    ["De la nature",{dru:2,rod:2},"La nature est sa source et sa maison."],
    ["D'un pacte avec une entité",{occ:2},"Un pacte secret l'unit à une entité sans nom."],
    ["De son sang : un don inné",{ens:2},"La magie coule dans son sang."],
    ["De l'étude et des livres",{mag:2},"Tout son savoir est arraché aux livres."],
    ["De sa voix et de son charme",{brd:2},"Sa voix est son arme."],
    ["De sa ruse",{rou:2},"La ruse est sa survie."]]},
  {p:"Le style",id:"tombe",type:"c",q:"Un compagnon s'effondre. Que fais-tu ?",h:"À 0 point de vie, on tombe inconscient et on lance des « jets contre la mort » : 3 réussites, on est sauvé ; 3 échecs, on meurt.",o:[
    ["Je le soigne",{clr:2,pal:2,dru:1,brd:1},"N'abandonne jamais un blessé."],
    ["Je venge sa chute",{bar:2,gue:1,rod:1},"Qui frappe les siens le paie."],
    ["Je l'emmène à l'abri",{moi:1,rou:1,gue:1},"Sauver d'abord, se battre ensuite."],
    ["Je retourne la situation par un coup de génie",{mag:1,ens:1,brd:1,occ:1},"Garde la tête froide quand tout s'effondre."]]},
  {p:"Le style",id:"arme",type:"c",q:"Quelle arme tient-il en main ?",h:"Règle de notre table : chaque personnage n'a qu'une seule « botte d'arme », un effet bonus propre à une arme (renverser, ralentir, enchaîner…).",o:[
    ["Une grande arme à deux mains",{bar:2,gue:1,pal:1}],
    ["L'épée et le bouclier",{gue:2,pal:2,clr:1}],
    ["L'arc",{rod:2,gue:1}],
    ["Des dagues",{rou:2}],
    ["Les poings, un bâton",{moi:2,dru:1}],
    ["Aucune : un bâton magique, un livre, une voix",{mag:1,ens:1,occ:1,brd:1}]]},
  {p:"Le style",id:"enigme",type:"c",q:"Une énigme d'alchimie ou d'optique bloque le passage. Que fais-tu ?",o:[
    ["Je l'analyse méthodiquement",{mag:2,clr:1}],
    ["Je me fie à mon intuition",{dru:1,ens:1,rod:1}],
    ["Je laisse faire un autre et garde l'entrée",{gue:1,bar:2}],
    ["J'essaie au hasard, pour voir",{rou:1,ens:1,brd:1}]]},
  {p:"Le style",id:"lois",type:"c",q:"Quel rapport entretient-il avec les lois ?",h:"Le dé de vie de la classe fixe la résistance du personnage : d6 fragile, d12 très robuste.",o:[
    ["Un serment, c'est sacré",{pal:2,clr:1,moi:1},"Sa parole donnée vaut plus que sa vie."],
    ["Pragmatique : ça dépend",{gue:1,rod:1},"Juge chaque règle à ce qu'elle protège."],
    ["La liberté d'abord",{bar:1,ens:1,brd:1},"Ne supporte ni chaîne ni maître."],
    ["Elles sont faites pour être contournées",{rou:2,occ:1},"Une loi n'est qu'un mur avec une porte dérobée."]]},
  {p:"Le caractère",id:"traits",type:"m",max:3,q:"Choisis jusqu'à trois mots qui le décrivent.",o:[
    "courageux","prudent","curieux","rieur","taciturne","loyal","ambitieux","rancunier",
    "généreux","impulsif","rusé","mélancolique","fier","bienveillant","bavard","méfiant"]},
  {p:"L'origine",id:"milieu",type:"c",q:"Où a-t-il grandi ?",h:"L'historique, c'est sa vie d'avant : il donne +2/+1 à deux de ses trois caractéristiques (ou +1 aux trois), deux compétences, un outil et un petit don.",o:[
    ["Au temple",{aco:2,erm:1,clr:1}],
    ["À l'atelier ou au marché",{arn:2,mch:2}],
    ["Sur les routes, dans la rue",{cri:2,voy:2,cha:1}],
    ["Au château, à la cour",{nob:2,scr:1}],
    ["Aux champs, en forêt",{fer:2,gui:2,erm:1}],
    ["À la caserne",{sol:2,gar:2}],
    ["Sur un navire, au port",{mrn:2,mch:1}],
    ["Sur les planches, de foire en foire",{ati:2,cha:1}],
    ["Parmi les livres",{sag:2,scr:2}]]},
  {p:"L'origine",id:"metier",type:"c",q:"Avant l'aventure, quel était son métier, ou son talent ?",o:[
    ["Prier et servir",{aco:3}],["Fabriquer de mes mains",{arn:3}],["Jouer, chanter, danser",{ati:3}],["Tromper les crédules",{cha:3}],
    ["Voler, crocheter",{cri:3}],["Soigner par les plantes, loin du monde",{erm:3}],["Travailler la terre et les bêtes",{fer:3}],["Monter la garde",{gar:3}],
    ["Guider en pays sauvage",{gui:3}],["Acheter et vendre",{mch:3}],["Naviguer",{mrn:3}],["Commander, briller en société",{nob:3}],
    ["Étudier",{sag:3}],["Copier et archiver",{scr:3}],["Combattre dans une armée",{sol:3}],["Errer, vivre de peu",{voy:3}]]},
  {p:"L'histoire",id:"perte",type:"c",trope:true,q:"Qu'a-t-il perdu ?",o:[["Un être cher, mort ou disparu",{}],["Sa famille, dispersée",{}],["Son foyer, brûlé ou pris",{}],["Un titre, un rang, un héritage",{}],["Un objet de famille, volé",{}],["Sa foi, ou ce en quoi il croyait",{}],["Une partie de sa mémoire",{}],["Rien encore, et il le redoute",{}],["Autre chose : je le préciserai à la fin",{}]]},
  {p:"L'histoire",id:"secret",type:"c",trope:true,q:"Quel secret cache-t-il ? (Seul le Maître du Jeu le lira.)",o:[["Il a commis un crime jamais puni",{}],["Il n'est pas celui qu'il prétend être",{}],["Il est recherché, sous un autre nom",{}],["Il entend une voix que nul n'entend",{}],["Il a appartenu à une société secrète",{}],["Il porte un objet qu'il n'aurait pas dû prendre",{}],["Son sang cache une ascendance inattendue",{}],["Il a peur de ce qu'il est vraiment",{}],["Autre chose : je le préciserai à la fin",{}]]},
  {p:"L'auberge",id:"auberge",type:"c",q:"Ce soir, ton personnage dort à la Herse, une petite place forte et son auberge au col des Crocs, sur la route du Commerce entre la Porte de Baldur et l'Amn. Pourquoi est-il là ?",h:"La nuit de Mi-Hiver, une tempête ferme le col. Chacun dort selon sa bourse : la suite pour les plus riches, les combles pour les autres.",o:[
    ["Il fait route vers Sam'Areth pour y chercher une réponse",{mag:1,clr:1,sag:1,scr:1},"fait route vers Sam'Areth, où il espère trouver une réponse"],
    ["Il porte un objet rare, qu'il veut vendre ou faire estimer",{mag:1,brd:1,sag:1},"porte un objet rare, qu'il veut vendre ou faire estimer"],
    ["Il fuit quelqu'un, ou quelque chose",{rou:1,occ:1,cri:1},"fuit quelqu'un, ou quelque chose"],
    ["Un message anonyme lui a donné rendez-vous ici",{occ:1,ens:1},"répond à un message anonyme qui lui a donné rendez-vous ici"],
    ["Il escorte une personne ou un chargement",{gue:1,pal:1,sol:1,gar:1},"escorte une personne ou un chargement"],
    ["Il travaille ici, ou y a ses habitudes",{brd:1,mch:1,ati:1},"travaille à l'auberge, ou y a ses habitudes"],
    ["Il traque quelqu'un qui est passé par là",{rod:2,gui:1},"traque quelqu'un qui est passé par là"],
    ["La tempête l'a forcé à s'arrêter",{dru:1,voy:1},"a été forcé de s'arrêter par la tempête"]]},
  {p:"La route",id:"destination",type:"c",q:"Où mène sa route ?",h:"Entre la Herse et Sam'Areth s'étendent trois ou quatre jours de montagne, de vallée et de lac. Si son but se trouve en chemin, le Maître du Jeu le placera sur la carte.",o:[
    ["À Sam'Areth, la ville taillée dans la montagne",{},"se rend à Sam'Areth"],
    ["Nulle part plus loin : la Herse est son but",{},"n'a pas d'autre but que la Herse"],
    ["Quelque part sur la route, entre le col et la ville",{},"se rend en un lieu de la route, entre le col et la ville"],
    ["Il ne le sait pas encore",{},"ne sait pas encore où la route le mènera"]]},
  {p:"La route",id:"motif",type:"c",q:"Qu'est-ce qui le pousse ?",o:[
    ["Une promesse à tenir",{pal:1,clr:1},"tenir une promesse"],
    ["Une dette à payer, ou à réclamer",{rou:1,mch:1},"régler une dette"],
    ["Une personne à retrouver",{rod:1,brd:1},"retrouver quelqu'un"],
    ["Un objet à remettre, vendre ou reprendre",{mch:1,cri:1},"une affaire d'objet : le remettre, le vendre ou le reprendre"],
    ["Une vérité à découvrir",{mag:1,sag:1},"découvrir une vérité"],
    ["Fuir ce qu'il laisse derrière lui",{rou:1,occ:1},"fuir ce qu'il laisse derrière lui"],
    ["Un travail, un contrat, une solde",{gue:1,sol:1},"un travail, un contrat"],
    ["Une vengeance",{bar:1,rod:1},"une vengeance"]]},
  {p:"L'histoire",id:"ideal",type:"c",trope:true,q:"Son idéal : ce qui le guide.",h:"Règle de notre table : pas d'alignement. Un idéal et un défaut suffisent à faire vivre un caractère ; c'est souvent le défaut qui rend un personnage mémorable.",o:[["La liberté avant tout",{}],["Ma parole est sacrée",{}],["Les faibles doivent être protégés",{}],["Le savoir est la vraie richesse",{}],["Les miens d'abord",{}],["Le pouvoir revient au plus fort",{}],["Chacun mérite une seconde chance",{}],["La tradition doit être respectée",{}],["Autre chose : je le préciserai à la fin",{}]]},
  {p:"L'histoire",id:"defaut",type:"c",trope:true,q:"Son défaut : ce qui le perdra.",o:[["Il ne recule jamais devant un pari",{}],["Il ment par réflexe",{}],["Trop fier pour demander de l'aide",{}],["La colère le prend vite",{}],["Il ne fait confiance à personne",{}],["Sa curiosité est imprudente",{}],["L'or le tente toujours",{}],["La peur le fait fuir",{}],["Autre chose : je le préciserai à la fin",{}]]},
  {p:"Pour finir",id:"libre",type:"t",q:"Pour finir, tout ce que tu veux préciser sur ton personnage (facultatif) : un lieu, une personne, une précision sur une réponse, un détail de son apparence. En vrac : le Maître du Jeu lira tout.",ph:"Sa sœur Ilse est cloîtrée au temple du lac ; il a une cicatrice sur la joue…"}
];

const KEY = "forge-coffre-v1";
const $ = s => document.querySelector(s);
const on = (sel, ev, fn) => { const n = $(sel); if (n) n.addEventListener(ev, fn); };
const el = (tag, props = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "class") n.className = v;
    else if (k === "text") n.textContent = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  for (const k of kids) if (k != null) n.append(k);
  return n;
};

let state = {i:0, a:{}, stats:[8,8,8,8,8,8], bg:"", mode:"21", slots:["",""], choice:null};
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.a) state = Object.assign(state, s); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("show"), 1800);
}

/* ---------- Questionnaire ---------- */
const qOn = k => !Q[k].when || Q[k].when(state.a);
const qStep = (from, dir) => { let k = from + dir; while (k >= 0 && k < Q.length && !qOn(k)) k += dir; return k; };
function renderQuiz() {
  const box = $("#quiz"); box.replaceChildren();
  if (state.i >= Q.length || state.i < 0) state.i = 0;
  if (!qOn(state.i)) state.i = Math.min(qStep(state.i, 1), Q.length - 1);
  const i = state.i, q = Q[i], n = Q.length;
  box.append(
    el("div", {class:"qmeta"}, el("span", {class:"qtheme"}, THEME_IC[q.p] ? v2(THEME_IC[q.p], "v2i qt") : null, q.p), (() => { const sel = el("select", {class:"qjump", "aria-label":"Aller à une question"}); Q.forEach((qq, k) => { if (!qOn(k)) return; const done = Array.isArray(state.a[qq.id]) ? state.a[qq.id].length : (state.a[qq.id] != null && state.a[qq.id] !== ""); const o = el("option", {value:String(k), text:`${k + 1} / ${n}${done ? " ✓" : ""}`}); if (k === i) o.selected = true; sel.append(o); }); sel.addEventListener("change", () => { clearTimeout(renderQuiz.adv); state.i = +sel.value; save(); renderQuiz(); }); return sel; })()),
    el("div", {class:"progress", role:"progressbar", "aria-valuemin":"0", "aria-valuemax":String(n), "aria-valuenow":String(i + 1)}, el("i", {style:`width:${(i + 1) / n * 100}%`})),
    el("p", {class:"qtitle", id:"qt", text:q.q})
  );
  if (q.h) box.append(el("p", {class:"hint"}, el("b", {text:"Rappel de règle"}), q.h));
  if (q.type === "m") {
    const cur = Array.isArray(state.a[q.id]) ? state.a[q.id] : [];
    const wrap = el("div", {class:"options", role:"group", "aria-labelledby":"qt", style:"grid-template-columns:repeat(auto-fill,minmax(140px,1fr))"});
    q.o.forEach(label => {
      wrap.append(el("button", {class:"opt pick", type:"button", "aria-pressed":String(cur.includes(label)), onclick:() => {
        const s = new Set(Array.isArray(state.a[q.id]) ? state.a[q.id] : []);
        if (s.has(label)) s.delete(label); else if (s.size < q.max) s.add(label); else { toast(`${q.max} mots au maximum`); return; }
        state.a[q.id] = [...s]; save(); renderQuiz(); refreshSummary();
      }}, el("span", {class:"dot sq", "aria-hidden":"true"}), el("span", {class:"ol", text:label})));
    });
    box.append(el("p", {class:"empty", text:`${cur.length} / ${q.max} choisi${cur.length > 1 ? "s" : ""}`}), wrap);
  } else if (q.type === "c") {
    const wrap = el("div", {class:"options", role:"group", "aria-labelledby":"qt"});
    q.o.forEach(([label], k) => {
      wrap.append(el("button", {class:"opt pick", type:"button", "aria-pressed":String(state.a[q.id] === k), onclick:ev => {
        state.a[q.id] = k; save();
        wrap.querySelectorAll(".opt").forEach(b => { b.setAttribute("aria-pressed", "false"); b.classList.remove("just"); });
        ev.currentTarget.setAttribute("aria-pressed", "true"); ev.currentTarget.classList.add("just");
        const nb = box.querySelector(".qnav .btn:not(.ghost)"); if (nb && !nb.dataset.last) nb.textContent = "Suivant";
        clearTimeout(renderQuiz.adv); const here = state.i;
        renderQuiz.adv = setTimeout(() => {
          renderResults(); renderChoices();
          if (state.i !== here) return;
          const nx = qStep(state.i, 1); if (nx < n) { state.i = nx; save(); renderQuiz(); } else { renderQuiz(); finish(); }
        }, 520);
      }}, el("span", {class:"dot", "aria-hidden":"true"}), el("span", {class:"ol", text:label})));
    });
    box.append(wrap);
  } else {
    const ta = ["nom", "taille", "poids"].includes(q.id)
      ? el("input", {type:"text", "aria-labelledby":"qt", placeholder:q.ph || ""})
      : el("textarea", {"aria-labelledby":"qt", placeholder:q.ph || ""});
    ta.value = state.a[q.id] || "";
    if (ta.tagName === "INPUT") ta.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); box.querySelector(".qnav .btn:not(.ghost)").click(); } });
    ta.addEventListener("input", () => { state.a[q.id] = ta.value; save(); refreshSummary(); clearTimeout(renderQuiz.t); renderQuiz.t = setTimeout(renderResults, 400); });
    box.append(ta);
  }
  const prev = el("button", {class:"btn ghost", type:"button", onclick:() => { clearTimeout(renderQuiz.adv); state.i = Math.max(0, qStep(state.i, -1)); save(); renderQuiz(); }, text:"Précédent"});
  if (qStep(i, -1) < 0) prev.disabled = true;
  const isLast = qStep(i, 1) >= n;
  const next = el("button", {class:"btn", type:"button", onclick:() => {
    if (isLast) finish(); else { state.i = qStep(state.i, 1); save(); renderQuiz(); }
  }, text:isLast ? "Voir mes résultats" : (q.type === "c" && state.a[q.id] == null ? "Passer cette question" : "Suivant")});
  if (isLast) next.dataset.last = "1";
  box.append(el("div", {class:"qnav"}, prev, next));
  const tbh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--tbh")) || 100;
  if (renderQuiz.ready && box.getBoundingClientRect().top < tbh + 4) box.scrollIntoView({block:"start", behavior:matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
  renderQuiz.ready = true;
}

on("#btnRevQ", "click", () => { clearTimeout(renderQuiz.adv); state.i = 0; save(); renderQuiz(); openSection("questionnaire"); });
function finish() {
  renderResults(); refreshSummary();
  openSection("resultats");
}

/* ---------- Scoring ---------- */
function scores() {
  const s = {};
  for (const q of Q) {
    if (q.type !== "c" || state.a[q.id] == null) continue;
    const w = q.o[state.a[q.id]][1];
    for (const [k, v] of Object.entries(w)) s[k] = (s[k] || 0) + v;
  }
  return s;
}
function top(dict, s, nb = 3) {
  const keys = Object.keys(dict);
  const max = Math.max(1, ...keys.map(k => s[k] || 0));
  return keys.map(k => [k, s[k] || 0]).filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1]).slice(0, nb).map(([k, v]) => [k, Math.round(v / max * 100)]);
}
const answeredCount = () => Q.filter(q => q.type === "c" && state.a[q.id] != null).length;

/* ---------- Cards ---------- */
function classCard(k, pct, rank) {
  const c = CLASSES[k];
  const ul = el("ul"); c.l1.forEach(x => ul.append(el("li", {text:x})));
  const sub = el("ul"); c.sub.forEach(([n, h]) => sub.append(el("li", {}, el("a", {href:CL + h, target:"_blank", rel:"noopener", text:n}))));
  return el("article", {class:"card" + (rank === 0 ? " rank1" : "")},
    pct != null ? el("span", {class:"match", text:pct + " %"}) : null,
    el("div", {class:"chead"}, clsIcon(k), el("div", {}, el("div", {class:"tag", text:"Classe"}), el("h3", {text:c.n}))),
    el("p", {text:c.d}),
    el("dl", {}, el("dt", {text:"Caract."}), el("dd", {text:c.c}), el("dt", {text:"Dé de vie"}), el("dd", {text:"d" + c.dv})),
    el("div", {class:"tag", text:"Dès le début"}), ul,
    el("details", {class:"sub"}, el("summary", {text:"Sous-classes (niveau 3)"}), sub),
    el("div", {class:"links"}, el("a", {href:CL + c.u, target:"_blank", rel:"noopener", text:"Pour en savoir plus (facultatif) : AideDD →"}))
  );
}
const clsIcon = (k, cls = "cicon") => el("img", {class:cls, src:`img/classes/${k}.webp?v=1`, width:"128", height:"128", alt:"", "aria-hidden":"true", loading:"lazy"});
const face = (k, cls = "face") => el("img", {class:cls, src:`img/especes/${k}.webp?v=1`, width:"256", height:"256", alt:"Portrait : " + SPECIES[k].n, loading:"lazy"});
function speciesCard(k, pct, rank) {
  const s = SPECIES[k];
  const ul = el("ul"); s.t.forEach(x => ul.append(el("li", {text:x})));
  return el("article", {class:"card sp-card" + (rank === 0 ? " rank1" : "")},
    pct != null ? el("span", {class:"match", text:pct + " %"}) : null,
    face(k),
    el("div", {class:"tag", text:"Espèce"}),
    el("h3", {text:s.n}), el("p", {text:s.d}), ul,
    el("div", {class:"links"}, s.u
      ? el("a", {href:s.u, target:"_blank", rel:"noopener", text:"Pour en savoir plus (facultatif) : AideDD →"})
      : el("span", {class:"empty", text:"Pas de page française libre : le Maître du Jeu t'en donnera le détail."}))
  );
}
const bgIcon = (k, cls = "bicon") => el("img", {class:cls, src:`img/historiques/${k}.webp?v=1`, width:"128", height:"128", alt:"", "aria-hidden":"true", loading:"lazy"});
function bgCard(k, pct, rank) {
  const b = BACKGROUNDS[k];
  return el("article", {class:"card" + (rank === 0 ? " rank1" : "")},
    pct != null ? el("span", {class:"match", text:pct + " %"}) : null,
    el("div", {class:"chead"}, bgIcon(k), el("div", {}, el("div", {class:"tag", text:"Historique"}), el("h3", {text:b.n}))),
    el("dl", {},
      el("dt", {text:"Caract."}), el("dd", {text:b.c.join(", ")}),
      el("dt", {text:"Don"}), el("dd", {text:b.f}),
      el("dt", {text:"Compét."}), el("dd", {text:b.s}),
      el("dt", {text:"Outil"}), el("dd", {text:b.o})),
    el("div", {class:"links"}, el("a", {href:HI + "#" + b.a, target:"_blank", rel:"noopener", text:"Pour en savoir plus (facultatif) : AideDD →"}))
  );
}

/* ---------- Portrait ---------- */
const DEAD_Q = new Set(["passe","origine","dette","quete","auberge_detail","but_detail","but_lieu","allure","visage","signe","presence"]);
const txt = id => { if (DEAD_Q.has(id)) return ""; const v = state.a[id]; if (typeof v === "string") return v.trim(); if (typeof v === "number") { const q = Q.find(x => x.id === id); if (q && q.trope && q.o[v] && q.o[v][0] && !/^Autre chose/.test(q.o[v][0])) return gtx(q.o[v][0]); } return ""; };
const pick = id => { const q = Q.find(x => x.id === id), v = state.a[id]; return q && v != null && q.o[v] ? q.o[v] : null; };
/* ---------- Accord en genre (Féminin) ---------- */
const FEM_W = {Halfelin:"Halfeline",Humain:"Humaine",Nain:"Naine",Tieffelin:"Tieffeline",
  Ensorceleur:"Ensorceleuse",Guerrier:"Guerrière",Magicien:"Magicienne",Moine:"Moniale",Paladin:"Paladine","Rôdeur":"Rôdeuse",Roublard:"Roublarde",
  Artisan:"Artisane",Charlatan:"Charlatane",Criminel:"Criminelle",Fermier:"Fermière",Marchand:"Marchande",Soldat:"Soldate",Voyageur:"Voyageuse",
  courageux:"courageuse",prudent:"prudente",curieux:"curieuse",rieur:"rieuse",loyal:"loyale",ambitieux:"ambitieuse",rancunier:"rancunière",
  "généreux":"généreuse",impulsif:"impulsive","rusé":"rusée",fier:"fière",bienveillant:"bienveillante",bavard:"bavarde","méfiant":"méfiante"};
const isFem = () => state.a.genre === "f";
const gw = w => isFem() && FEM_W[w] ? FEM_W[w] : w;
const spNm = k => k && SPECIES[k] ? gw(SPECIES[k].n) : "", clNm = k => k && CLASSES[k] ? gw(CLASSES[k].n) : "", bgNm = k => k && BACKGROUNDS[k] ? gw(BACKGROUNDS[k].n) : "";
const trList = () => (Array.isArray(state.a.traits) ? state.a.traits : []).map(gw);
const gtx = t => !isFem() || !t ? t : t.replace(/\bIl\b/g, "Elle").replace(/\bil\b/g, "elle").replace(/\bOn le dit\b/g, "On la dit")
  .replace(/\ble mènera\b/g, "la mènera").replace(/\ble prend\b/g, "la prend").replace(/\ble fait fuir\b/g, "la fait fuir").replace(/derrière lui\b/g, "derrière elle")
  .replace(/\bforcé(?![\wà-ÿ])/g, "forcée").replace(/\bTrop fier\b/g, "Trop fière").replace(/\bcelui\b/g, "celle").replace(/\brecherché(?![\wà-ÿ])/g, "recherchée");
function parseNom() {
  const n = (txt("nom") || "").trim(); if (!n) return {hero:"", player:""};
  const parts = n.split(/\s+[—–-]\s+/);
  if (parts.length > 1) return {player:parts[0].trim(), hero:parts.slice(1).join(" — ").trim()};
  const m = n.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (m && m[1]) return {hero:m[1].trim(), player:m[2].trim()};
  return {hero:n, player:""};
}
function heroName() { return parseNom().hero || "Ton personnage"; }
function portrait() {
  const H = heroName(), s = scores(), sec = [];
  const who = [];
  if (answeredCount() >= 5) {
    const g = suggestions()[state.choice != null ? state.choice : 0], lab = state.choice != null ? "retenu" : "pressenti";
    who.push(`Peuple ${lab} : ${spNm(g.sp)}`);
    who.push(`Vocation ${state.choice != null ? "retenue" : "pressentie"} : ${clNm(g.c)}`);
    who.push(`Passé ${lab} : ${bgNm(g.bg)}`);
  }
  if (who.length) sec.push(["Qui est " + H, who]);
  const car = [];
  const tr = trList();
  if (tr.length) car.push("En trois mots : " + tr.join(", ") + ".");
  ["source", "porte", "fort", "tombe", "lois"].forEach(id => { const o = pick(id); if (o && o[2]) car.push(o[2]); });
  if (txt("ideal")) car.push("Son idéal : " + txt("ideal"));
  if (txt("defaut")) car.push("Son défaut : " + txt("defaut"));
  if (car.length) sec.push(["Caractère", car.map(gtx)]);
  const hist = [];
  if (txt("passe")) hist.push("Passé : " + txt("passe"));
  if (txt("origine")) hist.push("Origine : " + txt("origine"));
  if (txt("perte")) hist.push("Perte : " + txt("perte"));
  if (txt("dette")) hist.push("Dette : " + txt("dette"));
  if (txt("quete")) hist.push("Quête : " + txt("quete"));
  if (txt("libre")) hist.push("Précisions : " + txt("libre"));
  if (hist.length) sec.push(["Histoire", hist.map(gtx)]);
  const inn = [], ao = pick("auberge");
  if (ao) inn.push(`${H} ${ao[2]}.`);
  if (txt("auberge_detail")) inn.push(txt("auberge_detail"));
  const de = pick("destination"), mo = pick("motif");
  if (de || mo) inn.push(`${H}${de ? " " + de[2] : ""}${mo ? (de ? ", pour " : " part pour ") + mo[2] : ""}.`);
  if (txt("but_detail")) inn.push(txt("but_detail"));
  if (txt("but_lieu")) inn.push("Le lieu, sur la route : " + txt("but_lieu"));
  if (inn.length) sec.push(["Ce soir, à la Herse", inn.map(gtx)]);
  const vis = [];
  if (genreTxt()) vis.push("Genre : " + genreTxt());
  if (txt("taille") || txt("poids")) vis.push("Taille : " + [txt("taille"), txt("poids")].filter(Boolean).join(", "));
  if (txt("allure")) vis.push("Allure : " + txt("allure"));
  if (txt("visage")) vis.push("Visage : " + txt("visage"));
  if (txt("signe")) vis.push("Détail marquant : " + txt("signe"));
  if (txt("presence")) vis.push("Voix et maintien : " + txt("presence"));
  if (vis.length) sec.push(["Apparence", vis]);
  return sec;
}
function portraitCard() {
  const sec = portrait();
  const card = el("article", {class:"card rank1"}, el("div", {class:"tag", text:"Portrait"}), el("h3", {text:heroName()}));
  if (!sec.length) { card.append(el("p", {class:"empty", text:"Le portrait se dessine au fil de tes réponses."})); return card; }
  sec.forEach(([t, lines]) => {
    const ic = t.startsWith("Qui est") ? "identite" : t.startsWith("Ce soir") ? "auberge" : THEME_IC[t];
    card.append(el("div", {class:"tag ptag", style:"margin-top:10px"}, ic ? v2(ic, "v2i pt") : null, t));
    const ul = el("ul"); lines.forEach(l => ul.append(el("li", {text:l}))); card.append(ul);
  });
  return card;
}

/* ---------- Résumés ---------- */

/* ---------- Trois suggestions ---------- */
const PRIMARY = {bar:["Force"],brd:["Charisme"],clr:["Sagesse"],dru:["Sagesse"],ens:["Charisme"],gue:["Force","Dextérité"],mag:["Intelligence"],moi:["Dextérité","Sagesse"],occ:["Charisme"],pal:["Force","Charisme"],rod:["Dextérité","Sagesse"],rou:["Dextérité"]};
function ranked(dict, s) { return Object.keys(dict).sort((a, b) => (s[b] || 0) - (s[a] || 0)); }
function suggestions() {
  const s = scores();
  const cls = ranked(CLASSES, s).slice(0, 3), spc = ranked(SPECIES, s), usedB = new Set();
  return cls.map((c, i) => {
    const sp = spc[i] && (s[spc[i]] || 0) > 0 ? spc[i] : spc[0];
    const prim = PRIMARY[c];
    const fit = k => BACKGROUNDS[k].c.filter(x => prim.includes(x)).length;
    const bgs = Object.keys(BACKGROUNDS).sort((a, b) => ((s[b] || 0) + 3 * fit(b)) - ((s[a] || 0) + 3 * fit(a)));
    const bg = bgs.find(k => !usedB.has(k)) || bgs[0]; usedB.add(bg);
    const shared = BACKGROUNDS[bg].c.filter(x => prim.includes(x));
    return {c, sp, bg, shared};
  });
}
const du = n => (/^[AEÉIOUY]/i.test(n) ? "de l'" : "du ") + n.toLowerCase();
/* Suggestions ludiques : un surnom, une accroche, et les réponses qui ont pesé. */
const EPI = {bar:"la tempête à deux mains",brd:"la voix qui ouvre toutes les portes",clr:"la lumière qui relève les tombés",dru:"le gardien aux mille formes",ens:"le sang qui crépite",gue:"le mur d'acier",mag:"la bibliothèque ambulante",moi:"le poing qui respire",occ:"le signataire du pacte",pal:"le serment en armure",rod:"le pisteur qui ne rate rien",rou:"l'ombre des ruelles"};
const QUIP = {
  bar:"une rage de barbare ne demande qu'à sortir",brd:"un barde fait de chaque mot une arme",clr:"c'est la foi d'un clerc qui parle",dru:"la nature répond aux druides",ens:"un ensorceleur ne choisit pas sa magie, il la porte",gue:"un guerrier a toujours une réponse en acier",mag:"un magicien veut toujours comprendre",moi:"un moine fait de son corps une technique",occ:"un occultiste sait que tout pouvoir a un prix",pal:"un paladin tient parole, quoi qu'il en coûte",rod:"un rôdeur lit le terrain comme un livre",rou:"un roublard ne prend jamais l'entrée principale",
  aas:"une lumière céleste veille sur lui",dra:"le sang des dragons gronde",elf:"les elfes ont tout le temps du monde",gno:"rien de tel qu'un gnome pour bricoler l'impossible",gol:"les géants ont laissé leur marque",hal:"la chance des halfelins est légendaire",hum:"l'humain s'adapte à tout",nai:"un nain ne plie jamais",orc:"un orc se relève toujours",tie:"l'héritage infernal ne s'efface pas",
  aco:"il a grandi à l'ombre des autels",arn:"ses mains savent façonner",ati:"la scène l'a formé",cha:"le mensonge est un art",cri:"la rue lui a appris ses secrets",erm:"la solitude l'a rendu sage",fer:"la terre l'a rendu solide",gar:"il sait monter la garde",gui:"les chemins sauvages n'ont pas de secret pour lui",mch:"tout se négocie",mrn:"la mer l'a endurci",nob:"il est né pour commander",sag:"les livres lui ont tout appris",scr:"rien n'échappe à sa plume",sol:"l'armée l'a forgé",voy:"la route est sa maison"};
const ta = n => (n === "Charisme" ? "son " : "sa ") + n;
const de = n => (/^[AEÉIOUYH]/i.test(n) ? "d'" : "de ") + n.toLowerCase();
function reasons(key, n) {
  const out = [];
  for (const q of Q) {
    if (q.type !== "c" || state.a[q.id] == null) continue;
    const o = q.o[state.a[q.id]], w = o[1][key];
    if (w) out.push({label:o[0], w});
  }
  return out.sort((a, b) => b.w - a.w).slice(0, n);
}
function suggestionCard(g, i) {
  const C = CLASSES[g.c], S = SPECIES[g.sp], B = BACKGROUNDS[g.bg];
  const lines = [];
  const rc = reasons(g.c, 2);
  if (rc.length) lines.push(rc.map(r => `« ${r.label} »`).join(" et ") + ` : ${QUIP[g.c]}.`);
  reasons(g.sp, 1).forEach(r => lines.push(`« ${r.label} » : ${QUIP[g.sp]}.`));
  const rb = reasons(g.bg, 1)[0];
  lines.push(rb ? `« ${rb.label} » : un passé ${de(B.n)} tout trouvé${g.shared.length ? ", qui renforce " + g.shared.map(ta).join(" et ") : ""}.` : `Un passé ${de(B.n)}, parce que ${QUIP[g.bg]}${g.shared.length ? ", et qu'il renforce " + g.shared.map(ta).join(" et ") : ""}.`);
  const uniq = [...new Set(lines)];
  const ul = el("ul", {class:"plain"}); uniq.forEach(t => ul.append(el("li", {style:"margin-bottom:6px", text:"✦ " + t})));
  const chosen = state.choice === i;
  return el("article", {class:"card sugg" + (chosen ? " chosen" : "")},
    el("div", {class:"sugg-head"}, face(g.sp, "face sm"), clsIcon(g.c, "cicon sm"), el("div", {}, el("div", {class:"tag", text:`Proposition ${i + 1}`}), el("h3", {text:`${S.n} ${C.n.toLowerCase()}, ${EPI[g.c]}`}))),
    el("p", {text:`Un passé ${de(B.n)}. ${C.d}`}),
    el("div", {class:"tag", style:"margin-top:4px", text:"Pourquoi elle te ressemble"}),
    ul,
    el("div", {class:"links"},
      S.u ? el("a", {href:S.u, target:"_blank", rel:"noopener", text:S.n + " →"}) : null,
      el("a", {href:CL + C.u, target:"_blank", rel:"noopener", text:C.n + " →"}),
      el("a", {href:HI + "#" + B.a, target:"_blank", rel:"noopener", text:B.n + " →"})),
    el("div", {class:"qrow"}, infoBtn("sp", g.sp, S.n + " ?"), infoBtn("c", g.c, C.n + " ?"), infoBtn("bg", g.bg, B.n + " ?")),
    el("p", {style:"margin-top:12px"}, el("button", {class:chosen ? "btn" : "btn ghost", type:"button", text:chosen ? "Point de départ choisi ✓ (annuler)" : "Partir de cette proposition", onclick:() => {
      state.choice = chosen ? null : i;
      if (state.choice != null) { state.bg = g.bg; state.slots = ["", ""]; state.sh.cls = g.c; state.sh.sp = g.sp; state.prop = {c:g.c, sp:g.sp, bg:g.bg, i}; toast("Proposition " + (i + 1) + " reprise : tout reste modifiable"); }
      else { state.prop = null; }
      renderChoices();
      save(); renderResults(); renderStats(); refreshSummary();
    }}))
  );
}

/* Savoir du personnage : k = jetons sp:espèce, c:classe, bg:historique, ab:raison d'être à la Herse (index de l'option). */
const SAVOIR = [
  {k:"sp:nai", t:"Entre nains", f:"La garnison de la Herse obéit à une sergente naine, Hargra."},
  {k:"sp:hal", t:"Une hôtesse de ton peuple", f:"Mère Bramble, qui tient la Herse depuis vingt ans, est halfeline."},
  {k:"sp:tie", t:"Les regards", f:"Le hameau de la Herse se méfie des étrangers. Tu sais d'expérience vers qui se tournent d'abord les accusations."},
  {k:"c:clr c:pal bg:aco bg:erm", t:"La déesse mortelle", f:"Pendant le Temps des Troubles, en 1358, Mystra elle-même périt. Une mortelle, Minuit, est devenue la nouvelle déesse de la magie."},
  {k:"c:clr c:pal bg:aco", t:"Le nom de Bhaal", f:"Bhaal, dieu du meurtre, est mort en 1358. Mais ses enfants mortels ont ensanglanté la Porte de Baldur et l'Amn en 1368 et 1369."},
  {k:"c:mag c:ens c:occ c:brd bg:sag", t:"La magie en Amn", f:"En Amn, au sud du col, user de magie profane sans licence est un crime. À Athkatla, les Mages encapuchonnés traquent les contrevenants."},
  {k:"c:rod c:dru c:bar bg:gui", t:"Les pics des Nuages", f:"Ces montagnes sont terre de dragons. Plus bas, la région connaît aussi kobolds, gnolls et ankhegs."},
  {k:"c:rod c:dru bg:gui bg:voy bg:fer dest:2", t:"Les deux chemins", f:"Par la montagne, Sam'Areth est à quatre jours de marche, et en hiver on peut s'y égarer. Par la vallée puis la barque sur le lac, on compte environ trois jours."},
  {k:"c:rou bg:cri bg:cha", t:"L'Ombre d'Amn", f:"À Athkatla, la guilde des Voleurs de l'Ombre tient la pègre d'Amn. Ses agents opèrent bien au-delà de la capitale."},
  {k:"c:gue c:pal bg:sol bg:gar", t:"La garnison de la Herse", f:"Une petite quinzaine de soldats sous la sergente naine Hargra : un tiers vient d'Amn, un tiers de la Porte de Baldur, un tiers de Sam'Areth."},
  {k:"bg:mch bg:arn bg:nob", t:"Le Trône de Fer", f:"Né en 1347, le Trône de Fer a été décapité à la Porte de Baldur en 1368. On dit que ses restes n'ont pas désarmé."},
  {k:"bg:mch bg:voy bg:cri", t:"Le Réseau noir", f:"Les Zhentarim, qu'on appelle le Réseau noir, vivent du commerce des caravanes, et de ce qu'elles transportent à l'abri des regards."},
  {k:"bg:mch bg:voy bg:gui ab:4 dest:2", t:"Les prix du col", f:"Pour gagner Sam'Areth : la barque du lac coûte 1 po ; une place en caravane, 2 po par jour ; un cheval, 5 po par jour et 50 po de caution."},
  {k:"ab:0 dest:0 bg:cri bg:cha", t:"Les portes de Sam'Areth", f:"La porte de la ville est fermée : on n'entre qu'en payant, et après contrôle. Les faubourgs vivent sous couvre-feu."},
  {k:"ab:0 bg:aco bg:ati", t:"Mi-Hiver", f:"Cette année, la fête de Mi-Hiver est interdite à Sam'Areth."},
  {k:"ab:1", t:"Faire estimer", f:"À Sam'Areth, c'est au marché et dans les ateliers des faubourgs qu'on fait estimer un objet."},
  {k:"ab:5", t:"La maison", f:"Mère Bramble tient la Herse depuis vingt ans. Le hameau compte trois commerces et une vingtaine d'habitants à l'année, qui se méfient des étrangers. La suite coûte 5 po la nuit ; le cellier déborde de provisions."},
  {k:"ab:2 ab:3 ab:6", t:"Un hameau qui accuse", f:"Ici, quand quelque chose tourne mal, le hameau cherche vite un coupable parmi les étrangers."},
  {k:"ab:7 bg:mrn c:dru", t:"La tempête", f:"Une tempête de cette force ferme le col : personne ne monte ni ne descend tant qu'elle souffle."}
];
function knowTokens() {
  const g = baseGuess() || {}, t = new Set(), sp = curSp(), c = curCls(), bg = state.bg || g.bg || "";
  if (sp) t.add("sp:" + sp); if (c) t.add("c:" + c); if (bg) t.add("bg:" + bg);
  if (state.a.auberge != null && state.a.auberge !== "") t.add("ab:" + state.a.auberge);
  if (state.a.destination != null && state.a.destination !== "") t.add("dest:" + state.a.destination);
  return t;
}
function knowWhy(k, t) {
  const tok = k.split(" ").find(x => t.has(x)) || "", [ty, v] = tok.split(":");
  if (ty === "sp") return "Parce que tu es " + SPECIES[v].n.toLowerCase();
  if (ty === "c") return "Parce que tu es " + CLASSES[v].n.toLowerCase();
  if (ty === "bg") return "Par ton passé : " + BACKGROUNDS[v].n.toLowerCase();
  if (ty === "ab") return "Par ce qui t'amène à la Herse";
  if (ty === "dest") return "Par le but de ta route";
  return "";
}
function renderSavoir() {
  const t = knowTokens(), knows = k => k.split(" ").some(x => t.has(x));
  document.querySelectorAll("[data-know]").forEach(n => { n.hidden = !knows(n.dataset.know); });
  document.querySelectorAll("[data-nknow]").forEach(n => { n.hidden = knows(n.dataset.nknow); });
  const g = $("#savoirGrid"), who = $("#savoirWho"); if (!g) return;
  g.replaceChildren();
  const sp = curSp(), c = curCls();
  if (!sp && !c && !t.size) {
    who.replaceChildren("Ton personnage n'existe pas encore : ce qu'il sait dépend de lui. ", el("a", {href:"volume-3.html#questionnaire", text:"Réponds d'abord aux questions du Troisième Volume."}));
    return;
  }
  const bg = state.bg || (baseGuess() || {}).bg || "";
  who.textContent = [heroName(), sp ? SPECIES[sp].n : "", c ? CLASSES[c].n : "", bg ? BACKGROUNDS[bg].n : ""].filter(Boolean).join(" · ");
  const list = SAVOIR.filter(e => knows(e.k));
  if (!list.length) { g.append(el("div", {class:"card"}, el("p", {text:"Pour l'instant, ton personnage n'en sait pas plus que les autres. Ce qu'il apprendra se jouera à la table."}))); return; }
  list.forEach(e => g.append(el("div", {class:"card"}, el("h3", {text:e.t}), el("p", {text:e.f}), el("span", {class:"why", text:knowWhy(e.k, t)}))));
}
function renderReperes() {
  const g = $("#reperesGrid"); g.replaceChildren();
  REPERES.forEach(({t, l}) => {
    const ul = el("ul");
    l.forEach(({f, x}) => ul.append(el("li", {}, x ? el("span", {class:"house", text:"à fixer"}) : null, f)));
    g.append(el("div", {class:"card"}, el("h3", {text:t}), ul));
  });
}

function renderResults() {
  const box = $("#results"); box.replaceChildren();
  box.append(el("h3", {class:"subhead", text:"Le portrait"}), el("div", {class:"grid", style:"grid-template-columns:1fr"}, portraitCard()));
  if (answeredCount() < 5) { box.append(el("p", {class:"empty", text:"Réponds à au moins cinq questions à choix pour voir se dessiner des personnages."})); return; }
  const s = scores();
  const sg = el("div", {class:"grid deck"});
  suggestions().forEach((g, i) => sg.append(suggestionCard(g, i)));
  sg.append(el("article", {class:"card sugg self"},
    el("div", {class:"tag", text:"Ou bien"}), el("h3", {text:"Je choisis moi-même"}),
    el("p", {text:"Espèce, classe et historique : tu prends ce que tu veux, dans des menus, avec l'explication de chaque option."}),
    el("p", {style:"margin-top:12px"}, el("button", {class:"btn ghost", type:"button", text:"Je choisis moi-même", onclick:() => {
      state.choice = null; state.prop = null; state.sh.cls = ""; state.sh.sp = ""; state.bg = ""; state.slots = ["", ""];
      save(); renderChoices(); renderStats(); renderResults(); refreshSummary(); openSection("caracteristiques");
    }}))));
  box.append(el("h3", {class:"subhead", text:"Trois propositions"}),
    el("div", {class:"prop-note"}, el("b", {text:"Voici trois propositions, tirées de tes réponses. "}), "Ce ne sont que des idées : tu peux partir de l'une d'elles, en mélanger, ou tout choisir toi-même à l'étape suivante. Rien n'est décidé tant que tu n'as pas choisi. Le « ? » à côté d'un nom explique ce que c'est."), sg, el("p", {class:"swipe", "aria-hidden":"true", text:"← fais glisser →"}));
  const det = el("details", {class:"sub", style:"margin-top:24px"}, el("summary", {text:"Voir le détail des pistes, catégorie par catégorie"}));
  const block = (title, dict, fn) => {
    const g = el("div", {class:"grid"});
    top(dict, s).forEach(([k, p], r) => g.append(fn(k, p, r)));
    det.append(el("h3", {class:"subhead", text:title}), g);
  };
  block("Espèces", SPECIES, speciesCard);
  block("Classes", CLASSES, classCard);
  block("Historiques", BACKGROUNDS, bgCard);
  box.append(det);
  box.append(el("p", {class:"row", style:"margin-top:24px"},
    el("a", {class:"btn", href:"#caracteristiques", text:"Répartir mes caractéristiques"}),
    el("a", {class:"btn ghost", href:"#envoyer", text:"Envoyer au Maître du Jeu"})));
}

/* ---------- Étape 1 : « ? » et ligne de conséquence sous chaque menu ---------- */
function renderPickInfo() {
  const P = state.prop || null;
  const mark = (key, val) => !val ? "" : P && P[key] === val ? `<span class="from">proposé (proposition ${P.i + 1}), tu peux changer</span>` : `<span class="from mine">ton choix</span>`;
  const sp = state.sh.sp, c = state.sh.cls, bg = state.bg;
  const set = (id, html) => { const n = $(id); if (n) n.innerHTML = html; };
  const esc = t => String(t).replace(/[&<>]/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;"})[m]);
  set("#lnSp", sp ? mark("sp", sp) + esc(SPECIES[sp].d) : "Choisis une espèce.");
  set("#lnCls", c ? mark("c", c) + esc(`${CLASSES[c].n} : ${CLASSES[c].d} Caractéristique principale : ${CLASSES[c].c}.`) : "Choisis une classe.");
  set("#lnBg", bg ? mark("bg", bg) + esc(`Renforce ${BACKGROUNDS[bg].c.join(", ")} · don : ${BACKGROUNDS[bg].f} · compétences : ${BACKGROUNDS[bg].s}.`) : "Choisis un historique.");
  [["#qSp", "sp", sp], ["#qCls", "c", c], ["#qBg", "bg", bg]].forEach(([id, kind, k]) => { const n = $(id); if (!n) return; n.replaceChildren(); if (k) n.append(infoBtn(kind, k, "?")); });
}
/* Genre : masculin, féminin, agenré ou non communiqué */
const GENRES = [["m", "Masculin", "male"], ["f", "Féminin", "female"], ["a", "Agenré", "androgynous"], ["n", "Non communiqué", ""]];
const genreTxt = () => (GENRES.find(g => g[0] === state.a.genre) || [])[1] || "";
const genreEn = () => (GENRES.find(g => g[0] === state.a.genre) || [])[2] || "";
function renderGenre() {
  const box = $("#pickGenre"); if (!box) return; box.replaceChildren();
  GENRES.forEach(([k, t]) => box.append(el("button", {type:"button", role:"radio", "aria-checked":String(state.a.genre === k), text:t, onclick:() => { state.a.genre = k; save(); renderGenre(); renderSheet(); refreshSummary(); if (typeof renderPrompts === "function") renderPrompts(); if (typeof renderSteps === "function") renderSteps(); renderCheck(); }})));
}
/* Taille : fourchettes AideDD 2024 (« Description des espèces »), en cm. L'aasimar n'y figure pas. */
const HEIGHT = {aas:{M:[135,200]} /* maison : moyenne elfe (1,50–1,85) et humain (1,20–2,15) */, dra:{M:[150,215]}, elf:{M:[150,185]}, gno:{P:[90,120]}, gol:{M:[215,245]}, hal:{P:[60,90]}, hum:{M:[120,215],P:[60,120]}, nai:{M:[120,150]}, orc:{M:[180,215]}, tie:{M:[120,215],P:[90,120]}};
const cmTxt = cm => (cm >= 100 ? (cm / 100).toFixed(2).replace(".", ",") + " m" : cm + " cm");
function renderHeight() {
  const box = $("#heightBox"); if (!box) return; box.replaceChildren();
  const sp = state.sh.sp, H = HEIGHT[sp];
  if (!sp) { box.append(el("div", {class:"bonusrow"}, el("label", {text:"Taille :"}), el("span", {class:"empty", text:"choisis d'abord une espèce"}))); return; }
  if (!H) {
    const sel = el("select", {id:"pickTaille"}, el("option", {value:"", text:"— choisir —"}), ...["Petit pour son espèce", "Moyen pour son espèce", "Grand pour son espèce"].map(v => el("option", {value:v, text:v})));
    sel.value = state.a.taille || ""; sel.addEventListener("change", () => { state.a.taille = sel.value; save(); renderSheet(); refreshSummary(); });
    box.append(el("div", {class:"bonusrow"}, el("label", {for:"pickTaille", text:"Taille :"}), sel), el("p", {class:"pickline", text:"AideDD ne donne pas de fourchette de taille pour cette espèce."}));
    return;
  }
  const cats = Object.keys(H);
  if (!cats.includes(state.a.hcat)) state.a.hcat = cats[0];
  const [lo, hi] = H[state.a.hcat];
  let cm = state.a.hcm; let adj = false;
  if (typeof cm !== "number" || cm < lo || cm > hi) { adj = typeof cm === "number"; cm = Math.round((lo + hi) / 2); }
  state.a.hcm = cm; state.a.taille = cmTxt(cm); save();
  const val = el("span", {class:"hval", text:cmTxt(cm)});
  const rng = el("input", {type:"range", id:"inTaille", min:String(lo), max:String(hi), step:"1", value:String(cm), "aria-label":"Taille"});
  rng.addEventListener("input", () => { state.a.hcm = +rng.value; state.a.taille = cmTxt(+rng.value); val.textContent = state.a.taille; save(); });
  rng.addEventListener("change", () => { renderSheet(); refreshSummary(); });
  const row = el("div", {class:"hrow"}, el("label", {for:"inTaille"}, "Taille :", val));
  if (cats.length > 1) row.append(el("div", {class:"hcat", role:"group", "aria-label":"Catégorie de taille"}, ...cats.map(k => el("button", {type:"button", "aria-pressed":String(state.a.hcat === k), text:k === "M" ? "Moyen" : "Petit", onclick:() => { state.a.hcat = k; state.a.hcm = null; save(); renderHeight(); renderSheet(); refreshSummary(); }}))));
  row.append(rng, el("div", {class:"hb"}, el("span", {text:cmTxt(lo)}), el("span", {text:cmTxt(hi)})));
  if (adj) row.append(el("p", {class:"pickline", text:"Taille ajustée à ton espèce."}));
  box.append(row);
}
/* Barre d'étapes */
function renderSteps() {
  const nav = $("#steps"); if (!nav) return;
  const c = curCls(), sp = curSp(), K = KIT[c];
  const st1 = !!(c && sp && state.a.genre && state.bg && (!LINEAGE[sp] || state.sh.lin));
  const st2 = 27 - spent() === 0 && !!state.bg && (state.mode === "111" || (state.slots[0] && state.slots[1]));
  const st3 = !!K && state.sh.skills.length >= K.n && (!SPSKILL[sp] || state.sh.spSkill) && (!K.exp || state.sh.exp.length >= K.exp) && (!K.ma || state.sh.mastery);
  const sm = c && spellMax(c); let st4 = !!c; if (sm) { const pk = spellPick(c); st4 = pk.c.length >= sm.c && pk.l.length >= sm.l; } if (c === "occ" && !state.sh.inv) st4 = false; if (miCls()) { const m = miPick(); if (m.c.length < 2 || m.l.length < 1) st4 = false; }
  const g = state.sh.st || {}; const st7 = !!(g.m && g.r && g.a && g.g && g.s) && stCost() <= START_PO;
  const L = [["1", "Choix", st1], ["2", "Caractéristiques", st2], ["3", "Compétences", st3], ["4", "Sorts", st4, c && !sm ? "aucun" : null], ["5", "Passé", null, "facultatif"], ["6", "Apparence", null, "facultatif"], ["7", "Équipement", st7]];
  nav.replaceChildren(...L.map(([n, t, ok, alt]) => el("a", {href:"#st-" + n, class:ok ? "done" : ok === null ? "opt" : "", onclick:e => { e.preventDefault(); const h = document.getElementById("st-" + n); if (h) h.scrollIntoView({block:"start"}); }}, el("b", {text:n}), el("span", {text:t}), el("small", {text:alt || (ok ? "fait" : "à faire")}))));
}

/* ---------- Bulle « ? » : la carte du compendium, sur place ---------- */
function infoCard(kind, k) { return kind === "sp" ? speciesCard(k) : kind === "c" ? classCard(k) : bgCard(k); }
function openInfo(kind, k) {
  if (!k) return;
  let d = document.getElementById("infoDlg");
  if (!d) {
    d = el("dialog", {id:"infoDlg", class:"info", "aria-label":"Qu'est-ce que c'est ?"});
    d.addEventListener("click", e => { if (e.target === d) d.close(); });
    document.body.append(d);
  }
  d.replaceChildren(
    el("div", {class:"ihead"}, el("b", {text:kind === "sp" ? "L'espèce" : kind === "c" ? "La classe" : "L'historique"}), el("button", {class:"qbtn", type:"button", "aria-label":"Fermer", text:"×", onclick:() => d.close()})),
    el("div", {class:"ibody"}, infoCard(kind, k)),
    el("div", {class:"ifoot"}, el("button", {class:"btn ghost", type:"button", text:"Voir dans le compendium", onclick:() => { d.close(); goComp(kind, k); }})));
  d.showModal();
}
function goComp(kind, k) {
  const tab = kind === "sp" ? "especes" : kind === "c" ? "classes" : "historiques";
  const go = () => { const b = document.querySelector(`[data-tab="${tab}"]`); if (b) b.click(); openSection("compendium"); };
  if (document.getElementById("compendium")) go(); else location.href = "volume-1.html#compendium";
}
function infoBtn(kind, k, label) {
  return el("button", {class:"qbtn", type:"button", "aria-label":"Qu'est-ce que c'est ? " + (label || ""), text:label || "?", onclick:e => { e.preventDefault(); openInfo(kind, typeof k === "function" ? k() : k); }});
}

/* ---------- Compendium ---------- */
const COMP_INTRO = {
  especes:["Ce qu'est une espèce", "Ton espèce, c'est ton peuple : ce que ton corps sait faire de naissance.", ["Elle fixe ta taille (Petite ou Moyenne) et ta vitesse.", "Elle te donne des traits : vision dans le noir, résistance à un type de dégâts, sorts innés, souffle, chance…", "Elle donne ta langue en plus du commun (règle de la table).", "Elle ne change pas tes caractéristiques : c'est l'historique qui le fait."]],
  classes:["Ce qu'est une classe", "Ta classe, c'est ton métier d'aventurier : ce que tu fais en combat et hors combat. C'est le choix qui pèse le plus sur ta façon de jouer.", ["Elle fixe tes points de vie, les armes et armures que tu sais manier, et tes jets de sauvegarde maîtrisés.", "Elle donne tes compétences (à choisir dans sa liste) et tes capacités, dont les sorts pour les lanceurs.", "Sa caractéristique principale est celle où placer ton meilleur score."]],
  historiques:["Ce qu'est un historique", "Ton historique, c'est ce que tu faisais avant l'aventure. C'est souvent lui, plus que l'espèce, qui façonne la personnalité de ton personnage.", ["Il donne +2 et +1 (ou +1, +1 et +1) à trois caractéristiques.", "Il donne un don d'origine, deux compétences et un outil.", "Il raconte d'où tu viens : le Maître du Jeu s'en servira dans l'histoire."]]};
function renderComp(tab) {
  const ci = $("#compIntro"), T = COMP_INTRO[tab];
  if (ci && T) ci.replaceChildren(el("h3", {text:T[0]}), el("p", {style:"margin:0", text:T[1]}), el("ul", {}, ...T[2].map(t => el("li", {text:t}))));
  const g = $("#comp"); g.replaceChildren();
  if (tab === "classes") Object.keys(CLASSES).forEach(k => g.append(classCard(k)));
  if (tab === "especes") Object.keys(SPECIES).forEach(k => g.append(speciesCard(k)));
  if (tab === "historiques") Object.keys(BACKGROUNDS).forEach(k => g.append(bgCard(k)));
  document.querySelectorAll(".tabs button").forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === tab)));
}
document.querySelectorAll(".tabs button").forEach(b => b.addEventListener("click", () => { renderComp(b.dataset.tab); const t = document.querySelector(".tabs"), c = $("#comp"); const y = c.getBoundingClientRect().top + scrollY - t.offsetHeight - 24; if (scrollY > y) scrollTo(0, y); }));

/* ---------- Stats (achat de points) ---------- */
const COST = {8:0, 9:1, 10:2, 11:3, 12:4, 13:5, 14:7, 15:9};
const spent = () => state.stats.reduce((t, v) => t + COST[v], 0);
const mod = v => { const m = Math.floor((v - 10) / 2); return (m >= 0 ? "+" : "") + m; };
function bonusFor(idx) {
  const b = BACKGROUNDS[state.bg]; if (!b) return 0;
  const name = ABIL[idx];
  if (state.mode === "111") return b.c.includes(name) ? 1 : 0;
  if (state.slots[0] === name) return 2;
  if (state.slots[1] === name) return 1;
  return 0;
}
function renderStats() {
  if (typeof renderSheet === "function" && $("#sheet")) setTimeout(renderSheet, 0);
  const pool = 27 - spent();
  $("#pool").textContent = pool;
  $("#bgName").textContent = state.bg ? BACKGROUNDS[state.bg].n + " (" + BACKGROUNDS[state.bg].c.join(", ") + ")" : "aucun (étape 1)";
  const box = $("#stats"); box.replaceChildren();
  let over = false;
  state.stats.forEach((v, idx) => {
    const bonus = bonusFor(idx), fin = v + bonus;
    if (fin > 17) over = true;
    const minus = el("button", {type:"button", "aria-label":"Diminuer " + ABIL[idx], text:"−", onclick:() => { state.stats[idx]--; save(); renderStats(); refreshSummary(); }});
    const plus = el("button", {type:"button", "aria-label":"Augmenter " + ABIL[idx], text:"+", onclick:() => { state.stats[idx]++; save(); renderStats(); refreshSummary(); }});
    if (v <= 8) minus.disabled = true;
    if (v >= 15 || COST[v + 1] - COST[v] > pool) plus.disabled = true;
    box.append(el("div", {class:"stat"},
      v2(ABIL_IC[idx], "v2i st"),
      el("div", {class:"n", text:ABIL[idx]}),
      el("div", {class:"v", text:String(fin)}),
      el("div", {class:"m", text:"modificateur " + mod(fin)}),
      el("div", {class:"b", text:bonus ? `${v} +${bonus} → ${fin} (historique)` : `base ${v}`}),
      el("div", {class:"stepper"}, minus, plus)));
  });
  const sel = $("#bgPick");
  if (!sel.options.length) {
    sel.append(el("option", {value:"", text:"— choisir —"}));
    Object.entries(BACKGROUNDS).forEach(([k, b]) => sel.append(el("option", {value:k, text:b.n})));
  }
  sel.value = state.bg || "";
  renderBonus();
  $("#statWarn").textContent = over ? "Une caractéristique dépasse 17 : déplace le bonus ou baisse la base." : (pool > 0 ? `Il te reste ${pool} point${pool > 1 ? "s" : ""} à dépenser.` : "");
}
on("#bgPick", "change", e => { state.bg = e.target.value; state.slots = ["", ""]; state.sh.tool = ""; save(); renderStats(); renderChoices(); renderPickInfo(); });
function renderBonus() {
  const box = $("#bonusBox"); if (!box) return; box.replaceChildren();
  const b = BACKGROUNDS[state.bg];
  if (!b) { box.className = "bonusbox"; box.append(el("h3", {text:"Le bonus de ton historique"}), el("p", {class:"empty", text:"Choisis d'abord un historique (étape 1) : il dira quelles caractéristiques il renforce."})); return; }
  const done = state.mode === "111" || (state.slots[0] && state.slots[1]);
  box.className = "bonusbox" + (done ? "" : " todo");
  const upd = () => { save(); renderStats(); refreshSummary(); if (typeof renderSteps === "function") renderSteps(); };
  const modes = el("div", {class:"bmodes", role:"group", "aria-label":"Répartition du bonus"},
    el("button", {type:"button", "aria-pressed":String(state.mode !== "111"), text:"+2 et +1", onclick:() => { state.mode = "21"; upd(); }}),
    el("button", {type:"button", "aria-pressed":String(state.mode === "111"), text:"+1, +1 et +1", onclick:() => { state.mode = "111"; state.slots = ["", ""]; upd(); }}));
  const cards = el("div", {class:"bcards"});
  b.c.forEach(name => {
    const idx = ABIL.indexOf(name), base = state.stats[idx], bon = bonusFor(idx), fin = base + bon;
    const m = Math.floor((fin - 10) / 2);
    const card = el("div", {class:"bcard" + (bon ? " on" : "")}, v2(ABIL_IC[idx], "v2i st"), el("div", {class:"n", text:name}),
      el("div", {class:"badge", text:bon ? "+" + bon : ""}),
      el("div", {class:"calc", text:bon ? `${base} + ${bon} = ${fin} (modificateur ${m >= 0 ? "+" : ""}${m})` : `${base} (modificateur ${m >= 0 ? "+" : ""}${m})`}));
    if (state.mode !== "111") {
      const bb = el("div", {class:"bb"}); let cap = "";
      [[2, 0], [1, 1]].forEach(([v, si]) => {
        const on = state.slots[si] === name;
        const btn = el("button", {type:"button", "aria-pressed":String(on), "aria-label":`+${v} en ${name}`, text:"+" + v, onclick:() => {
          if (on) state.slots[si] = ""; else { state.slots[si] = name; if (state.slots[1 - si] === name) state.slots[1 - si] = ""; }
          upd();
        }});
        if (!on && base + v > 17) { btn.disabled = true; cap = "Ce score dépasserait 17"; }
        bb.append(btn);
      });
      card.append(bb, el("div", {class:"cap", text:cap}));
    }
    cards.append(card);
  });
  box.append(el("h3", {text:`Le bonus de ton historique : ${b.n}`}),
    ...(done ? [] : [el("p", {class:"todo-t", text:"À faire : place ton +2 et ton +1."})]),
    el("p", {text:`Ton historique renforce trois caractéristiques : ${b.c.join(", ")}. Choisis comment répartir son bonus : +2 à l'une et +1 à une autre, ou +1 aux trois. Aucune ne peut dépasser 17.`}),
    modes, cards);
}
on("#resetStats", "click", () => { state.stats = [8,8,8,8,8,8]; save(); renderStats(); refreshSummary(); });

/* ---------- Apparence et prompts d'illustration ---------- */
const LOOK = [
  ["age", "Âge apparent", [["Jeune adulte", "young adult"], ["Dans la force de l'âge", "mature"], ["Mûr, buriné", "middle-aged, weathered"], ["Âgé", "old"], ["Vénérable", "venerable, ancient-looking"]]],
  ["build", "Carrure", [["Fluet", "slight and wiry"], ["Élancé", "slender"], ["Athlétique", "athletic"], ["Trapu", "stocky and broad"], ["Massif", "massive and powerful"], ["Rond", "round and sturdy"]]],
  ["skin", "Peau", sp => sp === "dra" ? [["Écailles rouges", "red scales"], ["Écailles bleues", "blue scales"], ["Écailles vertes", "green scales"], ["Écailles noires", "black scales"], ["Écailles blanches", "white scales"], ["Écailles d'or", "gold scales"], ["Écailles d'argent", "silver scales"], ["Écailles de bronze", "bronze scales"], ["Écailles de cuivre", "copper scales"], ["Écailles d'airain", "brass scales"]]
      : sp === "tie" ? [["Rouge sombre", "deep red skin"], ["Violette", "violet skin"], ["Bleu crépuscule", "dusky blue skin"], ["Gris cendre", "ash-grey skin"], ["Teinte humaine", "human-toned skin"]]
      : sp === "gol" ? [["Gris pierre, marbrée", "stone-grey skin with darker mottled patches"], ["Ardoise, marques claires", "slate skin with pale markings"], ["Brun terre, marbrée", "earth-brown skin with darker patches"]]
      : sp === "orc" ? [["Gris-vert", "grey-green skin"], ["Grise", "grey skin"], ["Brun sombre", "dark brown skin"], ["Olive", "olive skin"]]
      : [["Très claire", "very fair skin"], ["Claire", "fair skin"], ["Mate", "olive skin"], ["Brune", "brown skin"], ["Foncée", "dark brown skin"], ["Très foncée", "deep dark skin"]]],
  ["hair", "Cheveux", [["Noirs", "black hair"], ["Bruns", "brown hair"], ["Châtains", "chestnut hair"], ["Roux", "red hair"], ["Blonds", "blond hair"], ["Blancs", "white hair"], ["Gris", "grey hair"], ["Argentés", "silver hair"], ["Crâne nu", "bald head"]]],
  ["cut", "Coiffure", [["Courts", "short-cropped"], ["Longs et libres", "long and loose"], ["Tressés", "braided"], ["Attachés", "tied back"], ["En bataille", "wild and unkempt"], ["Rasés sur les côtés", "shaved on the sides"]]],
  ["eyes", "Yeux", [["Bruns", "brown eyes"], ["Noirs", "dark eyes"], ["Verts", "green eyes"], ["Bleus", "blue eyes"], ["Gris", "grey eyes"], ["Ambre", "amber eyes"], ["Dorés", "golden eyes"], ["Violets", "violet eyes"]]],
  ["beard", "Pilosité du visage", [["Glabre", "clean-shaven"], ["Barbe de quelques jours", "stubble"], ["Moustache", "a moustache"], ["Barbe courte", "a short beard"], ["Barbe longue", "a long beard"], ["Barbe tressée, anneaux", "a braided beard with rings"]]],
  ["garb", "Tenue", [["De voyage, cape à capuche", "practical travel clothes and a hooded cloak"], ["Fourrures d'hiver", "warm furs and a heavy winter cloak"], ["Riche et brodée", "fine embroidered garments"], ["Longue robe", "long robes"], ["Usée, rapiécée", "worn, patched clothes"], ["Tabard militaire", "a military tabard"], ["Mystique, amulettes", "layered mystical garments with charms"]]],
  ["colors", "Couleurs dominantes", [["Bruns et verts", "earthy browns and greens"], ["Bleus profonds et noir", "deep blues and black"], ["Pourpre et or", "purple and gold"], ["Cramoisi et cuir sombre", "crimson and dark leather"], ["Blanc et argent", "white and silver"], ["Gris éteints", "muted greys"], ["Vives et gaies", "bright, joyful colours"]]],
  ["expr", "Expression", [["Sérieuse", "serious"], ["Rieuse", "warm and amused"], ["Fière", "proud"], ["Mélancolique", "melancholic"], ["Méfiante", "wary"], ["Sereine", "serene"], ["Farouche", "fierce"]]],
  ["pose", "Attitude en pied", [["Debout, fier", "standing tall and proud"], ["En garde", "in a ready combat stance"], ["Au repos, appuyé sur son arme", "relaxed, leaning on a weapon or staff"], ["En marche", "striding forward"], ["Lançant un sort", "casting a spell, one hand glowing"]]]
];
const LOOK_SP = {aas:"aasimar with a faint celestial glow in the eyes", dra:"dragonborn with a draconic head, no hair", elf:"elf with long pointed ears", gno:"gnome, small, with large expressive eyes", gol:"goliath, towering and broad", hal:"halfling, small and nimble, bare feet", hum:"human", nai:"dwarf, short and stout", orc:"orc with small tusks", tie:"tiefling with curved horns and a long tail"};
const CLS_EN = {bar:"barbarian", brd:"bard", clr:"cleric", dru:"druid", ens:"sorcerer", gue:"fighter", mag:"wizard", moi:"monk", occ:"warlock", pal:"paladin", rod:"ranger", rou:"rogue"};
const CLS_FOCUS = {brd:"a lute slung on the back", clr:"a holy symbol on a chain", dru:"a gnarled wooden staff", ens:"a glowing crystal", mag:"a spellbook at the belt", occ:"an arcane orb with a faint eldritch light", pal:"a holy symbol on the shield", rod:"a longbow and a quiver", moi:"simple wrapped hands"};
const ITEM_EN = {matel:"padded armor", cuir:"leather armor", clou:"studded leather armor", peau:"hide armor", chem:"a chain shirt", ecai:"scale mail", cuir2:"a breastplate", demi:"half plate armor", brog:"ring mail", cotte:"chain mail", clib:"splint armor", harn:"full plate armor",
  baton:"a quarterstaff", dague:"a dagger", gourd:"a club", hachet:"a handaxe", javel:"a javelin", lance:"a spear", marlg:"a light hammer", masse:"a mace", massue:"a greatclub", serpe:"a sickle", arbl:"a light crossbow", arcc:"a shortbow", flech:"darts", frond:"a sling", cimet:"a scimitar", coutil:"a glaive", e2m:"a greatsword", ecour:"a shortsword", elong:"a longsword", fleau:"a flail", fouet:"a whip", h2m:"a greataxe", hache:"a battleaxe", halle:"a halberd", larcon:"a lance", maill:"a maul", marg:"a warhammer", morg:"a morningstar", picg:"a war pick", pique:"a pike", rapi:"a rapier", trid:"a trident", arbp:"a hand crossbow", arblo:"a heavy crossbow", arcl:"a longbow", sarb:"a blowgun"};
const lookOpts = (f, sp) => typeof f[2] === "function" ? f[2](sp) : f[2];
const lookEn = (k, sp) => { const f = LOOK.find(x => x[0] === k), v = (state.look || {})[k]; if (!f || !v) return ""; const o = lookOpts(f, sp).find(x => x[0] === v); return o ? o[1] : ""; };
function renderLook() {
  const box = $("#look"); if (!box) return;
  state.look = state.look || {}; const sp = curSp(); box.replaceChildren();
  LOOK.forEach(f => {
    if (sp === "dra" && ["hair", "cut", "beard"].includes(f[0])) return;
    const opts = lookOpts(f, sp), sel = el("select", {id:"look-" + f[0]}, el("option", {value:"", text:"— au choix —"}), ...opts.map(([v]) => el("option", {value:v, text:v})));
    if (!opts.some(o => o[0] === state.look[f[0]])) state.look[f[0]] = "";
    sel.value = state.look[f[0]] || "";
    sel.addEventListener("change", () => { state.look[f[0]] = sel.value; save(); renderPrompts(); refreshSummary(); });
    box.append(el("div", {}, el("label", {for:"look-" + f[0], text:f[1]}), sel));
  });
}
function gearForPrompt(S) {
  const c = S.c, buy = state.sh.eqMode === "buy", cart = state.sh.cart || {};
  let w = "", a = "", sh = false;
  if (state.sh.eqMode === "start") {
    const g = ensureSt(), EN = {vetements:"sturdy wool traveling clothes and a hooded cloak", cuir:"boiled leather armor", chem:"a chain shirt with a dark red tabard over it", "robe-cape":"a scholar's long robe under a cloak with faint violet runes"};
    const GEN = {"g-cuir":"plain brown leather gloves", "g-fourr":"fur-lined fingerless mittens", "g-maille":"mail gauntlets", "g-cav":"long leather riding gloves", "g-nage":"dark leather gloves with faint wave-like engravings"};
    const BEN = {"b-elf":"soft elven boots of supple grey-green leather", "b-gel":"fur-lined boots with frost-white trim", "b-sept":"tall riding boots with silver buckles"};
    w = [g.m && ITEM_EN[g.m], g.r && ITEM_EN[g.r] && ITEM_EN[g.r] + " slung on the back"].filter(Boolean).join(", with ");
    a = [EN[g.a], BEN[g.u] || {"b-fourr":"fur-lined winter boots", "b-cav":"tall leather riding boots", "b-ferr":"hobnailed boots with reinforced toes"}[g.b] || "worn leather traveling boots", GEN[g.u === "g-nage" ? "g-nage" : g.g], g.s === "besace" ? "a worn leather satchel across the body" : g.s === "sac-dos" ? "a canvas backpack with a bedroll" : ""].filter(Boolean).join(", ");
    const af = [EN[g.a], g.s === "besace" ? "a worn leather satchel across the body" : g.s === "sac-dos" ? "a canvas backpack with a bedroll" : ""].filter(Boolean).join(", ");
    return {w, a, af, ar:(ITEM[g.a] && ITEM[g.a].kind === "armor") ? EN[g.a] : "", sh:false};
  }
  if (buy) { const wi = WEAPONS.find(x => cart[x[0]] > 0); w = wi ? ITEM_EN[wi[0]] : ""; const ai = ARMORS.filter(x => cart[x[0]] > 0 && armOk(c, ITEM[x[0]])).pop(); a = ai ? ITEM_EN[ai[0]] : ""; sh = cart.bouc > 0 && c !== "moi"; }
  else {
    const km = kitMelee(c), kr = kitRange(c), mid = state.sh.wMelee || (km && wRow(km[0]) || [])[0], rid = state.sh.wRange || (kr && wRow(kr[0]) || [])[0];
    w = [mid && ITEM_EN[mid], rid && rid !== mid && ITEM_EN[rid] + " slung on the back"].filter(Boolean).join(", with ");
    const aid = state.sh.aBase === "none" ? "" : state.sh.aBase || (ARMORS.find(x => x[1] === kitArmorName(c)) || [])[0]; a = aid ? ITEM_EN[aid] : ""; sh = kitHasShield(c);
  }
  return {w, a, sh};
}
const EQ_URL = "https://vrtlkhal.github.io/dndsamareth/img/equip/";
const EQ_EN = {m:"melee weapon", r:"ranged weapon", a:"outfit", g:"gloves", b:"boots", s:"bag"};
function refImgs() {
  if (state.sh.eqMode !== "start") return [];
  const g = ensureSt(), R = [], add = (id, fr, en) => { if (id) R.push({id, fr, en, url:EQ_URL + id + ".webp"}); };
  const nm = id => (ITEM[id] && ITEM[id].n) || (ST_A.find(x => x.id === id) || ST_G.find(x => x.id === id) || ST_S.find(x => x.id === id) || ST_U.find(x => x.id === id) || {}).n || id;
  if (g.m) add(g.m, nm(g.m), ITEM_EN[g.m] || "the melee weapon");
  if (g.r) add(g.r, nm(g.r), ITEM_EN[g.r] || "the ranged weapon");
  if (g.a) add(g.a, nm(g.a), ITEM[g.a] && ITEM[g.a].kind === "armor" ? "the armour" : "the outfit and cloak");
  if (g.u === "g-nage") add("g-nage", nm("g-nage"), "the gloves"); else if (g.g) add(g.g, nm(g.g), "the gloves");
  const bu = ST_U.find(x => x.id === g.u && x.r === "bottes");
  if (bu) add(bu.id, bu.n, "the boots"); else add("bottes", (ST_B.find(x => x.id === g.b) || ST_B[0]).n, "the boots");
  if (g.s) add(g.s, nm(g.s), "the bag");
  return R;
}
function buildPrompts() {
  const S = computeSheet(); if (!S.c || !S.sp) return null;
  const sp = S.sp, L = k => lookEn(k, sp), G = gearForPrompt(S);
  const lsp = LOOK_SP[sp] || "", kw = (m => m ? m.index : -1)(lsp.match(/ with |, /)), spc = kw > 0 ? lsp.slice(0, kw) + " " + (CLS_EN[S.c] || "") + lsp.slice(kw) : [lsp, CLS_EN[S.c]].filter(Boolean).join(" ");
  const who = [L("age"), L("build"), genreEn(), spc].filter(Boolean).join(" ").replace(/\s+/g, " ");
  const wearTx = (gb, arm) => { if (!gb) return arm; if (/tabard/.test(gb)) return arm + " with " + gb + " worn over it"; const m = gb.match(/^(.*) and (a [^,]*cloak)$/); return m ? m[1] + " under " + arm + ", with " + m[2] + " over it" : gb + " under " + arm; };
  const face = [L("skin"), sp !== "dra" && L("hair") ? (L("cut") ? L("cut") + " " : "") + L("hair") : "", L("eyes"), sp !== "dra" && L("beard") !== "clean-shaven" ? L("beard") : ""].filter(Boolean).join(", ");
  const fr = [txt("allure") && "allure: " + txt("allure"), txt("visage") && "face: " + txt("visage"), txt("signe") && "distinctive detail: " + txt("signe"), txt("presence") && "bearing: " + txt("presence")].filter(Boolean);
  const notes = fr.length ? ` Player's notes (in French, follow them closely): ${fr.join(" ; ")}.` : "";
  const style = "Painterly digital illustration, high detail, warm candle-gold rim light with subtle amethyst-purple accents, Dungeons & Dragons character art. Physically and anatomically correct: natural body proportions, hands with five well-formed fingers, every weapon and object held with a real, natural grip and shown with its correct structure (no bent shafts, no floating or merged parts, strings and straps attached where they should be), cloth and hair falling with gravity, both feet planted on the ground with correct weight, consistent light and shadows.";
  const RI = refImgs(), refLine = RI.length ? ` The equipment must match the attached reference images exactly (shape, colours, materials, ornaments): ${RI.map((r, i) => "image " + (i + 1) + " = " + r.en).join(", ")}.` : "";
  const p1 = `The same character as in the attached full-body image: same face, same features, same hair, same horns, ears or tusks if any, same clothes and colours. Fantasy character portrait, head and shoulders, of ${/^[aeiou]/i.test(who) ? "an" : "a"} ${who}${face ? ", " + face : ""}${L("expr") ? ", " + L("expr") + " expression" : ""}. ${"Wearing " + (L("garb") ? (G.ar ? wearTx(L("garb"), G.ar) : L("garb")) : (G.ar || "adventuring clothes"))}${G.af ? ", " + (G.ar ? G.af.replace(G.ar, "").replace(/^, /, "") : G.af) + " visible at the shoulders" : ""}${L("colors") ? ", in " + L("colors") : ""}.${notes} Painterly digital illustration, high detail, warm candle-gold rim light with subtle amethyst-purple accents, Dungeons & Dragons character art. Anatomically correct face and neck, natural proportions, consistent light and shadows. Plain dark background. No text, no letters, no watermark.`;
  const size = [txt("taille") && "height " + txt("taille"), txt("poids") && "weight " + txt("poids")].filter(Boolean).join(", ");
  const casting = /^casting/.test(L("pose") || "") && G.w && !G.sh, poseTx = casting ? "casting a spell" : (L("pose") || "standing");
  const focus = state.sh.eqMode === "start" && S.c !== "moi" ? "" : CLS_FOCUS[S.c];
  const hold = [G.w && (casting ? (([wm, ...wr]) => "holding " + wm + " in one hand, the other hand raised and glowing with a spell" + (wr.length ? ", with " + wr.join(", with ") : ""))(G.w.split(", with ")) : "holding " + G.w), G.sh && "a shield on the other arm", focus].filter(Boolean).join(", ");
  const p2 = `Full-body fantasy character illustration of ${/^[aeiou]/i.test(who) ? "an" : "a"} ${who}${size ? " (" + size + ")" : ""}${face ? ", " + face : ""}${L("expr") ? ", " + L("expr") + " expression" : ""}, ${poseTx}, entire figure visible from head to feet with a little space around it. ${G.a ? "Wearing " + (G.ar && L("garb") ? G.a.replace(G.ar, wearTx(L("garb"), G.ar)) : (L("garb") ? L("garb") + " under " : "") + G.a) : L("garb") ? "Wearing " + L("garb") : "Wearing adventuring clothes"}${L("colors") ? ", in " + L("colors") : ""}${hold ? ", " + hold : ""}.${refLine}${notes} ${style} Background: completely plain uniform light grey, no scenery, no ground shadow, so the character can be cut out cleanly (or a transparent background if available). No text, no letters, no logo, no watermark, no frame.`;
  return {face:p1, body:p2, refs:RI};
}
function renderPrompts() {
  const box = $("#prompts"); if (!box) return;
  box.replaceChildren(); const P = buildPrompts();
  if (!P) { box.append(el("p", {class:"empty", text:"Choisis d'abord une espèce et une classe."})); return; }
  [["1. Son portrait en pied (à faire en premier)", P.body], ["2. Son visage (joindre l'image en pied obtenue)", P.face]].forEach(([t, v]) => {
    const ta = el("textarea", {readonly:"", "aria-label":t}); ta.value = v;
    const b = el("button", {class:"btn ghost", type:"button", text:"Copier", onclick:async () => { try { await navigator.clipboard.writeText(v); toast("Copié !"); } catch (e) { ta.select(); toast("Sélectionné : copie à la main"); } }});
    box.append(el("div", {class:"prompt-box"}, el("h4", {text:t}), ta, b));
  });
  box.append(el("p", {class:"row", style:"margin-top:12px"}, el("button", {class:"btn", type:"button", text:"Télécharger mes prompts visuels (texte)", onclick:() => {
    const nm = heroName().replace(/[^\p{L}\p{N} _.-]/gu, "").replace(/\s+/g, " ").trim() || "personnage";
    const refs = P.refs.length ? `Images de référence à joindre, dans cet ordre :\n${P.refs.map((r, i) => `  ${i + 1}. ${r.fr} : ${r.url}`).join("\n")}\n\n` : "";
    const body = `${heroName()}\n\n1. Son portrait en pied (à faire en premier)\n${refs}${P.body}\n\n2. Son visage (dans la même conversation, en joignant l'image en pied obtenue)\n${P.face}\n`;
    const url = URL.createObjectURL(new Blob([body], {type:"text/plain;charset=utf-8"}));
    const a = el("a", {href:url, download:`Prompts visuels - ${nm}.txt`}); document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }})));
}
/* ---------- Images du personnage (déposées par le joueur, gardées sur l'appareil) ---------- */
const IMGK = {face:"forge-img-face", body:"forge-img-body"};
const imgGet = k => (window.__MJ_IMG && window.__MJ_IMG[k]) || "";
function cutBackground(ctx, w, h) {
  const d = ctx.getImageData(0, 0, w, h), p = d.data, at = (x, y) => (y * w + x) * 4;
  const cs = [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]].map(([x, y]) => p.slice(at(x, y), at(x, y) + 3));
  const bg = [0, 1, 2].map(i => cs.reduce((t, c) => t + c[i], 0) / 4);
  const dist = i => Math.hypot(p[i] - bg[0], p[i + 1] - bg[1], p[i + 2] - bg[2]);
  const seen = new Uint8Array(w * h), st = [];
  for (let x = 0; x < w; x++) { st.push(x, 0, x, h - 1); } for (let y = 0; y < h; y++) { st.push(0, y, w - 1, y); }
  while (st.length) { const y = st.pop(), x = st.pop(), k = y * w + x; if (x < 0 || y < 0 || x >= w || y >= h || seen[k]) continue; seen[k] = 1; const i = k * 4, dd = dist(i); if (dd > 40) continue; p[i + 3] = dd < 22 ? 0 : Math.round(255 * (dd - 22) / 18); st.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1); }
  ctx.putImageData(d, 0, 0);
}
function loadImgFile(file, k) {
  const fr = new FileReader();
  fr.onload = () => { const im = new Image(); im.onload = () => {
    const max = k === "face" ? 700 : 1100, sc = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)), w = Math.round(im.naturalWidth * sc), h = Math.round(im.naturalHeight * sc);
    const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"); x.drawImage(im, 0, 0, w, h);
    let url; if (k === "body") { cutBackground(x, w, h); url = c.toDataURL("image/png"); } else url = c.toDataURL("image/jpeg", .86);
    try { localStorage.setItem(IMGK[k], url); toast("Image enregistrée"); } catch (e) { toast("Image trop lourde pour cet appareil"); }
    renderImgs();
  }; im.src = fr.result; };
  fr.readAsDataURL(file);
}
function renderImgs() {
  [["face", "#prevFace"], ["body", "#prevBody"]].forEach(([k, sel]) => { const n = $(sel); if (!n) return; const u = imgGet(k); n.hidden = !u; if (u) n.src = u; else n.removeAttribute("src"); });
}
renderImgs();
/* ---------- Lignage d'espèce et outil au choix ---------- */
const LINEAGE = {
  elf:{t:"Lignage", o:["Drow","Haut-elfe","Elfe des bois"]},
  gno:{t:"Lignage", o:["Gnome des forêts","Gnome des roches"]},
  tie:{t:"Héritage fiélon", o:["Abyssal (poison)","Chthonien (nécrotique)","Infernal (feu)"]},
  dra:{t:"Ascendance draconique", o:["Dragon blanc (froid)","Dragon bleu (foudre)","Dragon noir (acide)","Dragon rouge (feu)","Dragon vert (poison)","Dragon d'airain (feu)","Dragon d'argent (froid)","Dragon de bronze (foudre)","Dragon de cuivre (acide)","Dragon d'or (feu)"]},
  gol:{t:"Ascendance gigante", o:["Géant des collines","Géant du feu","Géant du givre","Géant des nuages","Géant des pierres","Géant des tempêtes"]}
};
const toolChoice = () => { const bg = state.bg; return bg && /au choix/.test(BACKGROUNDS[bg].o) ? BACKGROUNDS[bg].o : ""; };
function renderLinTool() {
  const box = $("#linTool"); if (!box) return; box.replaceChildren();
  const sp = curSp(), L = LINEAGE[sp];
  if (L) {
    if (state.sh.lin && !L.o.includes(state.sh.lin)) state.sh.lin = "";
    const sel = el("select", {id:"pickLin"}, el("option", {value:"", text:"— choisir —"}), ...L.o.map(o => el("option", {value:o, text:o})));
    sel.value = state.sh.lin || "";
    sel.addEventListener("change", () => { state.sh.lin = sel.value; save(); renderSheet(); refreshSummary(); renderCheck(); });
    box.append(el("div", {class:"bonusrow"}, el("label", {for:"pickLin", text:L.t + " :"}), sel));
  } else state.sh.lin = "";
  const tc = toolChoice();
  if (tc) {
    let inp;
    if (/instrument/i.test(tc)) { inp = el("select", {id:"pickTool"}, el("option", {value:"", text:"— choisir —"}), ...GEAR.filter(g => g[2] === "ins").map(g => el("option", {value:g[1], text:g[1]}))); }
    else inp = el("input", {type:"text", id:"pickTool", placeholder:/jeu/i.test(tc) ? "Ex. : dés, cartes…" : "Ex. : outils de forgeron, de potier…", autocomplete:"off"});
    inp.value = state.sh.tool || "";
    inp.addEventListener(inp.tagName === "SELECT" ? "change" : "input", () => { state.sh.tool = inp.value; save(); renderSheet(); refreshSummary(); renderCheck(); });
    box.append(el("div", {class:"bonusrow"}, el("label", {for:"pickTool", text:tc.replace(/ au choix/, "") + " :"}), inp));
  } else state.sh.tool = "";
}

/* ---------- Contrôle avant le cahier ---------- */
function missingList() {
  const M = [], c = curCls(), sp = curSp(), K = KIT[c];
  if (!txt("nom")) M.push(["Le nom de ton personnage", "questionnaire"]);
  if (!sp) M.push(["L'espèce", "caracteristiques"]);
  if (!state.a.genre) M.push(["Le genre", "caracteristiques"]);
  if (!c) M.push(["La classe", "caracteristiques"]);
  if (!state.bg) M.push(["L'historique", "caracteristiques"]);
  if (LINEAGE[sp] && !state.sh.lin) M.push([LINEAGE[sp].t, "caracteristiques"]);
  if (toolChoice() && !(state.sh.tool || "").trim()) M.push(["L'outil ou l'instrument de l'historique", "caracteristiques"]);
  const left = 27 - spent(); if (left > 0) M.push([`${left} point${left > 1 ? "s" : ""} de caractéristique à dépenser`, "caracteristiques"]);
  if (state.bg && state.mode !== "111" && !(state.slots[0] && state.slots[1])) M.push(["Le bonus de l'historique (+2 et +1)", "caracteristiques"]);
  if (K) {
    if (state.sh.skills.length < K.n) M.push([`${K.n - state.sh.skills.length} compétence${K.n - state.sh.skills.length > 1 ? "s" : ""} de classe`, "caracteristiques"]);
    if (SPSKILL[sp] && !state.sh.spSkill) M.push(["La compétence de l'espèce", "caracteristiques"]);
    if (K.exp && state.sh.exp.length < K.exp) M.push(["L'expertise", "caracteristiques"]);
    if (K.ma && !state.sh.mastery) M.push(["La botte d'arme", "caracteristiques"]);
    if (state.sh.eqMode === "start") {
      const g = ensureSt();
      if (!g.m) M.push(["Une arme de corps à corps", "caracteristiques"]);
      if (!g.r) M.push(["Une arme à distance", "caracteristiques"]);
      if (!g.a) M.push(["Une armure ou une tenue", "caracteristiques"]);
      if (!g.g && g.u !== "g-nage") M.push(["Des gants", "caracteristiques"]);
      if (!g.s) M.push(["Un sac", "caracteristiques"]);
      if (stPurse() < 0) M.push(["Ton équipement dépasse 150 po", "caracteristiques"]);
    } else if (state.sh.eqMode === "buy") {
      const cart = state.sh.cart || {}, ws = WEAPONS.filter(w => cart[w[0]] > 0);
      if (!ws.some(w => !w[7])) M.push(["Une arme de corps à corps", "caracteristiques"]);
      if (!ws.some(isRangedRow)) M.push(["Une arme à distance", "caracteristiques"]);
      if (cartSpent() > budget(c) + 1e-9) M.push(["Ton équipement dépasse ta bourse", "caracteristiques"]);
    } else {
      if (!kitMelee(c) && !state.sh.wMelee) M.push(["Une arme de corps à corps", "caracteristiques"]);
      if (!kitRange(c) && !state.sh.wRange) M.push(["Une arme à distance", "caracteristiques"]);
    }
    if (c === "occ" && !state.sh.inv) M.push(["La manifestation occulte", "caracteristiques"]); if (miCls()) { const m0 = miPick(); if (m0.c.length < 2 || m0.l.length < 1) M.push(["Les sorts du don " + BACKGROUNDS[state.bg].f, "caracteristiques"]); } const sm = spellMax(c);
    if (sm) { const pk = spellPick(c); if (pk.c.length < sm.c) M.push([`${sm.c - pk.c.length} sort${sm.c - pk.c.length > 1 ? "s" : ""} mineur${sm.c - pk.c.length > 1 ? "s" : ""}`, "caracteristiques"]); if (pk.l.length < sm.l) M.push([`${sm.l - pk.l.length} sort${sm.l - pk.l.length > 1 ? "s" : ""} de niveau 1`, "caracteristiques"]); }
  }
  return M;
}
function renderCheck() {
  const box = $("#pdfCheck"), btn = $("#btnPdf"); if (!box || !btn) return;
  const M = missingList(); box.replaceChildren();
  btn.disabled = M.length > 0;
  if (!M.length) { box.append(el("p", {class:"ok-line", text:"Tout est rempli : ton cahier est prêt."})); return; }
  box.append(el("p", {class:"warn", text:"Avant de télécharger ton cahier, il reste à remplir :"}));
  const ul = el("ul", {class:"check-list"}); M.forEach(([t, id]) => ul.append(el("li", {}, el("a", {href:"#" + id, text:t})))); box.append(ul);
}
/* ---------- Export ---------- */
function buildSummary() {
  const s = scores(), L = [];
  const nm = (state.a.nom || "").trim();
  L.push("D&D SAMARET — Dits et à-dires du joueur");
  L.push("Joueur / personnage : " + (nm || "(non renseigné)"));
  L.push("");
  if (answeredCount() >= 5) {
    L.push("TROIS SUGGESTIONS");
    suggestions().forEach((g, i) => L.push(`${state.choice === i ? "★ RETENUE — " : ""}${i + 1}. ${SPECIES[g.sp].n} · ${CLASSES[g.c].n} · ${BACKGROUNDS[g.bg].n}`));
    if (state.choice == null) L.push("(aucune piste retenue pour l'instant)");
    L.push("");
    L.push("PISTES PAR CATÉGORIE");
    L.push("Espèces : " + top(SPECIES, s).map(([k, p]) => `${SPECIES[k].n} (${p} %)`).join(", "));
    L.push("Classes : " + top(CLASSES, s).map(([k, p]) => `${CLASSES[k].n} (${p} %)`).join(", "));
    L.push("Historiques : " + top(BACKGROUNDS, s).map(([k, p]) => `${BACKGROUNDS[k].n} (${p} %)`).join(", "));
    L.push("");
  }
  const sec = portrait();
  if (sec.length) {
    L.push("PORTRAIT");
    sec.forEach(([t, lines]) => { L.push("— " + t); lines.forEach(l => L.push("  " + l)); });
    if (txt("secret")) { L.push("— Secret (pour le Maître du Jeu seulement)"); L.push("  " + txt("secret")); }
    L.push("");
  }
  L.push("RÉPONSES");
  Q.forEach((q, i) => {
    if (q.id === "nom") return;
    const v = state.a[q.id];
    const ans = q.type === "c" ? (v != null ? q.o[v][0] : "—")
      : q.type === "m" ? (Array.isArray(v) && v.length ? v.join(", ") : "—")
      : ((v || "").trim() || "—");
    L.push(`${i + 1}. ${q.q}\n   → ${ans}`);
  });
  L.push("");
  L.push("CARACTÉRISTIQUES (achat de points, " + spent() + "/27 dépensés)");
  if (state.bg) L.push("Historique : " + BACKGROUNDS[state.bg].n + (state.mode === "111" ? " (+1/+1/+1)" : ` (+2 ${state.slots[0] || "?"}, +1 ${state.slots[1] || "?"})`));
  state.stats.forEach((v, i) => { const f = v + bonusFor(i); L.push(`${ABIL[i]} : ${f} (${mod(f)})`); });
  const S = computeSheet();
  if (S.c && S.sp) {
    L.push("");
    L.push("FICHE");
    L.push(`${spNm(S.sp)}${S.lin ? " (" + S.lin + ")" : ""} · ${clNm(S.c)} 1 · ${state.bg ? bgNm(state.bg) : "historique ?"}`);
    L.push("Outil : " + S.tool);
    L.push(`CA ${S.ac} · PV ${S.hp} · Initiative ${sgn(S.init)} · Vitesse ${S.speed}`);
    L.push("Compétences maîtrisées : " + (S.skills.filter(x => x.p).map(x => `${x.n} ${sgn(x.m)}${x.e ? " (expertise)" : ""}`).join(", ") || "—"));
    L.push("Langues : " + S.langs);
    if (state.sh.mastery) L.push("Botte d'arme : " + state.sh.mastery);
    L.push("Équipement : " + S.eq);
    const PR = buildPrompts(); if (PR) { L.push(""); L.push("PROMPTS D'ILLUSTRATION (pour le Maître du Jeu)"); L.push("Visage : " + PR.face); L.push("Portrait en pied : " + PR.body); }
    if (S.linSp && S.linSp.length) L.push("Sorts de lignage : " + S.linSp.join(", ")); if (S.mi) L.push(S.feat + " : " + (S.mi.c.concat(S.mi.l).join(", ") || "à choisir")); if (S.invoc) L.push("Manifestation occulte : " + S.invoc[0]); if (S.spells) { if (S.spell.ca) L.push("Sorts mineurs : " + (S.spells.c.join(", ") || "à choisir")); L.push((S.spells.book ? "Grimoire : " : "Sorts de niveau 1 : ") + (S.spells.l.join(", ") || "à choisir")); }
  }
  return L.join("\n");
}
function refreshSummary() {
  if (typeof renderCheck === "function") renderCheck();
  if (typeof renderPrompts === "function") renderPrompts();
  const t = buildSummary();
  $("#summary").textContent = t;
  if ($("#btnWa")) $("#btnWa").href = "https://wa.me/?text=" + encodeURIComponent(t);
  if ($("#btnMail")) $("#btnMail").href = "mailto:?subject=" + encodeURIComponent("Mon personnage — D&D Samaret") + "&body=" + encodeURIComponent(t);
}
on("#btnCopy", "click", async () => {
  try { await navigator.clipboard.writeText(buildSummary()); toast("Copié !"); }
  catch (e) { const r = document.createRange(); r.selectNodeContents($("#summary")); const sl = getSelection(); sl.removeAllRanges(); sl.addRange(r); toast("Sélectionné : copie à la main"); }
});
on("#btnShare", "click", async () => {
  const t = buildSummary();
  if (navigator.share) { try { await navigator.share({title:"Mon personnage — D&D Samaret", text:t}); } catch (e) {} }
  else { $("#btnWa").click(); }
});
on("#btnDl", "click", () => {
  const nm = ((state.a.nom || "heros").trim().split(/\s+/)[0] || "heros").normalize("NFD").replace(/[^\w-]/g, "");
  const url = URL.createObjectURL(new Blob([buildSummary()], {type:"text/plain;charset=utf-8"}));
  const a = el("a", {href:url, download:`forge-${nm || "heros"}.txt`}); document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
on("#btnWipe", "click", () => {
  if (!confirmWipe()) return;
  try { localStorage.removeItem(KEY); } catch (e) {}
  state = {i:0, a:{}, stats:[8,8,8,8,8,8], bg:"", mode:"21", slots:["",""], choice:null, sh:{cls:"", sp:"", skills:[], spSkill:"", exp:[], lang:"", mastery:"", eqMode:"start", cart:{}, spells:{}, st:{m:"", r:"", a:"", g:"", s:"", u:"", pot:0}}, look:{}, play:{}};
  if ($("#inPasse")) $("#inPasse").value = "";
  renderChoices(); renderQuiz(); renderResults(); renderStats(); refreshSummary(); if (!openSection("questionnaire")) location.href = "volume-3.html#questionnaire";
});
let wipeArmed = false;
function confirmWipe() {
  if (wipeArmed) { wipeArmed = false; $("#btnWipe").textContent = "Tout effacer et recommencer"; return true; }
  wipeArmed = true; $("#btnWipe").textContent = "Sûr ? Touche encore pour effacer";
  setTimeout(() => { wipeArmed = false; $("#btnWipe").textContent = "Tout effacer et recommencer"; }, 4000);
  return false;
}

/* ---------- Fiche complète ---------- */
const SKILLS = [["Acrobaties","Dextérité"],["Arcanes","Intelligence"],["Athlétisme","Force"],["Discrétion","Dextérité"],["Dressage","Sagesse"],["Escamotage","Dextérité"],["Histoire","Intelligence"],["Intimidation","Charisme"],["Intuition","Sagesse"],["Investigation","Intelligence"],["Médecine","Sagesse"],["Nature","Intelligence"],["Perception","Sagesse"],["Persuasion","Charisme"],["Religion","Intelligence"],["Représentation","Charisme"],["Survie","Sagesse"],["Tromperie","Charisme"]];
const ALLSK = SKILLS.map(x => x[0]);
const LANGS = ["Draconique","Elfique","Géant","Gnome","Gobelin","Halfelin","Nain","Orc","Abyssal","Céleste","Infernal","Primordial","Profond","Sylvestre","Commun des profondeurs"];
/* Kits vérifiés sur AideDD (règles 2024, équipement option A). ac(dex, con, sag). Attaque : [nom, F | D | fin, dé, type]. */
const KIT = {
  bar:{n:2,l:["Dressage","Athlétisme","Intimidation","Nature","Perception","Survie"],eq:"Hache à deux mains, 4 hachettes, sac d'explorateur et 15 po",arm:"Armures légères et intermédiaires, boucliers",ac:(d,c)=>10+d+c,acN:"Défense sans armure : 10 + Dex + Con",at:[["Hache à deux mains","F","1d12","tranchants"],["Hachette (lancer)","F","1d6","tranchants"]],ma:true},
  brd:{n:3,l:ALLSK,eq:"Armure de cuir, 2 dagues, instrument de musique au choix, sac d'artiste et 19 po",arm:"Armures légères",ac:d=>11+d,acN:"Armure de cuir : 11 + Dex",at:[["Dague","fin","1d4","perforants"]],sp:["Charisme",2,4,2]},
  clr:{n:2,l:["Histoire","Intuition","Médecine","Persuasion","Religion"],eq:"Chemise de mailles, bouclier, masse d'armes, symbole sacré, sac d'ecclésiastique et 7 po",arm:"Armures légères et intermédiaires, boucliers",ac:d=>13+Math.min(d,2)+2,acN:"Chemise de mailles (13 + Dex, max +2) + bouclier (+2)",at:[["Masse d'armes","F","1d6","contondants"]],sp:["Sagesse",3,4,2]},
  dru:{n:2,l:["Dressage","Arcanes","Intuition","Médecine","Nature","Perception","Religion","Survie"],eq:"Armure de cuir, bouclier, serpe, focaliseur druidique (bâton), sac d'explorateur, matériel d'herboriste et 9 po",arm:"Armures légères, boucliers",ac:d=>11+d+2,acN:"Armure de cuir (11 + Dex) + bouclier (+2)",at:[["Serpe","F","1d4","tranchants"],["Bâton","F","1d6","contondants"]],sp:["Sagesse",2,4,2]},
  ens:{n:2,l:["Arcanes","Tromperie","Intuition","Intimidation","Persuasion","Religion"],eq:"Lance, 2 dagues, focaliseur arcanique (cristal), sac d'exploration souterraine et 28 po",arm:"Aucune",ac:d=>10+d,acN:"Sans armure : 10 + Dex",at:[["Lance","F","1d6","perforants"],["Dague","fin","1d4","perforants"]],sp:["Charisme",4,2,2]},
  gue:{n:2,l:["Acrobaties","Dressage","Athlétisme","Histoire","Intuition","Intimidation","Persuasion","Perception","Survie"],eq:"Cotte de mailles, épée à deux mains, fléau d'armes, 8 javelines, sac d'exploration souterraine et 4 po",arm:"Armures légères, intermédiaires et lourdes, boucliers",ac:()=>16,acN:"Cotte de mailles : 16 (Force 13 conseillée)",at:[["Épée à deux mains","F","2d6","tranchants"],["Fléau d'armes","F","1d8","contondants"],["Javeline (lancer)","F","1d6","perforants"]],ma:true},
  mag:{n:2,l:["Arcanes","Histoire","Intuition","Investigation","Médecine","Nature","Religion"],eq:"2 dagues, focaliseur arcanique (bâton), robe, grimoire, sac d'érudit et 5 po",arm:"Aucune",ac:d=>10+d,acN:"Sans armure : 10 + Dex",at:[["Dague","fin","1d4","perforants"]],sp:["Intelligence",3,4,2]},
  moi:{n:2,l:["Acrobaties","Athlétisme","Histoire","Intuition","Religion","Discrétion"],eq:"Lance, 5 dagues, outils d'artisan ou instrument de musique, sac d'explorateur et 11 po",arm:"Aucune",ac:(d,c,w)=>10+d+w,acN:"Défense sans armure : 10 + Dex + Sag",at:[["Mains nues (arts martiaux)","fin","1d6","contondants"],["Lance","fin","1d6","perforants"]]},
  occ:{n:2,l:["Arcanes","Tromperie","Histoire","Intimidation","Investigation","Nature","Religion"],eq:"Armure de cuir, serpe, 2 dagues, focaliseur arcanique (orbe), livre (savoir occulte), sac d'érudit et 15 po",arm:"Armures légères",ac:d=>11+d,acN:"Armure de cuir : 11 + Dex",at:[["Serpe","F","1d4","tranchants"],["Dague","fin","1d4","perforants"]],sp:["Charisme",2,2,1,"magie de pacte : l'emplacement revient au repos court"]},
  pal:{n:2,l:["Athlétisme","Intuition","Intimidation","Médecine","Persuasion","Religion"],eq:"Cotte de mailles, bouclier, épée longue, 6 javelines, symbole sacré, sac d'ecclésiastique et 9 po",arm:"Armures légères, intermédiaires et lourdes, boucliers",ac:()=>18,acN:"Cotte de mailles (16) + bouclier (+2)",at:[["Épée longue","F","1d8","tranchants"],["Javeline (lancer)","F","1d6","perforants"]],sp:["Charisme",0,2,2],ma:true},
  rod:{n:3,l:["Dressage","Athlétisme","Intuition","Investigation","Nature","Perception","Discrétion","Survie"],eq:"Armure de cuir clouté, cimeterre, épée courte, arc long, 20 flèches, carquois, focaliseur druidique (branche de gui), sac d'explorateur et 7 po",arm:"Armures légères et intermédiaires, boucliers",ac:d=>12+d,acN:"Cuir clouté : 12 + Dex",at:[["Arc long","D","1d8","perforants"],["Cimeterre","fin","1d6","tranchants"],["Épée courte","fin","1d6","perforants"]],sp:["Sagesse",0,2,2],ma:true},
  rou:{n:4,l:["Acrobaties","Athlétisme","Tromperie","Intuition","Intimidation","Investigation","Perception","Persuasion","Escamotage","Discrétion"],eq:"Armure de cuir, 2 dagues, épée courte, arc court, 20 flèches, carquois, outils de voleur, sac de cambrioleur et 8 po",arm:"Armures légères",ac:d=>11+d,acN:"Armure de cuir : 11 + Dex",at:[["Épée courte","fin","1d6","perforants"],["Arc court","D","1d6","perforants"],["Dague","fin","1d4","perforants"]],ma:true,exp:2}
};
/* Langues : règle maison de la table, commun + langue de l'espèce, sans choix. */
const SP_LANG = {aas:"Céleste", dra:"Draconique", elf:"Elfique", gno:"Gnome", gol:"Géant", hal:"Halfelin", nai:"Nain", orc:"Orc", tie:"Infernal"};
const langsOf = (c, sp) => ["Commun", SP_LANG[sp]].filter(Boolean).join(", ") + (c === "dru" ? ", Druidique" : "") + (c === "rou" ? ", Argot des voleurs" : "");
const SPEED = {gol:"10,50 m"}, SIZE = {hal:"Petite",gno:"Petite",hum:"Moyenne ou Petite",tie:"Moyenne ou Petite",aas:"Moyenne ou Petite"};
const SPSKILL = {elf:["Intuition","Perception","Survie"], hum:ALLSK};

/* ---------- Équipement libre (règles 2024, AideDD) ---------- */
/* Or de départ, option B de la classe (Guerrier : option C) ; historique : option B, 50 po. */
const GOLD = {bar:75,brd:90,clr:110,dru:50,ens:50,gue:155,mag:55,moi:50,occ:100,pal:150,rod:150,rou:100}, BG_GOLD = 50;
/* Maîtrises : armures L légères, M intermédiaires, H lourdes, S boucliers ; armes S courantes, M guerre, ML guerre légères, MFL guerre finesse ou légères. */
const ARMPROF = {bar:"LMS",brd:"L",clr:"LMS",dru:"LS",ens:"",gue:"LMHS",mag:"",moi:"",occ:"L",pal:"LMHS",rod:"LMS",rou:"L"};
const WPROF = {bar:"M",brd:"S",clr:"S",dru:"S",ens:"S",gue:"M",mag:"S",moi:"ML",occ:"S",pal:"M",rod:"M",rou:"MFL"};
/* Armures : [id, nom, type, CA de base, Force requise, désavantage Discrétion, prix] */
const ARMORS = [
  ["matel","Armure matelassée","L",11,0,1,5],["cuir","Armure de cuir","L",11,0,0,10],["clou","Armure de cuir clouté","L",12,0,0,45],
  ["peau","Armure de peau","M",12,0,0,10],["chem","Chemise de mailles","M",13,0,0,50],["ecai","Armure d'écailles","M",14,0,1,50],["cuir2","Cuirasse","M",14,0,0,400],["demi","Demi-plate","M",15,0,1,750],
  ["brog","Broigne","H",14,0,1,30],["cotte","Cotte de mailles","H",16,13,1,75],["clib","Clibanion","H",17,15,1,200],["harn","Harnois","H",18,15,1,1500]];
/* Armes : [id, nom, dés, type, propriétés, botte, cat S|M, distance, finesse, légère, prix] */
const WEAPONS = [
  ["baton","Bâton de combat","1d6","contondants","Polyvalente (1d8)","Renversement","S",0,0,0,.2],
  ["dague","Dague","1d4","perforants","Finesse, Légère, Lancer","Coup double","S",0,1,1,2],
  ["gourd","Gourdin","1d4","contondants","Légère","Ralentissement","S",0,0,1,.1],
  ["hachet","Hachette","1d6","tranchants","Légère, Lancer","Ouverture","S",0,0,1,5],
  ["javel","Javeline","1d6","perforants","Lancer","Ralentissement","S",0,0,0,.5],
  ["lance","Lance","1d6","perforants","Lancer, Polyvalente (1d8)","Sape","S",0,0,0,1],
  ["marlg","Marteau léger","1d4","contondants","Légère, Lancer","Coup double","S",0,0,1,2],
  ["masse","Masse d'armes","1d6","contondants","—","Sape","S",0,0,0,5],
  ["massue","Massue","1d8","contondants","Deux mains","Poussée","S",0,0,0,.2],
  ["serpe","Serpe","1d4","tranchants","Légère","Coup double","S",0,0,1,1],
  ["arbl","Arbalète légère","1d8","perforants","Chargement, Deux mains, Munitions (carreaux)","Ralentissement","S",1,0,0,25],
  ["arcc","Arc court","1d6","perforants","Deux mains, Munitions (flèches)","Ouverture","S",1,0,0,25],
  ["flech","Fléchette","1d4","perforants","Finesse, Lancer","Ouverture","S",1,1,0,.05],
  ["frond","Fronde","1d4","contondants","Munitions (billes)","Ralentissement","S",1,0,0,.1],
  ["cimet","Cimeterre","1d6","tranchants","Finesse, Légère","Coup double","M",0,1,1,25],
  ["coutil","Coutille","1d10","tranchants","Allonge, Deux mains, Lourde","Écorchure","M",0,0,0,20],
  ["e2m","Épée à deux mains","2d6","tranchants","Deux mains, Lourde","Écorchure","M",0,0,0,50],
  ["ecour","Épée courte","1d6","perforants","Finesse, Légère","Ouverture","M",0,1,1,10],
  ["elong","Épée longue","1d8","tranchants","Polyvalente (1d10)","Sape","M",0,0,0,15],
  ["fleau","Fléau d'armes","1d8","contondants","—","Sape","M",0,0,0,10],
  ["fouet","Fouet","1d4","tranchants","Allonge, Finesse","Ralentissement","M",0,1,0,2],
  ["h2m","Hache à deux mains","1d12","tranchants","Deux mains, Lourde","Enchaînement","M",0,0,0,30],
  ["hache","Hache d'armes","1d8","tranchants","Polyvalente (1d10)","Renversement","M",0,0,0,10],
  ["halle","Hallebarde","1d10","tranchants","Allonge, Deux mains, Lourde","Enchaînement","M",0,0,0,20],
  ["larcon","Lance d'arçon","1d10","perforants","Allonge, Deux mains, Lourde","Renversement","M",0,0,0,10],
  ["maill","Maillet d'armes","2d6","contondants","Deux mains, Lourde","Renversement","M",0,0,0,10],
  ["marg","Marteau de guerre","1d8","contondants","Polyvalente (1d10)","Poussée","M",0,0,0,15],
  ["morg","Morgenstern","1d8","perforants","—","Sape","M",0,0,0,15],
  ["picg","Pic de guerre","1d8","perforants","Polyvalente (1d10)","Sape","M",0,0,0,5],
  ["pique","Pique","1d10","perforants","Allonge, Deux mains, Lourde","Poussée","M",0,0,0,5],
  ["rapi","Rapière","1d8","perforants","Finesse","Ouverture","M",0,1,0,25],
  ["trid","Trident","1d8","perforants","Lancer, Polyvalente (1d10)","Renversement","M",0,0,0,5],
  ["arbp","Arbalète de poing","1d6","perforants","Chargement, Légère, Munitions (carreaux)","Ouverture","M",1,0,1,75],
  ["arblo","Arbalète lourde","1d10","perforants","Chargement, Deux mains, Lourde, Munitions (carreaux)","Poussée","M",1,0,0,50],
  ["arcl","Arc long","1d8","perforants","Deux mains, Lourde, Munitions (flèches)","Ralentissement","M",1,0,0,50],
  ["sarb","Sarbacane","1","perforant","Chargement, Munitions (dards)","Ouverture","M",1,0,0,10]];
/* Matériel : [id, nom, catégorie, prix, note] */
const GEAR = [
  ["bouc","Bouclier","arm",10,"+2 à la CA"],
  ["fleches","Flèches (20)","mun",1,""],["carreaux","Carreaux (20)","mun",1,""],["billes","Billes de fronde (20)","mun",.04,""],["dards","Dards de sarbacane (50)","mun",1,""],
  ["carquois","Carquois","mun",1,"contient 20 flèches"],["etui","Étui à carreaux","mun",1,"contient 20 carreaux"],
  ["f-bag","Focaliseur arcanique : baguette","foc",10,"magicien, ensorceleur, occultiste"],["f-bat","Focaliseur arcanique : bâton","foc",5,"sert aussi de bâton de combat"],["f-cri","Focaliseur arcanique : cristal","foc",10,""],["f-orb","Focaliseur arcanique : orbe","foc",20,""],["f-sce","Focaliseur arcanique : sceptre","foc",10,""],
  ["d-if","Focaliseur druidique : baguette d'if","foc",10,"druide, rôdeur"],["d-bat","Focaliseur druidique : bâton en bois","foc",5,""],["d-houx","Focaliseur druidique : branche de houx","foc",1,""],
  ["s-amu","Symbole sacré : amulette","foc",5,"clerc, paladin"],["s-emb","Symbole sacré : emblème","foc",5,""],["s-rel","Symbole sacré : reliquaire","foc",5,""],
  ["i-chal","Chalemie","ins",2,"un instrument sert de focaliseur au barde"],["i-cor","Cor","ins",3,""],["i-cornm","Cornemuse","ins",30,""],["i-flute","Flûte","ins",2,""],["i-pan","Flûte de pan","ins",12,""],["i-luth","Luth","ins",35,""],["i-lyre","Lyre","ins",30,""],["i-tamb","Tambour","ins",6,""],["i-tymp","Tympanon","ins",25,""],["i-viole","Viole","ins",30,""],
  ["o-vol","Outils de voleur","out",25,"serrures et pièges"],["o-herb","Matériel d'herboriste","out",5,""],["o-deg","Accessoires de déguisement","out",25,""],["o-contr","Matériel de contrefaçon","out",15,""],["o-nav","Instruments de navigateur","out",25,""],["o-emp","Matériel d'empoisonneur","out",50,""],
  ["p-exp","Sac d'explorateur","sac",10,"de quoi voyager"],["p-sout","Sac d'exploration souterraine","sac",12,"de quoi descendre sous terre"],["p-cam","Sac de cambrioleur","sac",16,""],["p-ecc","Sac d'ecclésiastique","sac",33,""],["p-dip","Sac de diplomate","sac",39,""],["p-art","Sac d'artiste","sac",40,""],["p-eru","Sac d'érudit","sac",40,""],
  ["potion","Potion de guérison","mat",50,"rend 2d4 + 2 PV"],["trousse","Trousse de soins","mat",5,"stabilise sans jet"],["rations","Rations (1 jour)","mat",.5,""],["outre","Outre pleine","mat",.2,""],["torche","Torche","mat",.01,""],
  ["corde","Corde","mat",1,""],["grappin","Grappin","mat",2,""],["pied","Pied-de-biche","mat",2,""],["escal","Matériel d'escalade","mat",25,""],["lant","Lanterne à capote","mat",5,""],["huile","Huile (flasque)","mat",.1,""],
  ["couch","Sac de couchage","mat",1,""],["couv","Couverture","mat",.5,""],["tente","Tente","mat",2,""],["chaine","Chaîne","mat",5,""],["menot","Menottes","mat",2,""],["miroir","Miroir","mat",5,""],
  ["livre","Livre","mat",25,""],["parch","Parchemin","mat",.1,""],["encre","Encre","mat",10,""],["plume","Porte-plume","mat",.02,""],["robe","Robe","mat",1,""],["tenue","Tenue de voyage","mat",2,""],["habits","Beaux habits","mat",15,""],["vue","Longue-vue","mat",1000,""]];
const SHOP_CATS = [["arm","Armures et bouclier"],["ws","Armes courantes"],["wm","Armes de guerre"],["mun","Munitions"],["foc","Focaliseurs"],["ins","Instruments de musique"],["out","Outils"],["sac","Sacs tout prêts"],["mat","Matériel d'aventurier"]];
const ITEM = {};
ARMORS.forEach(([id, n, t, b, f, d, p]) => ITEM[id] = {id, n, cat:"arm", p, kind:"armor", t, b, f, d, info:`CA ${b}${t === "L" ? " + Dex" : t === "M" ? " + Dex (max 2)" : ""}${f ? ", Force " + f : ""}${d ? ", désavantage en Discrétion" : ""}`});
WEAPONS.forEach(([id, n, dice, ty, pr, ma, c, rg, fin, li, p]) => ITEM[id] = {id, n, cat:c === "S" ? "ws" : "wm", p, kind:"weapon", dice, ty, c, rg, fin, li, info:`${dice} ${ty} · ${pr} · botte : ${ma}`});
GEAR.forEach(([id, n, cat, p, note]) => ITEM[id] = {id, n, cat, p, kind:id === "bouc" ? "shield" : "gear", info:note});
const fmtPo = p => (Math.round(p * 100) / 100).toString().replace(".", ",") + " po";
function armOk(c, it) { const a = ARMPROF[c] || ""; return it.kind === "armor" ? a.includes(it.t) : it.kind === "shield" ? a.includes("S") : true; }
function wpnProf(c, it) {
  const w = WPROF[c] || "S";
  if (it.c === "S") return true;
  return w === "M" || (w === "ML" && it.li) || (w === "MFL" && (it.li || it.fin));
}

/* ---------- Équipement de départ (décision du Maître du Jeu) : 150 po, listes fermées, menus déroulants ---------- */
/* Données : equipement-depart.md. Prix minimum 1 po (règle maison). Rien au-dessus de 25 po, sauf chemise de mailles et potion de guérison. */
const START_PO = 150, POT_PO = 50;
const ST_M = [["dague",2],["baton",1],["masse",5],["lance",1],["ecour",10],["rapi",25],["cimet",25],["elong",15],["hache",10],["maill",10]];
const ST_R = [["arcc",25],["arbl",25]];
const ST_A = [
  {id:"vetements", n:"Vêtements de voyage", t:"N", p:2, d:"Pas d'armure : CA 10 + Dex. Laine solide et cape à capuche."},
  {id:"cuir", n:"Armure de cuir", t:"L", p:10, d:"Armure légère : CA 11 + Dex. Ne gêne ni la discrétion ni les sorts."},
  {id:"chem", n:"Chemise de mailles", t:"M", p:50, d:"Armure intermédiaire : CA 13 + Dex (au plus +2). Plus sûre, mais il faut savoir la porter."},
  {id:"robe-cape", n:"Robe et Cape de protection", t:"N", p:1, u:true, d:"Peu commun. Pas d'armure : CA 10 + Dex, +1 grâce à la cape, et +1 à tous tes jets de sauvegarde (lien). Tu paies la robe (1 po) ; la cape est offerte, et compte comme ton objet peu commun."}];
const ST_G = [
  {id:"g-cuir", n:"Gants de cuir", p:1, d:"Simples gants de cuir brun. Sans effet de jeu."},
  {id:"g-fourr", n:"Mitaines fourrées", p:1, d:"Mitaines doublées de fourrure, pour l'hiver. Sans effet de jeu."},
  {id:"g-maille", n:"Gantelets de mailles", p:5, d:"Gantelets de mailles. Sans effet de jeu."},
  {id:"g-cav", n:"Gants de cavalier", p:2, d:"Longs gants de cuir pour tenir les rênes. Sans effet de jeu."}];
const ST_B = [
  {id:"", n:"Bottes de voyage", p:0, d:"Bottes de cuir solides, pour la route. Offertes à tous. Sans effet de jeu."},
  {id:"b-fourr", n:"Bottes fourrées", p:1, d:"Bottes doublées de fourrure, pour la neige du col. Sans effet de jeu."},
  {id:"b-cav", n:"Bottes de cavalier", p:2, d:"Hautes bottes de cuir, pour la selle et les étriers. Sans effet de jeu."},
  {id:"b-ferr", n:"Bottes ferrées", p:2, d:"Semelles cloutées, bout renforcé : elles tiennent sur la glace et le rocher. Sans effet de jeu."}];
const ST_S = [
  {id:"besace", n:"Besace", p:1, d:"Sacoche de cuir portée en bandoulière. Contenu : à définir par le Maître du Jeu."},
  {id:"sac-dos", n:"Sac à dos", p:2, d:"Sac de toile avec sangles et couverture roulée. Contenu : à définir par le Maître du Jeu."}];
const ST_U = [
  {id:"b-elf", n:"Bottes elfiques", r:"bottes", d:"Tes pas ne font aucun bruit, sur toute surface ; avantage aux jets de Dextérité (Discrétion)."},
  {id:"b-gel", n:"Bottes des terres gelées", r:"bottes", lien:true, d:"Résistance au froid ; tu supportes −18 °C ; la glace et la neige ne sont pas un terrain difficile pour toi (lien)."},
  {id:"b-sept", n:"Bottes de sept lieues", r:"bottes", lien:true, d:"Vitesse portée à 9 m, jamais réduite par la charge ou l'armure lourde ; saut de 9 m pour 3 m de déplacement, une fois par tour (lien)."},
  {id:"g-nage", n:"Gants de nage et d'escalade", r:"gants", lien:true, d:"Vitesses d'escalade et de nage égales à ta vitesse ; +5 aux jets de Force (Athlétisme) pour grimper ou nager (lien)."}];
const PROP_TXT = {"Finesse":"se manie avec la Dextérité si elle est meilleure", "Légère":"permet une attaque en plus avec une 2e arme légère", "Lancer":"peut aussi se lancer", "Polyvalente":"plus de dégâts tenue à deux mains", "Deux mains":"se tient à deux mains", "Lourde":"désavantage si ta Force (ou ta Dextérité pour une arme à distance) est sous 13", "Chargement":"un seul tir par action", "Munitions":"tire des munitions (20 fournies)", "Allonge":"frappe à 3 m"};
const propText = pr => pr.split(", ").map(p => { const k = Object.keys(PROP_TXT).find(x => p.startsWith(x)); return k ? PROP_TXT[k] : ""; }).filter(Boolean).join(" ; ");
const ensureSt = () => { const d = {m:"", r:"", a:"", g:"", s:"", u:"", b:"", pot:0}; if (!state.sh.st || typeof state.sh.st !== "object") state.sh.st = {}; for (const k in d) if (!(k in state.sh.st)) state.sh.st[k] = d[k]; return state.sh.st; };
const stW = id => WEAPONS.find(w => w[0] === id);
function stCost() {
  const g = ensureSt(); let t = 0;
  const m = ST_M.find(x => x[0] === g.m), r = ST_R.find(x => x[0] === g.r), a = ST_A.find(x => x.id === g.a), gl = ST_G.find(x => x.id === g.g), sc = ST_S.find(x => x.id === g.s);
  if (m) t += m[1]; if (r) t += r[1] + 1; if (a) t += a.p; if (gl && g.u !== "g-nage") t += gl.p; if (sc) t += sc.p; const bo = ST_B.find(x => x.id === g.b); if (bo && !ST_U.some(x => x.id === g.u && x.r === "bottes")) t += bo.p; t += (g.pot || 0) * POT_PO;
  return t;
}
const stPurse = () => START_PO - stCost();
const stUnc = () => { const g = ensureSt(); return g.a === "robe-cape" ? "robe-cape" : g.u; };
function stText(c) {
  const g = ensureSt(), L = [];
  const m = g.m && ITEM[g.m], r = g.r && ITEM[g.r], a = ST_A.find(x => x.id === g.a), gl = ST_G.find(x => x.id === g.g), sc = ST_S.find(x => x.id === g.s), u = ST_U.find(x => x.id === g.u);
  if (m) L.push(m.n); if (r) L.push(r.n + ", " + (ammoOf(r) || "20 munitions")); if (a) L.push(a.n);
  L.push(u && u.r === "bottes" ? u.n : (ST_B.find(x => x.id === g.b) || ST_B[0]).n);
  if (u && u.r === "gants") L.push(u.n); else if (gl) L.push(gl.n);
  if (sc) L.push(sc.n + " (contenu à définir)"); if (g.pot) L.push(g.pot + " potion" + (g.pot > 1 ? "s" : "") + " de guérison");
  if (c === "mag") L.push("grimoire (de classe)");
  return L.join(", ") + " ; bourse : " + Math.max(0, stPurse()) + " po";
}

/* ---------- Sorts (listes du SRD 5.2, noms d'AideDD) ---------- */
const SPELLS = {
  brd:{c:["Lumières dansantes","Lumière","Main de mage","Réparation","Message","Illusion mineure","Prestidigitation","Poussière d'étoile","Coup au but","Moquerie cruelle"],
       l:["Amitié avec les animaux","Imprécation","Charme-personne","Couleurs dansantes","Injonction","Compréhension des langues","Soins","Détection de la magie","Déguisement","Murmures dissonants","Lueurs féeriques","Feuille morte","Mot de guérison","Héroïsme","Fou rire de Tasha","Identification","Texte illusoire","Grande foulée","Image silencieuse","Sommeil","Communication avec les animaux","Vague tonnante","Serviteur invisible"]},
  clr:{c:["Assistance","Lumière","Réparation","Résistance","Flamme sacrée","Stabilisation","Thaumaturgie"],
       l:["Imprécation","Bénédiction","Injonction","Création ou destruction d'eau","Soins","Détection du mal et du bien","Détection de la magie","Détection du poison et des maladies","Rayon traçant","Mot de guérison","Blessure","Protection contre le mal et le bien","Purification de la nourriture et de l'eau","Sanctuaire","Bouclier de la foi"]},
  dru:{c:["Druidisme","Élémentalisme","Assistance","Réparation","Message","Bouffée de poison","Flammes","Résistance","Crosse des druides","Stabilisation","Poussière d'étoile","Fouet épineux","Coup de tonnerre"],
       l:["Amitié avec les animaux","Charme-personne","Création ou destruction d'eau","Soins","Détection de la magie","Détection du poison et des maladies","Enchevêtrement","Lueurs féeriques","Nappe de brouillard","Baies nourricières","Mot de guérison","Couteau de glace","Saut","Grande foulée","Protection contre le mal et le bien","Purification de la nourriture et de l'eau","Vague tonnante"],
       note:"Communication avec les animaux est toujours préparé (Druidique) et ne compte pas."},
  ens:{c:["Aspersion d'acide","Contact glacial","Lumières dansantes","Élémentalisme","Trait de feu","Lumière","Main de mage","Réparation","Message","Illusion mineure","Bouffée de poison","Prestidigitation","Rayon de givre","Poigne électrique","Éruption ensorcelée","Coup au but"],
       l:["Mains brûlantes","Charme-personne","Orbe chromatique","Couleurs dansantes","Compréhension des langues","Détection de la magie","Déguisement","Repli expéditif","Simulacre de vie","Feuille morte","Nappe de brouillard","Graisse","Couteau de glace","Saut","Armure de mage","Projectile magique","Rayon empoisonné","Bouclier","Image silencieuse","Sommeil","Vague tonnante"]},
  mag:{c:["Aspersion d'acide","Contact glacial","Lumières dansantes","Élémentalisme","Trait de feu","Lumière","Main de mage","Réparation","Message","Illusion mineure","Bouffée de poison","Prestidigitation","Rayon de givre","Poigne électrique","Coup au but"],
       l:["Alarme","Mains brûlantes","Charme-personne","Orbe chromatique","Couleurs dansantes","Compréhension des langues","Détection de la magie","Déguisement","Repli expéditif","Simulacre de vie","Feuille morte","Appel de familier","Disque flottant de Tenser","Nappe de brouillard","Graisse","Fou rire de Tasha","Couteau de glace","Identification","Texte illusoire","Saut","Grande foulée","Armure de mage","Projectile magique","Protection contre le mal et le bien","Rayon empoisonné","Bouclier","Image silencieuse","Sommeil","Vague tonnante","Serviteur invisible"],
       book:6, note:"Six sorts dans le grimoire ; chaque jour, il en prépare quatre."},
  occ:{c:["Contact glacial","Décharge occulte","Main de mage","Illusion mineure","Bouffée de poison","Prestidigitation","Coup au but"],
       l:["Imprécation","Charme-personne","Compréhension des langues","Détection de la magie","Repli expéditif","Représailles infernales","Maléfice","Fou rire de Tasha","Texte illusoire","Protection contre le mal et le bien","Communication avec les animaux","Serviteur invisible"]},
  pal:{c:[], l:["Bénédiction","Injonction","Soins","Détection du mal et du bien","Détection de la magie","Détection du poison et des maladies","Faveur divine","Châtiment divin","Héroïsme","Protection contre le mal et le bien","Purification de la nourriture et de l'eau","Châtiment de fournaise","Bouclier de la foi"]},
  rod:{c:[], l:["Alarme","Amitié avec les animaux","Soins","Détection de la magie","Détection du poison et des maladies","Frappe piégeuse","Enchevêtrement","Nappe de brouillard","Baies nourricières","Marque du chasseur","Saut","Grande foulée","Communication avec les animaux"]}
};
/* Sélection de départ (décision du Maître du Jeu) : assez de choix, pas toute la liste. Tous ces noms viennent des listes ci-dessus. */
const SPELL_SEL = {
  brd:{c:["Moquerie cruelle","Lumière","Main de mage","Illusion mineure","Prestidigitation","Message"], l:["Mot de guérison","Soins","Charme-personne","Sommeil","Murmures dissonants","Fou rire de Tasha","Héroïsme","Lueurs féeriques","Détection de la magie"]},
  clr:{c:["Flamme sacrée","Assistance","Lumière","Thaumaturgie","Stabilisation","Résistance"], l:["Soins","Mot de guérison","Bénédiction","Bouclier de la foi","Rayon traçant","Injonction","Sanctuaire","Détection de la magie"]},
  dru:{c:["Druidisme","Crosse des druides","Fouet épineux","Flammes","Assistance","Coup de tonnerre"], l:["Soins","Mot de guérison","Enchevêtrement","Lueurs féeriques","Vague tonnante","Baies nourricières","Nappe de brouillard","Amitié avec les animaux","Détection de la magie"]},
  ens:{c:["Trait de feu","Rayon de givre","Poigne électrique","Lumière","Main de mage","Prestidigitation","Illusion mineure","Contact glacial"], l:["Projectile magique","Bouclier","Mains brûlantes","Sommeil","Charme-personne","Armure de mage"]},
  mag:{c:["Trait de feu","Rayon de givre","Main de mage","Lumière","Prestidigitation","Illusion mineure"], l:["Projectile magique","Bouclier","Armure de mage","Sommeil","Mains brûlantes","Détection de la magie","Appel de familier","Graisse","Charme-personne","Repli expéditif"]},
  occ:{c:["Décharge occulte","Main de mage","Illusion mineure","Prestidigitation","Contact glacial"], l:["Maléfice","Représailles infernales","Charme-personne","Repli expéditif","Protection contre le mal et le bien","Fou rire de Tasha"]},
  pal:{c:[], l:["Bénédiction","Soins","Châtiment divin","Bouclier de la foi","Faveur divine","Héroïsme"]},
  rod:{c:[], l:["Marque du chasseur","Soins","Enchevêtrement","Frappe piégeuse","Baies nourricières","Amitié avec les animaux"]}};
Object.entries(SPELL_SEL).forEach(([k, v]) => { ["c", "l"].forEach(t => { const bad = v[t].filter(n => !SPELLS[k][t].includes(n)); if (bad.length) console.warn("Sort hors liste", k, bad); SPELLS[k][t] = v[t]; }); });
const spellPick = c => { const S = state.sh.spells = state.sh.spells || {}, o = S[c] = S[c] || {}; o.c = o.c || []; o.l = o.l || []; return o; };
const MI_CLS = {aco:"clr", gui:"dru", sag:"mag"};
const LIN_SP = {elf:[["Lumières dansantes"],["Prestidigitation"],["Druidisme"]], gno:[["Illusion mineure"],["Réparation","Prestidigitation"]], tie:[["Bouffée de poison"],["Contact glacial"],["Trait de feu"]]};
const INVOC = [["Armure d'ombres","lance armure de mage sur toi sans dépenser d'emplacement (CA 13 + Dex)"],["Esprit occulte","avantage aux jets de sauvegarde de Constitution pour maintenir ta concentration"],["Pacte de la chaîne","appel de familier sans emplacement, sous une forme spéciale ; le familier peut attaquer à ta place"],["Pacte de la lame","tu conjures une arme de pacte au corps à corps, Charisme pour l'attaque et les dégâts"],["Pacte du grimoire","un livre avec 3 sorts mineurs et 2 rituels de niveau 1 de n'importe quelle classe, à choisir avec le Maître du Jeu"]];
const miCls = () => MI_CLS[state.bg] || "";
const miPick = () => { const o = state.sh.mi = state.sh.mi || {}; o.c = o.c || []; o.l = o.l || []; return o; };
const linSpells = () => { const sp = curSp(), L = LINEAGE[sp], T = LIN_SP[sp]; if (!L || !T) return []; const i = L.o.indexOf(state.sh.lin); return i >= 0 && T[i] ? T[i] : []; };
const spellMax = c => { const K = KIT[c]; return K && K.sp ? {c:K.sp[1], l:(SPELLS[c] && SPELLS[c].book) || K.sp[2]} : null; };
state.sh = Object.assign({cls:"", sp:"", skills:[], spSkill:"", exp:[], lang:"", mastery:"", eqMode:"start", cart:{}, spells:{}}, state.sh || {});
state.sh.eqMode = "start"; ensureSt();
if (state.sh.wBase && !state.sh.wMelee) { state.sh.wMelee = state.sh.wBase; delete state.sh.wBase; }

function baseGuess() { return null; }
const curCls = () => state.sh.cls || (baseGuess() || {}).c || "";
const curSp = () => state.sh.sp || (baseGuess() || {}).sp || "";
const bgSkills = () => state.bg ? BACKGROUNDS[state.bg].s.split(/ et | e /) : [];
const sgn = n => (n >= 0 ? "+" : "") + n;
const scoreOf = i => state.stats[i] + bonusFor(i);
const modOf = name => Math.floor((scoreOf(ABIL.indexOf(name)) - 10) / 2);

function computeSheet() {
  const c = curCls(), sp = curSp(), K = KIT[c], C = CLASSES[c], P = 2;
  const prof = new Set([...bgSkills(), ...state.sh.skills, ...(state.sh.spSkill ? [state.sh.spSkill] : [])]);
  const exp = new Set(state.sh.exp);
  const out = {c, sp, P};
  out.abil = ABIL.map(a => ({n:a, v:scoreOf(ABIL.indexOf(a)), m:modOf(a)}));
  out.skills = SKILLS.map(([n, a]) => ({n, a, p:prof.has(n), e:exp.has(n), m:modOf(a) + (prof.has(n) ? P : 0) + (exp.has(n) ? P : 0)}));
  out.perc = 10 + out.skills.find(x => x.n === "Perception").m;
  if (!C) return out;
  const con = modOf("Constitution"), dex = modOf("Dextérité"), wis = modOf("Sagesse");
  out.hp = C.dv + con + (sp === "nai" ? 1 : 0);
  const buy = state.sh.eqMode === "buy", stm = state.sh.eqMode === "start";
  if (stm) {
    const g = ensureSt(), a = ST_A.find(x => x.id === g.a);
    let base, note;
    const unarm = () => c === "bar" ? [10 + dex + con, "Défense sans armure : 10 + Dex + Con"] : c === "moi" ? [10 + dex + wis, "Défense sans armure : 10 + Dex + Sag"] : [10 + dex, "Sans armure : 10 + Dex"];
    if (a && a.t === "L" && armOk(c, ITEM.cuir)) { base = 11 + dex; note = a.n + " : 11 + Dex"; }
    else if (a && a.t === "M" && armOk(c, ITEM.chem)) { base = 13 + Math.min(dex, 2); note = a.n + " : 13 + Dex (max 2)"; }
    else { [base, note] = unarm(); if (a) note = a.n + " ; " + note; }
    if (g.a === "robe-cape") { base += 1; note += " + 1 (Cape de protection)"; }
    out.ac = base; out.acN = note;
  } else if (buy) {
    const cart = state.sh.cart || {}, has = id => (cart[id] || 0) > 0;
    const armors = ARMORS.map(a => ITEM[a[0]]).filter(it => has(it.id) && armOk(c, it));
    const shield = has("bouc") && armOk(c, ITEM.bouc) && c !== "moi";
    const acOf = it => it.t === "L" ? it.b + dex : it.t === "M" ? it.b + Math.min(dex, 2) : it.b;
    const best = armors.sort((a, b) => acOf(b) - acOf(a))[0];
    let base, note;
    let warn = "";
    if (best) { base = acOf(best); note = `${best.n} : ${best.b}${best.t === "L" ? " + Dex" : best.t === "M" ? " + Dex (max 2)" : ""}`; if (best.f && scoreOf(0) < best.f) warn = ` ; Force ${best.f} requise, sinon vitesse −3 m`; }
    else if (c === "bar") { base = 10 + dex + con; note = "Défense sans armure : 10 + Dex + Con"; }
    else if (c === "moi" && !has("bouc")) { base = 10 + dex + wis; note = "Défense sans armure : 10 + Dex + Sag"; }
    else { base = 10 + dex; note = "Sans armure : 10 + Dex"; }
    out.ac = base + (shield ? 2 : 0); out.acN = note + (shield ? " + bouclier (+2)" : "") + warn;
  } else {
    const a = state.sh.aBase, it = a && a !== "none" && ITEM[a];
    if (it && armOk(c, it)) {
      const sh = kitHasShield(c), base = it.t === "L" ? it.b + dex : it.t === "M" ? it.b + Math.min(dex, 2) : it.b;
      out.ac = base + (sh ? 2 : 0); out.acN = `${it.n} : ${it.b}${it.t === "L" ? " + Dex" : it.t === "M" ? " + Dex (max 2)" : ""}${sh ? " + bouclier (+2)" : ""}${it.f && scoreOf(0) < it.f ? " ; Force " + it.f + " requise, sinon vitesse −3 m" : ""}`;
    } else if (a === "none") {
      const sh = kitHasShield(c);
      if (c === "bar") { out.ac = 10 + dex + con; out.acN = "Défense sans armure : 10 + Dex + Con"; }
      else if (c === "moi") { out.ac = 10 + dex + wis; out.acN = "Défense sans armure : 10 + Dex + Sag"; }
      else { out.ac = 10 + dex; out.acN = "Sans armure : 10 + Dex"; }
      if (sh) { out.ac += 2; out.acN += " + bouclier (+2)"; }
    } else { out.ac = K.ac(dex, con, wis); out.acN = K.acN; }
  }
  out.init = dex; out.speed = (sp === "elf" && LINEAGE.elf.o.indexOf(state.sh.lin) === 2) ? "10,5 m" : (SPEED[sp] || "9 m"); out.size = HEIGHT[sp] ? ((HEIGHT[sp][state.a.hcat] ? state.a.hcat : Object.keys(HEIGHT[sp])[0]) === "P" ? "Petite" : "Moyenne") : (SIZE[sp] || "Moyenne");
  const capeS = state.sh.eqMode === "start" && ensureSt().a === "robe-cape" ? 1 : 0;
  out.saves = ABIL.map(a => ({n:a, p:SAVES[c].includes(a), m:modOf(a) + (SAVES[c].includes(a) ? P : 0) + capeS}));
  out.attacks = attackList(c).map(([n, t, d, ty, pf]) => {
    const m = t === "F" ? modOf("Force") : t === "D" ? dex : Math.max(modOf("Force"), dex);
    return {n, b:sgn(m + (pf === false ? 0 : P)), d:`${d}${m ? (m > 0 ? " + " + m : " − " + (-m)) : ""} ${ty}${pf === false ? " (arme non maîtrisée)" : ""}`, ma:state.sh.mastery === n};
  });
  if (c === "rou") out.attacks.push({n:"Attaque sournoise", b:"—", d:"+1d6, une fois par tour (avantage ou allié au contact de la cible)"});
  if (K.sp) { const [a, ca, pr, sl, note] = K.sp, m = modOf(a); out.spell = {a, dd:8 + m + P, at:sgn(m + P), ca, pr, sl, note}; }
  out.eq = state.sh.eqMode === "start" ? stText(c) : state.sh.eqMode === "buy" ? cartText(c) : kitEqText(c); out.arm = K.arm;
  if (state.sh.eqMode === "start") { out.purse = Math.max(0, stPurse()); const U = ST_U.find(x => x.id === ensureSt().u); out.unc = ensureSt().a === "robe-cape" ? "Cape de protection : +1 à la CA et aux jets de sauvegarde (lien)" : U ? U.n + " : " + U.d : ""; }
  const sm = spellMax(c);
  if (sm) { const pk = spellPick(c); out.spells = {c:pk.c.slice(), l:pk.l.slice(), book:!!(SPELLS[c] && SPELLS[c].book)}; } out.linSp = linSpells(); if (miCls()) { const m = miPick(); out.mi = {c:m.c.slice(), l:m.l.slice()}; } if (c === "occ") out.invoc = state.sh.inv ? INVOC.find(x => x[0] === state.sh.inv) : null; out.feat = state.bg ? BACKGROUNDS[state.bg].f : "";
  out.tool = state.bg ? (toolChoice() && state.sh.tool ? state.sh.tool : BACKGROUNDS[state.bg].o) : "";
  out.lin = state.sh.lin || "";
  out.langs = langsOf(c, sp);
  return out;
}

const wTuple = (c, it) => { const monkW = c === "moi" && !it.rg && (it.c === "S" || it.li); return [it.n, it.rg ? "D" : (it.fin || monkW) ? "fin" : "F", monkW && ["1d4", "1"].includes(it.dice) ? "1d6" : it.dice, it.ty, wpnProf(c, it)]; };
const kitArmorName = c => { const n = (KIT[c].acN || "").split(" :")[0]; return ARMORS.some(a => a[1] === n) ? n : ""; };
const kitHasShield = c => /bouclier/i.test(KIT[c].eq) && c !== "moi";
const wRow = name => WEAPONS.find(w => w[1] === String(name).replace(/ \(lancer\)$/, ""));
const isRangedRow = w => !!w[7] || /Lancer/.test(w[4]);
const kitMelee = c => (KIT[c].at || []).find(a => { const w = wRow(a[0]); return w && !w[7] && !/\(lancer\)/.test(a[0]); }) || null;
const kitRange = c => (KIT[c].at || []).find(a => { const w = wRow(a[0]); return w && (w[7] || /\(lancer\)/.test(a[0])); }) || null;
const AMMO = {"flèches":"carquois de 20 flèches", "carreaux":"étui de 20 carreaux", "billes":"20 billes de fronde", "dards":"50 dards"};
const ammoOf = it => { const m = (WEAPONS.find(w => w[0] === it.id) || [])[4] || ""; const k = Object.keys(AMMO).find(a => m.includes("(" + a + ")")); return k ? AMMO[k] : ""; };
const rTuple = (c, it) => { const t = wTuple(c, it); if (!it.rg) t[0] = it.n + " (lancer)"; return t; };
function kitEqText(c) {
  let t = KIT[c].eq; const m = state.sh.wMelee && ITEM[state.sh.wMelee], r = state.sh.wRange && ITEM[state.sh.wRange], a = state.sh.aBase;
  const swap = (from, to) => { const re = new RegExp("(\\d+\\s+)?" + from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "s?", "i"); if (re.test(t)) { t = t.replace(re, to.charAt(0).toLowerCase() + to.slice(1)); return true; } return false; };
  const km = kitMelee(c), kr = kitRange(c);
  if (m && km) swap(km[0], m.n);
  if (r) { const lab = r.n + (ammoOf(r) ? ", " + ammoOf(r) : ""); if (!(kr && swap(kr[0].replace(/ \(lancer\)$/, ""), lab))) t = lab + ", " + t; }
  if (a === "none") { const k = kitArmorName(c); if (k) t = t.replace(new RegExp(k + ",\\s*", "i"), ""); }
  else if (a && ITEM[a]) { const k = kitArmorName(c); if (!(k && swap(k, ITEM[a].n))) t = ITEM[a].n + ", " + t; }
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function attackList(c) {
  const K = KIT[c];
  if (!K) return [];
  if (state.sh.eqMode === "start") {
    const g = ensureSt(), L = [];
    if (c === "moi") L.push(K.at[0]);
    if (g.m && ITEM[g.m]) L.push(wTuple(c, ITEM[g.m]));
    if (g.r && ITEM[g.r]) L.push(wTuple(c, ITEM[g.r]));
    if (!L.length) L.push(["Mains nues", "F", "1", "contondants"]);
    return L;
  }
  if (state.sh.eqMode !== "buy") {
    const L = K.at.slice(), m = state.sh.wMelee && ITEM[state.sh.wMelee], r = state.sh.wRange && ITEM[state.sh.wRange], km = kitMelee(c), kr = kitRange(c);
    if (m) { const i = L.indexOf(km); if (i >= 0) L[i] = wTuple(c, m); else L.unshift(wTuple(c, m)); }
    if (r) { const i = L.indexOf(kr); if (i >= 0) L[i] = rTuple(c, r); else L.push(rTuple(c, r)); }
    return L;
  }
  const cart = state.sh.cart || {}, L = [];
  if (c === "moi") L.push(K.at[0]);
  WEAPONS.forEach(w => {
    if (!(cart[w[0]] > 0)) return;
    L.push(wTuple(c, ITEM[w[0]]));
  });
  if (!L.length) L.push(["Mains nues", "F", "1", "contondants"]);
  return L;
}
function cartSpent() { const cart = state.sh.cart || {}; return Object.entries(cart).reduce((t, [id, q]) => t + (ITEM[id] ? ITEM[id].p * q : 0), 0); }
function budget(c) { return (GOLD[c] || 0) + BG_GOLD; }
function cartText(c) {
  const cart = state.sh.cart || {};
  const items = Object.entries(cart).filter(([id, q]) => q > 0 && ITEM[id]).map(([id, q]) => (q > 1 ? q + " × " : "") + ITEM[id].n);
  if (c === "mag") items.push("grimoire (de classe)");
  const left = budget(c) - cartSpent();
  return (items.length ? items.join(", ") : "rien encore") + " ; bourse : " + fmtPo(Math.max(0, left));
}
function renderGear() {
  const box = $("#gear"); if (!box) return;
  box.replaceChildren();
  const c = curCls();
  box.append(el("div", {class:"giftbox"}, el("b", {text:"Un objet rien qu'à toi. "}), "En plus de ce que tu choisis ici, le Maître du Jeu remettra à ton personnage un objet qui n'appartient qu'à lui, une fois ta fiche, ton cahier et tes prompts envoyés."));
  if (!c) { box.append(el("p", {class:"empty", text:"Choisis d'abord une classe (étape 1)."})); return; }
  const g = ensureSt(), left = stPurse();
  const upd = () => { save(); renderGear(); renderSheet(); refreshSummary(); renderChoices(); };
  box.append(el("p", {class:"hint"}, el("b", {text:"Comment faire"}), "Tu as 150 po. Choisis une arme de corps à corps, une arme à distance, une armure, des gants, des bottes et un sac. Les bottes de voyage sont offertes. Ce qui reste est ta bourse au début de la partie. Les objets que ta classe ne sait pas manier sont grisés, avec la raison."));
  box.append(el("div", {class:"purse2" + (left < 0 ? " over" : ""), role:"status"}, el("span", {}, "Dépensé ", el("b", {text:stCost() + " po"})), el("span", {}, "Bourse restante ", el("span", {class:"big", text:left + " po"}))));
  const icon = id => id ? el("img", {class:"gi", src:`img/equip/${id}.webp`, alt:"", loading:"lazy", onerror:function () { this.replaceWith(el("span", {class:"gi empty"})); }}) : el("span", {class:"gi empty"});
  const row = (key, label, opts, cur, desc) => {
    const sel = el("select", {id:"st-" + key}, el("option", {value:"", text:"— choisir —"}));
    opts.forEach(o => { const op = el("option", {value:o.v, text:o.t}); if (o.off) op.disabled = true; sel.append(op); });
    sel.value = cur || "";
    sel.addEventListener("change", () => { g[key] = sel.value; if (key === "a" && sel.value === "robe-cape") g.u = ""; upd(); });
    return el("div", {class:"gearrow"}, icon(cur), el("div", {}, el("label", {for:"st-" + key, text:label}), sel, desc ? el("div", {class:"gd"}, ...desc) : null));
  };
  const heavyNote = w => /Lourde/.test(w[4]) ? (w[7] ? scoreOf(1) : scoreOf(0)) < 13 : false;
  const RANGE = {arcc:"portée 24/96 m", arbl:"portée 24/96 m", dague:"lancer 6/18 m", lance:"lancer 6/18 m"};
  const wStat = (id, w) => [`${w[2]} ${w[3]}`, w[4] && w[4] !== "—" ? w[4] : "", RANGE[id] || ""].filter(Boolean).join(" · ");
  const wOpt = ([id, p]) => { const w = stW(id), it = ITEM[id], ok = wpnProf(c, it); return {v:id, t:`${w[1]} — ${wStat(id, w)} — ${p} po${ok ? "" : " (non maîtrisée par ta classe)"}`, off:!ok}; };
  const cmp = (title, head, rows) => el("details", {class:"cmp"}, el("summary", {text:title}), el("div", {class:"cmp-w"}, el("table", {}, el("thead", {}, el("tr", {}, ...head.map(h => el("th", {text:h})))), el("tbody", {}, ...rows.map(r => el("tr", {class:r.off ? "off" : ""}, ...r.c.map(x => el("td", {text:x}))))))));
  const wRows = L => L.map(([id, p]) => { const w = stW(id); return {off:!wpnProf(c, ITEM[id]), c:[w[1], `${w[2]} ${w[3]}`, [w[4] && w[4] !== "—" ? w[4] : "—", RANGE[id] || ""].filter(Boolean).join(" · "), w[5], p + " po"]}; });
  const wDesc = id => { if (!id) return null; const w = stW(id), p = (ST_M.concat(ST_R).find(x => x[0] === id) || [])[1]; return [el("span", {class:"pr", text:p + " po · "}), `${w[2]} ${w[3]}${w[4] && w[4] !== "—" ? " · " + w[4] : ""}. `, propText(w[4]) ? "En clair : " + propText(w[4]) + ". " : "", `Botte : ${w[5]}.`, RANGE[id] ? ` ${RANGE[id][0].toUpperCase() + RANGE[id].slice(1)}.` : "", heavyNote(w) ? el("span", {class:"warn", text:" Arme lourde : avec moins de 13, tu attaques avec désavantage."}) : ""]; };
  box.append(row("m", "Arme de corps à corps", ST_M.map(wOpt), g.m, wDesc(g.m)));
  box.append(cmp("Comparer les 10 armes de corps à corps", ["Arme", "Dégâts", "Propriétés", "Botte", "Prix"], wRows(ST_M)));
  box.append(row("r", "Arme à distance (+ 20 munitions, 1 po)", ST_R.map(wOpt), g.r, wDesc(g.r)));
  box.append(cmp("Comparer les armes à distance", ["Arme", "Dégâts", "Propriétés", "Botte", "Prix"], wRows(ST_R)));
  const ACT = {vetements:"CA 10 + Dex", cuir:"CA 11 + Dex", chem:"CA 13 + Dex (max +2)", "robe-cape":"CA 10 + Dex + 1, sauvegardes +1"};
  const aOk = a => a.t === "N" || (a.t === "L" ? armOk(c, ITEM.cuir) : armOk(c, ITEM.chem));
  const aOpt = a => { const ok = aOk(a); return {v:a.id, t:`${a.n} — ${ACT[a.id]} — ${a.p} po${ok ? "" : " (ta classe ne sait pas la porter)"}`, off:!ok}; };
  const A = ST_A.find(x => x.id === g.a);
  const aRow = row("a", "Armure ou tenue", ST_A.map(aOpt), g.a, A ? [el("span", {class:"pr", text:A.p + " po · "}), A.d, (c === "bar" || c === "moi") && A.t === "N" ? ` Ta classe a une Défense sans armure : la meilleure CA est retenue.` : ""] : null);
  box.append(aRow, cmp("Comparer les armures", ["Armure", "Type", "Classe d'armure", "Prix"], ST_A.map(a => ({off:!aOk(a), c:[a.n, a.t === "N" ? "aucune" : a.t === "L" ? "légère" : "intermédiaire", ACT[a.id], a.p + " po"]}))));
  const G = ST_G.find(x => x.id === g.g);
  if (g.u === "g-nage") box.append(el("div", {class:"gearrow"}, icon("g-nage"), el("div", {}, el("label", {text:"Gants"}), el("div", {class:"gd", text:"Tes gants de nage et d'escalade (objet peu commun) remplacent la paire de gants."}))));
  else box.append(row("g", "Gants", ST_G.map(x => ({v:x.id, t:`${x.n} — ${x.p} po`})), g.g, G ? [el("span", {class:"pr", text:G.p + " po · "}), G.d] : null));
  const S0 = ST_S.find(x => x.id === g.s);
  box.append(row("s", "Sac", ST_S.map(x => ({v:x.id, t:`${x.n} — ${x.p} po`})), g.s, S0 ? [el("span", {class:"pr", text:S0.p + " po · "}), S0.d] : null));
  const bootsU = ST_U.find(x => x.id === g.u && x.r === "bottes");
  if (bootsU) box.append(el("div", {class:"gearrow"}, icon(bootsU.id), el("div", {}, el("label", {text:"Bottes"}), el("div", {class:"gd", text:bootsU.n + " (objet peu commun), à la place d'une paire ordinaire."}))));
  else {
    const B = ST_B.find(x => x.id === g.b) || ST_B[0], bsel = el("select", {id:"st-b"});
    ST_B.forEach(x => bsel.append(el("option", {value:x.id, text:`${x.n} — ${x.p ? x.p + " po" : "offertes"}`})));
    bsel.value = g.b || "";
    bsel.addEventListener("change", () => { g.b = bsel.value; upd(); });
    box.append(el("div", {class:"gearrow"}, icon("bottes"), el("div", {}, el("label", {for:"st-b", text:"Bottes"}), bsel, el("div", {class:"gd"}, el("span", {class:"pr", text:(B.p ? B.p + " po" : "offertes") + " · "}), B.d))));
  }
  if (g.a === "robe-cape") box.append(el("div", {class:"gearrow"}, icon("robe-cape"), el("div", {}, el("label", {text:"Objet peu commun (offert)"}), el("div", {class:"gd", text:"Ta Cape de protection : c'est ton objet peu commun. Pour en prendre un autre, choisis une autre tenue."}))));
  else { const U = ST_U.find(x => x.id === g.u); box.append(row("u", "Objet peu commun (offert, facultatif, un seul)", ST_U.map(x => ({v:x.id, t:x.n + " — offert"})), g.u, U ? [U.d] : [`Ou bien la Robe et Cape de protection, dans le menu « Armure ou tenue ».`])); }
  const pq = g.pot || 0, maxPot = Math.floor((left + pq * POT_PO) / POT_PO);
  box.append(el("div", {class:"gearrow"}, el("img", {class:"gi", src:"img/magic/potion-guerison.webp", alt:"", loading:"lazy"}), el("div", {}, el("label", {text:"Potions de guérison (50 po pièce)"}),
    el("div", {class:"potq"}, el("button", {type:"button", "aria-label":"Une potion de moins", text:"−", "data-off":pq ? "0" : "1", onclick:() => { g.pot = Math.max(0, pq - 1); upd(); }}), el("b", {text:String(pq)}), el("button", {type:"button", "aria-label":"Une potion de plus", text:"+", onclick:() => { if (pq + 1 > maxPot) { toast("Pas assez d'or"); return; } g.pot = pq + 1; upd(); }})),
    el("div", {class:"gd", text:"Boire une potion rend 2d4 + 2 points de vie. Facultatif."}))));
  box.querySelectorAll('button[data-off="1"]').forEach(b => b.disabled = true);
  if (left < 0) box.append(el("p", {class:"warn", text:`Tu dépasses tes 150 po de ${-left} po : change un objet.`}));
}
function renderSpells() {
  const box = $("#spells"); if (!box) return; box.replaceChildren();
  const c = curCls(), sm = c && spellMax(c);
  if (!c) { box.append(el("p", {class:"empty", text:"Choisis d'abord une classe (étape 1)."})); return; }
  renderSpellExtras(box, c);
  if (!sm) { box.append(el("p", {class:"empty", text:`${CLASSES[c].n} : pas de sorts au niveau 1.`})); return; }
  const L = SPELLS[c], pk = spellPick(c);
  pk.c = pk.c.filter(n => L.c.includes(n)).slice(0, sm.c); pk.l = pk.l.filter(n => L.l.includes(n)).slice(0, sm.l);
  const toggle = (arr, max, what) => n => {
    const s = new Set(pk[arr]);
    if (s.has(n)) s.delete(n); else if (s.size < max) s.add(n); else { toast(`${max} ${what} au maximum`); return; }
    pk[arr] = [...s]; save(); renderSpells(); renderSheet(); refreshSummary();
  };
  box.append(el("p", {class:"hint"}, el("b", {text:"Où lire les sorts"}), "Voici une sélection de sorts pour bien commencer : les plus utiles au niveau 1, pas toute la liste. Les descriptions complètes sont sur AideDD, ou dans le livret que le Maître du Jeu te remettra. Tu pourras en changer : les clercs, druides et magiciens après chaque repos long, les autres en montant de niveau."));
  if (sm.c) {
    box.append(el("p", {}, el("b", {text:`Sorts mineurs : choisis-en ${sm.c}`}), ` (${pk.c.length} / ${sm.c}). Ils se lancent à volonté.`));
    const w = pills(L.c, pk.c, sm.c, toggle("c", sm.c, "sorts mineurs")); w.classList.add("splist"); box.append(w);
  }
  box.append(el("p", {style:"margin-top:14px"}, el("b", {text:L.book ? `Grimoire : choisis ${sm.l} sorts de niveau 1` : `Sorts de niveau 1 : choisis-en ${sm.l}`}), ` (${pk.l.length} / ${sm.l}).`));
  const w2 = pills(L.l, pk.l, sm.l, toggle("l", sm.l, "sorts")); w2.classList.add("splist"); box.append(w2);
  if (L.note) box.append(el("p", {class:"empty", style:"margin-top:10px", text:L.note}));
}

function renderSpellExtras(box, c) {
  const re = () => { save(); renderSpells(); renderSheet(); refreshSummary(); };
  const ls = linSpells();
  if (ls.length) box.append(el("p", {}, el("b", {text:"Sorts de ton lignage"}), " : " + ls.join(", ") + ". Toujours connus, en plus de ceux de ta classe."));
  if (c === "occ") {
    box.append(el("p", {style:"margin-top:10px"}, el("b", {text:"Manifestation occulte : choisis-en 1"}), " (" + (state.sh.inv ? 1 : 0) + " / 1). Un pouvoir permanent."));
    const w = pills(INVOC.map(x => x[0]), state.sh.inv ? [state.sh.inv] : [], 1, n => { state.sh.inv = state.sh.inv === n ? "" : n; re(); }); w.classList.add("splist"); box.append(w);
    const d = INVOC.find(x => x[0] === state.sh.inv); if (d) box.append(el("p", {class:"empty", text:d[0] + " : " + d[1] + "."}));
  }
  const k = miCls();
  if (k && SPELLS[k]) {
    const m = miPick(), L = SPELLS[k];
    m.c = m.c.filter(n => L.c.includes(n)).slice(0, 2); m.l = m.l.filter(n => L.l.includes(n)).slice(0, 1);
    const tg = (arr, max) => n => { const st = new Set(m[arr]); if (st.has(n)) st.delete(n); else if (st.size < max) st.add(n); else { toast(`${max} au maximum`); return; } m[arr] = [...st]; re(); };
    box.append(el("p", {style:"margin-top:14px"}, el("b", {text:BACKGROUNDS[state.bg].f}), " : le don de ton historique. 2 sorts mineurs et 1 sort de niveau 1 de cette liste ; le sort de niveau 1 se lance une fois par repos long sans emplacement."));
    box.append(el("p", {}, el("b", {text:`Sorts mineurs : choisis-en 2`}), ` (${m.c.length} / 2).`));
    const w1 = pills(L.c, m.c, 2, tg("c", 2)); w1.classList.add("splist"); box.append(w1);
    box.append(el("p", {style:"margin-top:10px"}, el("b", {text:`Sorts de niveau 1 : choisis-en 1`}), ` (${m.l.length} / 1).`));
    const w2 = pills(L.l, m.l, 1, tg("l", 1)); w2.classList.add("splist"); box.append(w2);
  }
  if (ls.length || c === "occ" || k) box.append(el("hr", {style:"margin:16px 0;border:0;border-top:1px solid rgba(201,162,74,.3)"}));
}
function pills(list, chosen, max, onToggle, disabled = []) {
  const wrap = el("div", {class:"options", style:"grid-template-columns:repeat(auto-fill,minmax(150px,1fr))"});
  list.forEach(n => {
    const isOn = chosen.includes(n), off = disabled.includes(n);
    const b = el("button", {class:"opt", type:"button", "aria-pressed":String(isOn || off), text:n + (off ? " ✓" : ""), onclick:() => onToggle(n)});
    if (off) b.disabled = true;
    wrap.append(b);
  });
  return wrap;
}
function renderChoices() {
  if (typeof renderLinTool === "function") renderLinTool();
  if ($("#look") && typeof renderLook === "function") renderLook();
  const pc = $("#pickCls"), ps = $("#pickSp");
  if (!pc.options.length) {
    pc.append(el("option", {value:"", text:"— choisir —"})); Object.entries(CLASSES).forEach(([k, v]) => pc.append(el("option", {value:k, text:v.n})));
    ps.append(el("option", {value:"", text:"— choisir —"})); Object.entries(SPECIES).forEach(([k, v]) => ps.append(el("option", {value:k, text:v.n})));
  }
  pc.value = state.sh.cls; ps.value = state.sh.sp;
  renderPickInfo(); renderGenre(); renderHeight(); if (typeof renderSteps === "function") renderSteps();
  const box = $("#choices"); box.replaceChildren();
  const c = curCls(), sp = curSp();
  if (!c) { box.append(el("p", {class:"empty", text:"Choisis d'abord une classe (étape 1), ou réponds aux questions."})); renderSheet(); renderGear(); renderSpells(); return; }
  const K = KIT[c], bgS = bgSkills();
  state.sh.skills = state.sh.skills.filter(n => K.l.includes(n) && !bgS.includes(n)).slice(0, K.n);
  box.append(el("p", {}, el("b", {text:`Compétences ${du(CLASSES[c].n)} : choisis-en ${K.n}`}), ` (${state.sh.skills.length} / ${K.n}). Celles de l'historique sont déjà acquises.`));
  box.append(pills(K.l, state.sh.skills, K.n, n => {
    const s = new Set(state.sh.skills);
    if (s.has(n)) s.delete(n); else if (s.size < K.n) s.add(n); else { toast(`${K.n} au maximum`); return; }
    state.sh.skills = [...s]; save(); renderChoices();
  }, bgS));
  if (SPSKILL[sp]) {
    const sel = el("select", {"aria-label":"Compétence d'espèce"}); sel.append(el("option", {value:"", text:"— choisir —"}));
    SPSKILL[sp].filter(n => !bgS.includes(n) && !state.sh.skills.includes(n) || n === state.sh.spSkill).forEach(n => sel.append(el("option", {value:n, text:n})));
    sel.value = state.sh.spSkill; sel.addEventListener("change", () => { state.sh.spSkill = sel.value; save(); renderChoices(); });
    box.append(el("div", {class:"bonusrow"}, el("label", {text:`Compétence offerte par l'espèce (${SPECIES[sp].n}) :`}), sel));
  } else state.sh.spSkill = "";
  if (K.exp) {
    const profs = [...bgS, ...state.sh.skills, ...(state.sh.spSkill ? [state.sh.spSkill] : [])];
    state.sh.exp = state.sh.exp.filter(n => profs.includes(n));
    box.append(el("p", {style:"margin-top:14px"}, el("b", {text:"Expertise : "}), `choisis ${K.exp} compétences maîtrisées dont le bonus est doublé (${state.sh.exp.length} / ${K.exp}).`));
    box.append(pills(profs, state.sh.exp, K.exp, n => {
      const s = new Set(state.sh.exp);
      if (s.has(n)) s.delete(n); else if (s.size < K.exp) s.add(n); else { toast(`${K.exp} au maximum`); return; }
      state.sh.exp = [...s]; save(); renderChoices();
    }));
  } else state.sh.exp = [];
  box.append(el("p", {style:"margin-top:14px"}, el("b", {text:"Langues : "}), langsOf(c, sp) + " (selon ton espèce, rien à choisir)."));
  if (K.ma) {
    const ms = el("select", {"aria-label":"Botte d'arme"}); ms.append(el("option", {value:"", text:"— choisir —"}));
    const eqd = attackList(c).filter(a => a[0] !== "Mains nues" && !/arts martiaux/.test(a[0])).map(a => a[0]);
    const prof = WEAPONS.map(w => ITEM[w[0]]).filter(it => it && wpnProf(c, it)).map(it => it.n).filter(n => !eqd.includes(n));
    const atl = [...eqd, ...prof];
    if (state.sh.mastery && !atl.includes(state.sh.mastery)) state.sh.mastery = "";
    if (eqd.length) { const g1 = el("optgroup", {label:"Tes armes"}); eqd.forEach(n => g1.append(el("option", {value:n, text:n}))); ms.append(g1); }
    if (prof.length) { const g2 = el("optgroup", {label:eqd.length ? "Autres armes que tu maîtrises" : "Armes que tu maîtrises"}); prof.forEach(n => g2.append(el("option", {value:n, text:n}))); ms.append(g2); }
    ms.value = state.sh.mastery;
    ms.addEventListener("change", () => { state.sh.mastery = ms.value; save(); renderSheet(); refreshSummary(); });
    box.append(el("div", {class:"bonusrow"}, el("label", {text:"Sa botte d'arme (règle maison : une seule) :"}), ms));
  } else state.sh.mastery = "";
  save(); renderSheet(); refreshSummary(); renderGear(); renderSpells();
}
on("#pickCls", "change", e => { state.sh.cls = e.target.value; state.sh.skills = []; state.sh.exp = []; state.sh.mastery = ""; state.sh.wMelee = ""; state.sh.wRange = ""; state.sh.aBase = ""; save(); renderChoices(); renderResults(); });
if ($("#inPasse")) $("#inPasse").value = state.a.passe || "";
on("#inPasse", "input", e => { state.a.passe = e.target.value; save(); clearTimeout(renderSheet.t); renderSheet.t = setTimeout(() => { renderSheet(); refreshSummary(); }, 300); });
["poids"].forEach(k => $("#inPoids") && $("#in" + k[0].toUpperCase() + k.slice(1)).addEventListener("input", e => { state.a[k] = e.target.value; save(); renderSheet(); refreshSummary(); renderResults(); }));
on("#pickSp", "change", e => { state.sh.sp = e.target.value; state.sh.spSkill = ""; state.sh.lin = ""; save(); renderChoices(); renderResults(); renderHeight(); });

function renderSheet() {
  document.querySelectorAll(".sheet-out").forEach(box => { box.replaceChildren(); buildSheet(box); });
  const po = $("#inPoids");
  if (po && document.activeElement !== po) po.value = txt("poids");
  if (typeof renderSteps === "function") renderSteps();
}
function buildSheet(box) {
  const S = computeSheet();
  if (!S.c || !S.sp) { box.append(el("p", {class:"empty", text:"La fiche apparaît dès que classe et espèce sont connues."})); return; }
  const row = (k, v) => [el("dt", {text:k}), el("dd", {text:v})];
  const CARD_IC = {"Identité":"identite","Compétences (● maîtrise, ◆ expertise)":"competences","Magie":"sorts"};
  const card = (t, ...kids) => el("article", {class:"card"}, el("div", {class:"tag ptag"}, CARD_IC[t] ? v2(CARD_IC[t], "v2i pt") : null, t), ...kids);
  const g = el("div", {class:"grid"});
  box.append(el("div", {class:"sheet-rib"},
    el("span", {class:"rt-band"}, el("span", {class:"rt-main", style:`font-size:${Math.min(5, 86 / Math.max(heroName().length, 1)).toFixed(2)}cqw`}, el("span", {text:heroName()}))),
    el("span", {class:"rt-sub", text:`${spNm(S.sp)} · ${clNm(S.c)} · niveau 1`})));
  g.append(card("Identité", el("div", {class:"sugg-head"}, el("span", {class:"portrait-ph", text:"Portrait : ajouté par le Maître du Jeu"}), clsIcon(S.c, "cicon sm"), el("h3", {text:heroName()})), el("dl", {}, ...row("Espèce", spNm(S.sp)), ...row("Genre", genreTxt() || "—"), ...row("Classe", clNm(S.c) + " 1"), ...row("Historique", state.bg ? bgNm(state.bg) : "—"), ...row("Taille", txt("taille") || "—"), ...row("Catégorie", S.size), ...row("Vitesse", S.speed), ...row("Caractère", trList().join(", ") || "—"))));
  g.append(card("Combat", el("dl", {}, ...row("CA", `${S.ac}  (${S.acN})`), ...row("PV", String(S.hp)), ...row("Initiative", sgn(S.init)), ...row("Maîtrise", "+2"), ...row("Perception passive", String(10 + ((S.skills || []).find(k => k.n === "Perception") || {m:0}).m)))));
  const fl = (k, ...kids) => el("div", {class:"fill"}, el("span", {class:"fk", text:k}), ...kids);
  const svv = t => el("span", {class:"startv", text:t});
  g.append(card("Au début de la partie", el("p", {class:"empty", text:"Tout est rempli d'après tes choix. Le cahier imprimé garde une case à côté de chaque valeur, pour le crayon pendant le jeu."}), el("div", {class:"fill-grid"},
    fl("Initiative", svv(sgn(S.init))),
    fl("Points de vie", svv(`${S.hp} sur ${S.hp}`)),
    fl("PV temporaires", svv("0")),
    fl("Inspiration héroïque", svv(S.sp === "hum" ? "oui (Ingénieux)" : "non")),
    fl("Jets contre la mort", svv("0 réussite, 0 échec")),
    ...(S.spell && S.spell.sl ? [fl("Emplacements de niv. 1", svv(`${S.spell.sl} sur ${S.spell.sl}`))] : []),
    fl("Or", el("span", {class:"fh", text:`reste après achats : ${S.purse != null ? S.purse : "—"} po`})))));
  const ab = el("ul", {class:"plain cols"}); S.abil.forEach((a, i) => ab.append(el("li", {class:"abl"}, v2(ABIL_IC[i], "v2i ab"), `${a.n} ${a.v} (${mod(a.v)})`)));
  g.append(card("Caractéristiques", ab));
  const at = el("ul"); S.attacks.forEach(a => at.append(el("li", {text:a.b === "—" ? `${a.n} : ${a.d}` : `${a.n} : ${a.b} au toucher, ${a.d}${a.ma ? " (botte d'arme)" : ""}`})));
  g.append(card("Attaques", at));
  const sv = el("ul", {class:"plain cols"}); S.saves.forEach(x => sv.append(el("li", {text:`${x.p ? "● " : "○ "}${x.n} ${sgn(x.m)}`})));
  g.append(card("Jets de sauvegarde", sv));
  const sk = el("ul", {class:"plain cols"}); S.skills.forEach(x => sk.append(el("li", {text:`${x.e ? "◆ " : x.p ? "● " : "○ "}${x.n} ${sgn(x.m)}`})));
  g.append(card("Compétences (● maîtrise, ◆ expertise)", sk));
  if (S.spell) g.append(card("Magie", el("dl", {}, ...row("Caract.", S.spell.a), ...row("DD des sorts", String(S.spell.dd)), ...row("Attaque", S.spell.at), ...row("Sorts mineurs", String(S.spell.ca)), ...row("Sorts préparés", String(S.spell.pr)), ...row("Emplacements", S.spell.sl + " de niveau 1" + (S.spell.note ? " (" + S.spell.note + ")" : ""))), ...(S.spells ? [el("dl", {}, ...(S.spell.ca ? row("Mineurs", S.spells.c.join(", ") || "à choisir (étape 4)") : []), ...row(S.spells.book ? "Grimoire" : "Niveau 1", S.spells.l.join(", ") || "à choisir (étape 4)"))] : []), ...((S.linSp && S.linSp.length) || S.mi || S.invoc ? [el("dl", {}, ...(S.linSp && S.linSp.length ? row("Lignage", S.linSp.join(", ")) : []), ...(S.mi ? row(S.feat, S.mi.c.concat(S.mi.l).join(", ") || "à choisir (étape 4)") : []), ...(S.invoc ? row("Manifestation", S.invoc[0]) : []))] : [])));
  g.append(card("Équipement et maîtrises", el("dl", {}, ...row("Équipement", S.eq), ...(S.unc ? row("Objet peu commun", S.unc) : []), ...row("Objet personnel", "remis par le Maître du Jeu après l'envoi"), ...row("Armures", S.arm), ...row("Outil", S.tool), ...row("Langues", S.langs))));
  const ft = el("ul"); [...CLASSES[S.c].l1, "Don d'origine : " + S.feat, ...(S.sp === "hum" ? ["Humain : un don d'origine supplémentaire (à choisir avec le Maître du Jeu)"] : []), ...SPECIES[S.sp].t].forEach(t => ft.append(el("li", {text:t})));
  g.append(card("Capacités et traits", ft));
  portrait().filter(([t]) => !t.startsWith("Qui est")).forEach(([t, lines]) => {
    const ul = el("ul", {class:"plain"}); lines.forEach(l => ul.append(el("li", {text:l}))); g.append(card(t, ul));
  });
  if (txt("secret")) g.append(card("Secret (pour le Maître du Jeu seulement)", el("p", {text:txt("secret")})));
  box.append(g);
}

/* ---------- Fiche PDF ---------- */
const SAVES = {bar:["Force","Constitution"],brd:["Dextérité","Charisme"],clr:["Sagesse","Charisme"],dru:["Intelligence","Sagesse"],ens:["Constitution","Charisme"],gue:["Force","Constitution"],mag:["Intelligence","Sagesse"],moi:["Force","Dextérité"],occ:["Sagesse","Charisme"],pal:["Sagesse","Charisme"],rod:["Force","Dextérité"],rou:["Dextérité","Intelligence"]};
const WIN = "ŒœŠšŽžŸ€‘’‚“”„–—…•†‡‰‹›ƒˆ˜™";
const clean = t => String(t || "").replace(/→/g, "->").replace(/[★✓]/g, "").replace(/[“”«»]/g, '"').split("").filter(ch => ch.charCodeAt(0) < 256 || WIN.includes(ch)).join("");
function loadScript(src) {
  return new Promise((ok, ko) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = ko; document.head.append(s); });
}
async function imgData(src) {
  try { const r = await fetch(src); const b = await r.blob(); return await new Promise(ok => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(b); }); }
  catch (e) { return null; }
}
async function makePdf() {
  if (missingList().length) { renderCheck(); openSection("envoyer"); toast("Il reste des choses à remplir"); return; }
  const btn = $("#btnPdf"); btn.disabled = true; btn.textContent = "Fabrication…";
  try {
    if (!window.jspdf) await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({unit:"mm", format:"a4"});
    /* Polices du site */
    const b64 = async f => { const r = await fetch(f); if (!r.ok) throw 0; const u = new Uint8Array(await r.arrayBuffer()); let s = ""; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
    let F = {body:"times", rub:"times", deco:"times"};
    try {
      const fl = [["garamond", "Codex", "normal"], ["garamond-italic", "Codex", "italic"], ["garamond-500", "Codex", "bold"], ["cinzel", "Rubric", "normal"], ["cinzel-700", "Rubric", "bold"], ["cinzel-deco", "Initial", "normal"]];
      const data = await Promise.all(fl.map(([f]) => b64(`fonts/pdf/${f}.ttf`)));
      fl.forEach(([f, fam, st], i) => { doc.addFileToVFS(f + ".ttf", data[i]); doc.addFont(f + ".ttf", fam, st); });
      F = {body:"Codex", rub:"Rubric", deco:"Initial"};
    } catch (e) {}
    const W = 210, H = 297, M = 18, CW = W - 2 * M;
    const VIOD = [58,20,110], BG = [13,10,28], SURF = [24,18,46], GOLD = [233,196,106], GOLDS = [243,220,155], INK = [236,232,246], MUT = [165,159,192], RED = [224,89,111], AME = [201,163,255], LINE = [92,78,120];
    const deP = t => String(t || "").replace(/\bPierre\b/g, "le Maître du Jeu");
    const C = t => clean(deP(t));
    const font = (f, st, sz, col) => { doc.setFont(f, st); doc.setFontSize(sz); doc.setTextColor(...col); };
    const ctext = (t, x, yy, cs = 0, al = "center") => { const w = doc.getTextWidth(t) + cs * Math.max(0, t.length - 1); doc.text(t, al === "center" ? x - w / 2 : al === "right" ? x - w : x, yy, cs ? {charSpace:cs} : {}); };
    const alpha = a => { try { doc.setGState(new doc.GState({opacity:a})); } catch (e) {} };
    const frame = () => {
      doc.setFillColor(...BG); doc.rect(0, 0, W, H, "F");
      doc.setDrawColor(...GOLD); doc.setLineWidth(.6); doc.rect(7, 7, W - 14, H - 14);
      doc.setLineWidth(.2); doc.rect(9, 9, W - 18, H - 18);
      [[7, 7], [W - 7, 7], [7, H - 7], [W - 7, H - 7]].forEach(([x, yy]) => { doc.setFillColor(...GOLD); doc.lines([[2.4, 2.4], [-2.4, 2.4], [-2.4, -2.4], [2.4, -2.4]], x, yy - 2.4, [1, 1], "F", true); });
    };
    let y = 0;
    const page = () => { doc.addPage(); frame(); y = M + 4; };
    const need = h => { if (y + h > H - M - 6) page(); };
    const title = (t, keep = 34) => { need(keep); y += 5; font(F.rub, "bold", 12.5, GOLDS); doc.text(C(t).toUpperCase(), M, y); y += 2.2; doc.setDrawColor(...GOLD); doc.setLineWidth(.4); doc.line(M, y, W - M, y); doc.setLineWidth(.15); doc.line(M, y + .9, W - M, y + .9); y += 7; };
    const sub = t => { need(11); font(F.rub, "normal", 10, GOLD); doc.text(C(t), M, y); y += 5.5; };
    const para = (t, size = 11, color = INK, style = "normal", w = CW, x = M) => {
      font(F.body, style, size, color);
      doc.splitTextToSize(C(t), w).forEach(l => { need(5.5); doc.text(l, x, y); y += size * .46; });
      y += 1.6;
    };
    const bullet = t => {
      font(F.body, "normal", 10.8, INK);
      doc.splitTextToSize(C(t), CW - 6).forEach((l, i) => { need(5.2); if (!i) { doc.setTextColor(...GOLD); doc.text("•", M + 1, y); doc.setTextColor(...INK); } doc.text(l, M + 6, y); y += 5; });
      y += .7;
    };
    const field = (k, v, w = CW) => {
      if (!v) return;
      font(F.body, "bold", 11, GOLD); const kk = C(k), kw = doc.getTextWidth(kk + " ");
      need(5.8); doc.text(kk, M, y);
      font(F.body, "normal", 11, INK);
      doc.splitTextToSize(C(v), w - kw).forEach((l, i) => { if (i) need(5.5); doc.text(l, M + kw, y); y += 5.2; });
      y += .8;
    };
    const PAPER = [253,251,246], RULE = [205,198,215];
    const blanks = (n, label) => {
      const h = n * 7.5 + 3; need(h + 8);
      if (label) { font(F.body, "italic", 9, MUT); doc.text(C(label), M, y); y += 2; }
      doc.setFillColor(...PAPER); doc.setDrawColor(...GOLD); doc.setLineWidth(.3); doc.roundedRect(M, y, CW, h, 1.5, 1.5, "FD");
      doc.setDrawColor(...RULE); doc.setLineWidth(.2); for (let i = 1; i <= n; i++) doc.line(M + 3, y + i * 7.5, W - M - 3, y + i * 7.5);
      y += h + 5;
    };
    const wbox = (x, yy, w, h) => { doc.setFillColor(...PAPER); doc.setDrawColor(...GOLD); doc.setLineWidth(.25); doc.roundedRect(x, yy, w, h, 1.2, 1.2, "FD"); };
    const box = (x, yy, w, h, r = 2) => { doc.setFillColor(...SURF); doc.setDrawColor(...GOLD); doc.setLineWidth(.35); doc.roundedRect(x, yy, w, h, r, r, "FD"); };
    const fetchDoc = async f => { try { const r = await fetch(f); if (!r.ok) return null; return new DOMParser().parseFromString(await r.text(), "text/html"); } catch (e) { return null; } };
    const liText = n => { const c = n.cloneNode(true), h = c.querySelector(".house"); let post = ""; if (h) { if (/fixer/.test(h.textContent)) post = " (à fixer)"; h.remove(); } return c.textContent.replace(/\s+/g, " ").trim() + post; };
    const cardsOf = (d, sel) => d ? [...d.querySelectorAll(sel + " .card")].map(c => ({h:(c.querySelector("h3") || {}).textContent || "", li:[...c.querySelectorAll("li")].map(liText)})) : [];
    const toJpeg = (src, q = .86) => new Promise(ok => { const im = new Image(); im.onload = () => { try { const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext("2d").drawImage(im, 0, 0); ok({d:c.toDataURL("image/jpeg", q), w:im.naturalWidth, h:im.naturalHeight}); } catch (e) { ok(null); } }; im.onerror = () => ok(null); im.src = src; });
    const grad = stops => { try { const c = document.createElement("canvas"); c.width = 8; c.height = 512; const x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 512); stops.forEach(([o, a]) => g.addColorStop(o, `rgba(${BG.join(",")},${a})`)); x.fillStyle = g; x.fillRect(0, 0, 8, 512); return c.toDataURL("image/png"); } catch (e) { return null; } };
    const FADE = grad([[0, 0], [1, 1]]);
    const fade = (y0, y1) => { if (FADE) try { doc.addImage(FADE, "PNG", 0, y0, W, y1 - y0); } catch (e) {} doc.setFillColor(...BG); doc.rect(0, y1 - .2, W, 2, "F"); };
    const sep = await imgData("img/separateur.png");
    const sepAt = (yy, w = 80) => { if (sep) try { doc.addImage(sep, "PNG", (W - w) / 2, yy, w, w * .1122); } catch (e) {} };
    const [d1, d3, cov, logo] = await Promise.all([fetchDoc("volume-1.html"), fetchDoc("volume-3.html"), toJpeg("img/chargement-2.webp"), imgData("img/samaret.png")]);
    const T = knowTokens(), knows = k => k.split(" ").some(x => T.has(x));
    const S = computeSheet(), full = S.c && S.sp, bg0 = state.bg || (baseGuess() || {}).bg || "";
    const player = parseNom().player;
    const tr0 = Array.isArray(state.a.traits) ? state.a.traits : [];

    /* ---------- Couverture : image pleine page, quatre lignes ---------- */
    const covImg = (await toJpeg("img/couverture.webp")) || cov;
    doc.setFillColor(...BG); doc.rect(0, 0, W, H, "F");
    if (covImg) { const r = covImg.w / covImg.h, A4 = W / H; if (Math.abs(r - A4) / A4 < .08) { try { doc.addImage(covImg.d, "JPEG", 0, 0, W, H); } catch (e) {} } else { const sc = Math.max(W / covImg.w, H / covImg.h), w = covImg.w * sc, h = covImg.h * sc; try { doc.addImage(covImg.d, "JPEG", (W - w) / 2, (H - h) / 2, w, h); } catch (e) {} } }
    { const g = grad([[0, 0], [.7, 0], [.8, .45], [1, .6]]); if (g) try { doc.addImage(g, "PNG", 0, 0, W, H); } catch (e) {} }
    const fadeFeet = src => new Promise(ok => { const im = new Image(); im.onload = () => { try { const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight; const x = c.getContext("2d"); x.drawImage(im, 0, 0); x.globalCompositeOperation = "destination-out"; const g = x.createLinearGradient(0, c.height * .82, 0, c.height); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.95)"); x.fillStyle = g; x.fillRect(0, c.height * .82, c.width, c.height * .18); ok({d:c.toDataURL("image/png"), w:c.width, h:c.height}); } catch (e) { ok(null); } }; im.onerror = () => ok(null); im.src = src; });
    {
      { const g = grad([[0, .55], [1, 0]]); if (g) try { doc.addImage(g, "PNG", 0, 0, W, 48); } catch (e) {} }
      font(F.rub, "bold", 13, BG); alpha(.7); ctext("CAHIER DU PERSONNAGE", W / 2 + .4, 26.4, 2); alpha(1);
      font(F.rub, "bold", 13, GOLDS); ctext("CAHIER DU PERSONNAGE", W / 2, 26, 2);
      const yName = H - 50, B0 = imgGet("body"), B = B0 ? await fadeFeet(B0) : null;
      if (B) try { const hB = 172, wB = hB * B.w / B.h; doc.addImage(B.d, "PNG", (W - wB) / 2, yName + 7 - hB, wB, hB); } catch (e) {}
      font(F.deco, "normal", 30, GOLDS); const nl = doc.splitTextToSize(C(heroName()), CW).slice(0, 2); nl.forEach((l, i) => doc.text(l, W / 2, yName - (nl.length - 1 - i) * 12, {align:"center"}));
      let yc = H - 30;
      if (player) { font(F.body, "italic", 13, AME); doc.text(C((isFem() ? "Jouée par " : "Joué par ") + player), W / 2, yc, {align:"center"}); }
      const line = [spNm(S.sp), clNm(S.c), bgNm(bg0)].filter(Boolean).join("  ·  ");
      if (line) { font(F.rub, "normal", 10.5, GOLD); ctext(C(line), W / 2, yc + 8, .6); }
    }

    /* Intérieur du cahier en noir sur blanc (la couverture et la quatrième restent en couleur) */
    const BWS = [[BG,[255,255,255]],[SURF,[255,255,255]],[GOLD,[0,0,0]],[GOLDS,[0,0,0]],[INK,[0,0,0]],[MUT,[45,45,45]],[RED,[0,0,0]],[AME,[0,0,0]],[LINE,[0,0,0]],[VIOD,[0,0,0]],[PAPER,[255,255,255]],[RULE,[0,0,0]]];
    const BWsave = BWS.map(([a]) => a.slice());
    const bwOn = () => BWS.forEach(([a, b]) => a.splice(0, 3, ...b)), bwOff = () => BWS.forEach(([a], i) => a.splice(0, 3, ...BWsave[i]));
    bwOn();
    /* ---------- Page d'index (remplie à la fin, quand les numéros de page sont connus) ---------- */
    page(); const IDX = doc.getNumberOfPages(); const SEC = [];
    page(); const RECAP = doc.getNumberOfPages(); SEC.push(["fiche", "Qui est " + heroName(), RECAP]);
    const toPng = src => new Promise(ok => { const im = new Image(); im.onload = () => { try { const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext("2d").drawImage(im, 0, 0); ok(c.toDataURL("image/png")); } catch (e) { ok(null); } }; im.onerror = () => ok(null); im.src = src; });
    const ICO = {}; await Promise.all([["regles", "img/menu/regles.webp"], ["fiche", "img/menu/fiche.webp"], ["monde", "img/menu/monde.webp"], ["journal", "img/menu/questionnaire.webp"], ["notes", "img/menu/envoyer.webp"]].map(async ([k, f]) => { ICO[k] = await toPng(f); }));
    const icon = (k, x, yy, s0) => { if (ICO[k]) try { doc.addImage(ICO[k], "PNG", x, yy, s0, s0); } catch (e) {} };
    /* ---------- En-tête de partie : icône, titre ---------- */
    const secHead = (k, t, subt) => {
      page(); SEC.push([k, t, doc.getNumberOfPages()]);
      icon(k, M, y - 4, 18);
      font(F.deco, "normal", 20, GOLDS); doc.text(C(t), M + 23, y + 5);
      font(F.body, "italic", 11, MUT); doc.text(C(subt), M + 23, y + 11.5);
      y += 17; doc.setDrawColor(...GOLD); doc.setLineWidth(.6); doc.line(M, y, W - M, y); doc.setLineWidth(.2); doc.line(M, y + 1.2, W - M, y + 1.2); y += 10;
    };

    /* ---------- Les règles ---------- */
    secHead("regles", "Les règles du jeu", "Comment on joue, et les règles de notre table.");
    const SKIP = /cr[ée]er son personnage|un personnage en quatre choix/i;
    for (const sel of ["#bref", "#regles"]) for (const c of cardsOf(d1, sel)) { if (SKIP.test(c.h)) continue; sub(c.h); c.li.forEach(l => bullet(l)); y += 2.5; }
    if (!d1) para("Les règles n'ont pas pu être chargées : elles restent à lire dans le Premier Volume du site.", 10.5, MUT, "italic");

    const bref = (withLibre = true) => {
      const H0 = heroName(), lw = (a, b) => a ? a.charAt(0).toLowerCase() + a.slice(1) : b, P = [];
      const who = [spNm(S.sp).toLowerCase(), clNm(S.c).toLowerCase()].filter(Boolean).join(" ");
      P.push(H0 + (who ? ", " + who : "") + (bg0 ? ", " + bgNm(bg0).toLowerCase() + " avant l'aventure" : "") + ".");
      if (tr0.length) P.push("On le dit " + tr0.map(gw).join(", ") + ".");
      const src = pick("source"); if (src && src[2]) P.push(src[2]);
      const mi = pick("milieu"); if (mi) P.push("Il a grandi " + lw(mi[0]).replace(/\.$/, "") + ".");
      const me = pick("metier"); if (me) P.push("Avant l'aventure : " + lw(me[0]).replace(/\.$/, "") + ".");
      if (txt("perte")) P.push("Il a perdu : " + lw(txt("perte")).replace(/\.$/, "") + ".");
      if (withLibre && txt("libre")) P.push(txt("libre"));
      if (txt("quete")) P.push("Il cherche : " + lw(txt("quete")).replace(/\.$/, "") + ".");
      if (txt("ideal")) P.push("Son idéal : " + txt("ideal").replace(/\.$/, "") + ".");
      if (txt("defaut")) P.push("Son défaut : " + txt("defaut").replace(/\.$/, "") + ".");
      const ao = pick("auberge"); if (ao) P.push("Ce soir, à la Herse, il " + ao[2] + ".");
      const de = pick("destination"), mo = pick("motif");
      if (de || mo) P.push("Il" + (de ? " " + de[2] : "") + (mo ? (de ? ", pour " : " part pour ") + mo[2] : "") + ".");
      const st = full ? `CA ${S.ac} · PV ${S.hp} · initiative ${sgn(S.init)} · meilleure caractéristique : ${S.abil.slice().sort((a, b) => b.v - a.v)[0].n} ${S.abil.slice().sort((a, b) => b.v - a.v)[0].v}` : "";
      let t = P.join(" ");
      t = gtx(t);
      return {t, st};
    };
    /* ---------- Page « Qui est… » : le récapitulatif, juste après le sommaire ---------- */
    { const yKeep = y, B = bref(); doc.setPage(RECAP); y = M + 16;
      font(F.deco, "normal", 21, GOLDS); doc.splitTextToSize(C("Qui est " + heroName() + " ?"), CW).forEach(l => { doc.text(l, W / 2, y, {align:"center"}); y += 9; });
      y -= 3; sepAt(y, 70); y += 14;
      const idl = [spNm(S.sp), genreTxt(), S.c ? clNm(S.c) + ", niveau 1" : "", bgNm(state.bg), txt("taille")].filter(Boolean).join("  ·  ");
      if (idl) { font(F.rub, "normal", 10.5, GOLD); doc.splitTextToSize(C(idl), CW).forEach(l => { doc.text(l, W / 2, y, {align:"center"}); y += 6; }); y += 6; }
      const yMax = H - M - 16; let cur = RECAP;
      const more = () => { cur += 1; doc.insertPage(cur); doc.setPage(cur); frame(); y = M + 10; SEC.forEach(e => { if (e[2] >= cur) e[2] += 1; }); };
      const ln = (l, x, lh, opt) => { if (y > yMax) more(); doc.text(l, x, y, opt); y += lh; };
      font(F.body, "normal", 12.5, INK); doc.splitTextToSize(C(B.t), CW).forEach(l => { font(F.body, "normal", 12.5, INK); ln(l, M, 6.4); });
      if (B.st) { y += 6; doc.splitTextToSize(C(B.st), CW).forEach(l => { font(F.body, "italic", 10.5, MUT); ln(l, M, 5.2); }); }
      if (txt("secret")) { y += 8; if (y > yMax - 12) more(); font(F.rub, "normal", 7.6, RED); doc.text("SECRET, POUR LE MAÎTRE DU JEU SEULEMENT", M, y, {charSpace:.5}); y += 5.5; font(F.body, "italic", 11, INK); doc.splitTextToSize(C(txt("secret")), CW).forEach(l => { font(F.body, "italic", 11, INK); ln(l, M, 5.6); }); }
      doc.setPage(doc.getNumberOfPages()); y = yKeep; }
    /* ---------- Troisième Volume ---------- */
    secHead("monde", "Le monde, tel que tu le connais", "Ce que tout le monde sait, et ce que tu es seul à savoir.");
    title("Ce que tout le monde sait");
    REPERES.forEach(({t, l}) => { sub(t); l.forEach(({f, x}) => bullet(x ? f + " (à fixer)" : f)); y += 2; });
    title("Le pays et son temps");
    const lede = d3 && d3.querySelector("#samareth .city-lede");
    if (lede) { const parts = [...lede.childNodes].filter(n => n.nodeType === 3 || (n.dataset && (n.dataset.know ? knows(n.dataset.know) : n.dataset.nknow ? !knows(n.dataset.nknow) : true))); para(parts.map(n => n.textContent).join("").replace(/\s+/g, " ").trim()); }
    const MAPK = "bg:gui bg:voy bg:mch bg:mrn bg:nob bg:sag bg:scr c:rod ab:4 ab:6", hasMap = knows(MAPK);
    const map = hasMap ? await toJpeg("img/carte-region.webp?v=2") : null;
    if (!hasMap) { need(120); font(F.body, "italic", 10.5, MUT); doc.text(C("Tu n'as pas de carte de la région. Dessine-la ici au fil du voyage."), M, y); y += 4; doc.setFillColor(253,251,246); doc.setDrawColor(...GOLD); doc.setLineWidth(.4); doc.roundedRect(M, y, CW, 105, 2, 2, "FD"); y += 112; }
    if (map) { const h = CW * map.h / map.w; need(h + 6); try { doc.setDrawColor(...GOLD); doc.setLineWidth(.4); doc.addImage(map.d, "JPEG", M, y, CW, h); doc.rect(M, y, CW, h); y += h + 7; } catch (e) {} }
    if (d3) for (const c of d3.querySelectorAll("#samareth .chrono .card")) {
      sub((c.querySelector("h3") || {}).textContent || "");
      c.querySelectorAll("li").forEach(li => { if (li.dataset.know && !knows(li.dataset.know)) return; const yr = li.querySelector(".yr"), when = yr ? yr.textContent.replace(/\s+/g, " ").trim() : "", rest = li.textContent.replace(/\s+/g, " ").trim().slice(when.length).trim(); bullet(when + " : " + rest); });
      y += 2;
    }
    title("Ce que tu sais", 60);
    const mine = SAVOIR.filter(e => knows(e.k));
    if (!mine.length) para("Pour l'instant, ton personnage n'en sait pas plus que les autres. Ce qu'il apprendra se jouera à la table.", 11, MUT, "italic");
    mine.forEach(e => {
      font(F.body, "normal", 10.8, INK); const ls = doc.splitTextToSize(C(e.f), CW - 10), hh = 14 + ls.length * 5;
      need(hh + 3); box(M, y - 4, CW, hh, 2.5);
      font(F.rub, "normal", 10, GOLDS); doc.text(C(e.t), M + 5, y + 2);
      font(F.body, "normal", 10.8, INK); ls.forEach((l, i) => doc.text(l, M + 5, y + 8 + i * 5));
      font(F.body, "italic", 8.5, RED); doc.text(C(knowWhy(e.k, T)), M + 5, y + 8 + ls.length * 5 + .5);
      y += hh + 3;
    });

    /* ================= Fiche : pages claires à mise en page fixe ================= */
    const PAP = [255,255,255], VIO = [0,0,0], INKD = [0,0,0], MUTD = [45,45,45], RUL = [0,0,0], GLD = [0,0,0];
    const X0 = 14, X1 = W - 14, XW = X1 - X0;
    const sheetPage = () => {
      doc.addPage(); doc.setFillColor(...PAP); doc.rect(0, 0, W, H, "F");
      doc.setDrawColor(...GLD); doc.setLineWidth(.6); doc.rect(7, 7, W - 14, H - 14); doc.setLineWidth(.2); doc.rect(9, 9, W - 18, H - 18);
    };
    let PANS = [];
    const pan = (x, yy, w, h, t) => {
      PANS.push([doc.getCurrentPageInfo().pageNumber, x, yy, w, h]);
      doc.setFillColor(255, 255, 255); doc.setDrawColor(...VIO); doc.setLineWidth(.35); doc.roundedRect(x, yy, w, h, 1.8, 1.8, "FD");
      if (t) { doc.setDrawColor(0, 0, 0); doc.setLineWidth(.35); doc.line(x, yy + 6, x + w, yy + 6); const T0 = C(t.toUpperCase()); let z = 7.2, cs = .6; font(F.rub, "normal", z, GOLDS); while (z > 4.6 && doc.getTextWidth(T0) + cs * (T0.length - 1) > w - 4) { z -= .2; cs = Math.max(.2, cs - .03); doc.setFontSize(z); } ctext(T0, x + w / 2, yy + 4.3, cs); }
    };
    const lab = (x, yy, t, sz = 6.4, al = "left") => {
      const T0 = C(t.toUpperCase()), pg = doc.getCurrentPageInfo().pageNumber;
      const P = PANS.filter(q => q[0] === pg && x >= q[1] && x <= q[1] + q[3] && yy >= q[2] && yy <= q[2] + q[4]).sort((a, b) => a[3] * a[4] - b[3] * b[4])[0];
      let maxW = Infinity;
      if (P) { const L = P[1] + 1.6, R = P[1] + P[3] - 1.6; maxW = al === "left" ? R - x : al === "right" ? x - L : 2 * Math.min(x - L, R - x); }
      let z = sz, cs = .3; font(F.rub, "normal", z, MUTD);
      while (z > 3.6 && doc.getTextWidth(T0) + cs * Math.max(0, T0.length - 1) > maxW) { z -= .15; cs = Math.max(.05, cs - .02); doc.setFontSize(z); }
      ctext(T0, x, yy, cs, al);
    };
    const val = (x, yy, t, sz = 10, al = "left", st = "normal") => { font(F.body, st, sz, INKD); doc.text(C(t), x, yy, {align:al}); };
    const fit = (t, w, sz, f = F.body, st = "normal") => { doc.setFont(f, st); let z = sz; doc.setFontSize(z); while (z > 6 && doc.getTextWidth(C(t)) > w) { z -= .3; doc.setFontSize(z); } return z; };
    const cell = (x, yy, w, h, l, v) => { pan(x, yy, w, h); lab(x + 2, yy + 3.6, l); if (v) { const z = fit(v, w - 4, 10); val(x + 2, yy + h - 2.6, v, z); } };
    const rules = (x, yy, w, h, step = 6) => { doc.setDrawColor(...RUL); doc.setLineWidth(.2); for (let ly = yy + step; ly < yy + h - 1; ly += step) doc.line(x + 2, ly, x + w - 2, ly); };
    const csq = (x, yy, s = 3.4) => { doc.setDrawColor(...VIO); doc.setLineWidth(.3); doc.setFillColor(255, 255, 255); doc.rect(x, yy, s, s, "FD"); };
    const cci = (x, yy, r = 1.7) => { doc.setDrawColor(...VIO); doc.setLineWidth(.3); doc.setFillColor(255, 255, 255); doc.circle(x, yy, r, "FD"); };
    const clsN = clNm(S.c), spN = spNm(S.sp), bgN = bgNm(bg0);

    /* ---------- Page 1 : la fiche ---------- */
    sheetPage(); const FP = doc.getNumberOfPages(); SEC.push(["fiche", "La fiche du personnage", FP]);
    // Portrait
    pan(X1 - 46, 14, 46, 56, "Portrait");
    { const Fc = imgGet("face"); if (Fc) try { const pr = doc.getImageProperties(Fc), bx = X1 - 44.5, by = 21.5, bw = 43, bh = 47, sc = Math.max(bw / pr.width, bh / pr.height), iw = pr.width * sc, ih = pr.height * sc;
      doc.saveGraphicsState(); doc.roundedRect(bx, by, bw, bh, 1.2, 1.2, null); doc.clip(); doc.discardPath(); doc.addImage(Fc, "JPEG", bx + (bw - iw) / 2, by + (bh - ih) * .25, iw, ih); doc.restoreGraphicsState(); } catch (e) {} }
    // Nom, joueur
    { const z = fit(heroName(), XW - 52, 22, F.deco); font(F.deco, "normal", z, VIO); doc.text(C(heroName()), X0, 23); }
    lab(X0, 29, "Nom du personnage"); if (player) { font(F.body, "italic", 10, MUTD); doc.text(C((isFem() ? "jouée par " : "joué par ") + player), X0 + 40, 29); }
    const hw = XW - 50;
    cell(X0, 33, hw * .36 - 1.5, 15, "Espèce", spN + (S.lin ? " · " + S.lin : ""));
    cell(X0 + hw * .36, 33, hw * .34 - 1.5, 15, "Classe(s)", clsN ? clsN + " 1" : "");
    cell(X0 + hw * .70, 33, hw * .30, 15, "Historique", bgN);
    cell(X0, 50, 22, 18, "Niveau", ""); lab(X0 + 20, 66, "base 1", 5.4, "right");
    cell(X0 + 24, 50, hw - 24 - 54, 18, "Points d'expérience", "");
    cell(X0 + hw - 52, 50, 25, 18, "Catégorie", full ? S.size : "");
    cell(X0 + hw - 25, 50, 25, 18, "Genre, taille", [genreTxt(), txt("taille")].filter(Boolean).join(", "));

    // Colonne 1 : caractéristiques
    const yA = 74, cA = 31, hA = 28.5;
    S.abil.forEach((a, i) => {
      const yy = yA + i * (hA + 2);
      pan(X0, yy, cA, hA); font(F.rub, "normal", 6.8, VIO); doc.text(C(a.n.toUpperCase()), X0 + cA / 2, yy + 4.6, {align:"center"});
      doc.setDrawColor(...RUL); doc.setLineWidth(.25); doc.roundedRect(X0 + 5, yy + 6.2, cA - 10, 10.6, 1.5, 1.5);
      lab(X0 + cA / 2, yy + 19.2, `base ${a.v}`, 5.2, "center");
      font(F.body, "normal", 12, VIO); doc.text("+", X0 + cA / 2 - 10, yy + 25.5, {align:"center"});
      doc.setDrawColor(...VIO); doc.setLineWidth(.3); doc.setFillColor(255, 255, 255); doc.roundedRect(X0 + cA / 2 - 7.5, yy + 20.6, 10.5, 6.2, 1.2, 1.2, "FD");
      lab(X0 + cA - 1.6, yy + 25, "base " + mod(a.v), 5, "right");
    });

    // Colonne 2 : maîtrise, inspiration, sauvegardes, compétences
    const xB = X0 + cA + 3, wB = 60;
    const pPer = S.skills ? S.skills.find(k => k.n === "Perception") : null;
    cell(xB, yA, 16, 14, "Maîtrise", ""); lab(xB + 14, yA + 12, "base +2", 5.2, "right");
    cell(xB + 18, yA, 20, 14, "Inspiration", "");
    pan(xB + 40, yA, 20, 14); lab(xB + 42, yA + 3.6, "Perception"); lab(xB + 42, yA + 6.4, "passive"); if (full && pPer) lab(xB + 58, yA + 12, "base " + (10 + pPer.m), 5.2, "right");
    const ySv = yA + 17; pan(xB, ySv, wB, 45, "Jets de sauvegarde");
    ABIL.forEach((n, i) => { const yy = ySv + 11 + i * 5.8, sv = S.saves ? S.saves[i] : null; csq(xB + 3, yy - 3, 3); if (sv && sv.p) { doc.setFillColor(...VIO); doc.rect(xB + 3.7, yy - 2.3, 1.6, 1.6, "F"); } val(xB + 8.5, yy, n, 9.2); if (sv) lab(xB + wB - 16, yy, "base " + sgn(sv.m), 5.4, "right"); doc.setDrawColor(...RUL); doc.line(xB + wB - 14, yy + .6, xB + wB - 3, yy + .6); });
    const ySk = ySv + 48, hSk = yA + 6 * (hA + 2) - 2 - ySk; pan(xB, ySk, wB, hSk, "Compétences");
    S.skills.forEach((k, i) => { const yy = ySk + 11 + i * 5.75; csq(xB + 3, yy - 3, 3); if (k.p) { doc.setFillColor(...VIO); doc.rect(xB + 3.7, yy - 2.3, 1.6, 1.6, "F"); } if (k.e) { csq(xB + 7, yy - 3, 3); doc.setFillColor(...VIO); doc.rect(xB + 7.7, yy - 2.3, 1.6, 1.6, "F"); } const room = wB - 41.5, zN = fit(k.n, room, 8.6); val(xB + 11.5, yy, `${k.n}`, zN); const nw = doc.getTextWidth(C(k.n)); if (nw + 6 <= room + 2) lab(xB + 11.5 + nw + 1.2, yy, k.a.slice(0, 3), 4.8); lab(xB + wB - 16, yy, "base " + sgn(k.m), 5.2, "right"); doc.setDrawColor(...RUL); doc.line(xB + wB - 14, yy + .6, xB + wB - 3, yy + .6); });
    lab(xB + 3, ySk + hSk - 1.8, "coché : maîtrise · deux : expertise", 4.8);

    // Colonne 3 : combat
    const xC = xB + wB + 3, wC = X1 - xC;
    const c3 = (wC - 4) / 3;
    [["Armure (CA)", full ? "base " + S.ac : ""], ["Initiative", full ? "base " + sgn(S.init) : ""], ["Vitesse", full ? "base " + S.speed : ""]].forEach(([l, b], i) => { const x = xC + i * (c3 + 2); pan(x, yA, c3, 20); lab(x + c3 / 2, yA + 4, l, 6, "center"); if (b) lab(x + c3 / 2, yA + 18, b, 5.4, "center"); });
    const yHP = yA + 23; pan(xC, yHP, wC, 34, "Points de vie");
    lab(xC + 3, yHP + 11, "Maximum"); if (full) lab(xC + 26, yHP + 11, "base " + S.hp, 5.4); doc.setDrawColor(...RUL); doc.line(xC + 40, yHP + 11.5, xC + wC - 3, yHP + 11.5);
    lab(xC + 3, yHP + 18, "Actuels"); doc.setDrawColor(...RUL); doc.roundedRect(xC + 3, yHP + 19.5, wC * .62 - 4, 12, 1.2, 1.2);
    lab(xC + wC * .62 + 1, yHP + 18, "Temporaires"); doc.roundedRect(xC + wC * .62 + 1, yHP + 19.5, wC * .38 - 4, 12, 1.2, 1.2);
    const yHD = yHP + 37; pan(xC, yHD, wC / 2 - 1, 24, "Repos"); lab(xC + 3, yHD + 11, "Court : la moitié des PV"); lab(xC + 3, yHD + 19, "Long : tous les PV");
    pan(xC + wC / 2 + 1, yHD, wC / 2 - 1, 24, "Contre la mort"); lab(xC + wC / 2 + 3, yHD + 12, "Réussites"); lab(xC + wC / 2 + 3, yHD + 19.5, "Échecs"); for (let j = 0; j < 3; j++) { cci(xC + wC - 17 + j * 5.5, yHD + 11); cci(xC + wC - 17 + j * 5.5, yHD + 18.5); }
    const yAt = yHD + 27, hAt = 56; pan(xC, yAt, wC, hAt, "Attaques et sorts offensifs");
    lab(xC + 3, yAt + 10.5, "Arme"); lab(xC + wC * .46, yAt + 10.5, "Touch."); lab(xC + wC * .63, yAt + 10.5, "Dégâts, type");
    const atk = (S.attacks || []).slice(0, 6);
    for (let r = 0; r < 6; r++) { const yy = yAt + 17 + r * 6.4; doc.setDrawColor(...RUL); doc.line(xC + 2, yy + 1.2, xC + wC - 2, yy + 1.2); const a = atk[r]; if (a) { val(xC + 3, yy, a.n, fit(a.n, wC * .45 - 3, 8.6)); if (a.b !== "—") val(xC + wC * .47, yy, a.b, 8.6); const dd = a.b === "—" ? a.d : a.d + (a.ma ? " · botte" : ""); val(xC + wC * .63, yy, dd, fit(dd, wC * .37 - 3, 8)); } }
    const yPr = yAt + hAt + 3, hPr = yA + 6 * (hA + 2) - 2 - yPr; pan(xC, yPr, wC, hPr, "Maîtrises et langues");
    let ty = yPr + 11; const pl = (l, v) => { if (!v) return; lab(xC + 3, ty, l, 5.6); ty += 3.6; font(F.body, "normal", 8.4, INKD); doc.splitTextToSize(C(v), wC - 6).forEach(s0 => { doc.text(s0, xC + 3, ty); ty += 3.7; }); ty += 1; };
    if (full) { pl("Armures", S.arm); pl("Outils", S.tool); pl("Langues", S.langs); }
    rules(xC, ty - 3, wC, yPr + hPr - ty + 2, 5.5);

    // Bandeau bas : états
    const yEt = yA + 6 * (hA + 2) + 1; pan(X0, yEt, XW, 281 - yEt, "États, épuisement, effets en cours"); rules(X0, yEt + 4, XW, 281 - yEt - 4, 6);

    /* ---------- Page 2 : capacités et équipement ---------- */
    sheetPage();
    const wL = XW * .5 - 1.5, xR = X0 + wL + 3, wR = X1 - xR;
    pan(X0, 14, wL, 269, "Capacités, traits et dons");
    ty = 25; const fl = (l, v) => { if (!v) return; font(F.rub, "normal", 7.2, VIO); doc.text(C(l), X0 + 3, ty); ty += 4; font(F.body, "normal", 8.8, INKD); doc.splitTextToSize(C(v), wL - 6).forEach(s0 => { doc.text(s0, X0 + 3, ty); ty += 3.9; }); ty += 2; };
    if (full) { fl(`${clsN}, niveau 1`, CLASSES[S.c].l1.join(" ; ")); fl("Don d'origine", S.feat + (S.sp === "hum" ? " ; un don d'origine d'humain, à choisir avec le Maître du Jeu" : "")); fl(spN + (S.lin ? " — " + S.lin : ""), SPECIES[S.sp].t.join(" ; ") + (S.linSp && S.linSp.length ? " ; sorts de lignage : " + S.linSp.join(", ") : "")); if (S.mi) { const ML = SPELLS[miCls()]; fl("Sorts du don", (S.mi.c.length ? S.mi.c.join(", ") : "2 à choisir parmi " + ML.c.join(", ")) + " (mineurs) ; " + (S.mi.l.length ? S.mi.l.join(", ") : "1 à choisir parmi " + ML.l.join(", ")) + " (niveau 1, une fois par repos long sans emplacement)"); } if (S.c === "occ") fl("Manifestation occulte", S.invoc ? S.invoc[0] + " : " + S.invoc[1] : "1 à choisir parmi " + INVOC.map(x => x[0]).join(", ")); }
    lab(X0 + 3, ty + 2, "Gagnés en jeu"); rules(X0, ty + 1, wL, 283 - ty - 1, 6.2);
    // Équipement
    const hEq = 168; pan(xR, 14, wR, hEq, "Équipement");
    lab(xR + 3, 24, "Objet"); lab(xR + wR - 22, 24, "Qté", 6.4, "center"); lab(xR + wR - 9, 24, "Poids", 6.4, "center");
    const items = full && S.eq ? S.eq.split(/,\s*|;\s*| et (?=\d)/).map(s0 => s0.trim()).filter(Boolean).filter(t0 => !/^bourse/.test(t0)) : [];
    if (full) items.push("Objet personnel (remis par le Maître du Jeu) :");
    const WT = [[/carquois de 20 fl|aljava com 20 fl/i,1],[/étui de 20 carreaux|estojo com 20 virotes/i,1.25],[/^dague|^adaga/i,.5],[/arc court|arco curto/i,1],[/arc long|arco longo/i,1],[/masse d'armes|^maça/i,2],[/maillet d'armes|malho/i,5],[/arbalète légère|besta leve/i,2.5],[/arbalète lourde|besta pesada/i,9],[/arbalète de poing|besta de mão/i,1.5],[/bâton|bordão/i,2],[/gourdin|clava/i,1],[/lance|lança/i,1.5],[/javeline|azagaia/i,1],[/hachette|machadinha/i,1],[/faucille|foice/i,1],[/épée courte|espada curta/i,1],[/rapière|rapieira/i,1],[/cimeterre|cimitarra/i,1.5],[/épée longue|espada longa/i,1.5],[/épée à deux mains|espada grande/i,3],[/hache d'armes|machado de batalha/i,2],[/hache à deux mains|machado grande/i,3.5],[/marteau de guerre|martelo de guerra/i,2.5],[/morgenstern/i,2],[/fléau|mangual/i,1],[/hallebarde|alabarda/i,3],[/chemise de mailles|camisão de malha/i,10],[/cotte de mailles|cota de malha/i,27.5],[/armure de cuir clouté|couro batido/i,6.5],[/armure de cuir|armadura de couro/i,5],[/cuirasse|peitoral/i,10],[/bouclier|escudo/i,3],[/^robe|^túnica/i,2],[/vêtements|roupas/i,2],[/sac à dos|mochila/i,2.5],[/besace|bolsa a tiracolo/i,.5],[/potions? de guérison|poç(ão|ões) de cura/i,.25]];
    const EST = [[/bottes|botas/i,1],[/gants|gantelets|mitaines|luvas|manoplas|mitenes/i,.5]];
    const kgf = x => String(Math.round(x * 100) / 100).replace(".", ",");
    let tot = 0, anyEst = false;
    const wOf = t => { const q = parseInt(t, 10) || 1; for (const [re, w] of WT) if (re.test(t)) return [q, w * q, false]; for (const [re, w] of EST) if (re.test(t)) return [q, w * q, true]; return [q, null, false]; };
    for (let r = 0, yy = 30.5; yy < 14 + hEq - (full ? 9 : 3); r++, yy += 6) { doc.setDrawColor(...RUL); doc.line(xR + 2, yy + 1.4, xR + wR - 2, yy + 1.4); if (items[r]) { val(xR + 3, yy, items[r], fit(items[r], wR - 32, 8.6)); if (full && !/^Objet personnel/.test(items[r])) { const [q, w, e] = wOf(items[r]); val(xR + wR - 22, yy, String(q), 8.6, "center"); if (w != null) { tot += w; anyEst = anyEst || e; val(xR + wR - 9, yy, (e ? "~" : "") + kgf(w), 8, "center"); } } } }
    if (full) { const fo = S.abil[0].v, kg = x => String(Math.round(x * 10) / 10).replace(".", ","); lab(xR + 3, 14 + hEq - 3.2, `Porté : ${anyEst ? "env. " : ""}${kgf(tot)} kg · charge max : ${kg(fo * 7.5)} kg · soulever : ${kg(fo * 15)} kg`, 5.8); }
    doc.setDrawColor(...RUL); doc.line(xR + wR - 28, 26, xR + wR - 28, 14 + hEq - (full ? 8 : 2)); doc.line(xR + wR - 16, 26, xR + wR - 16, 14 + hEq - (full ? 8 : 2));
    const yBo = 14 + hEq + 3; pan(xR, yBo, wR, 34, "Bourse"); lab(xR + 3, yBo + 10, full && S.purse != null ? `Reste après achats : ${S.purse} po (sur 150)` : "Pièces d'or", 6.4); doc.setDrawColor(...RUL); doc.roundedRect(xR + 3, yBo + 12, wR - 6, 19.5, 1.2, 1.2);
    for (let k = 1; k < 4; k++) doc.line(xR + 5, yBo + 12 + k * 4.9, xR + wR - 5, yBo + 12 + k * 4.9);
    const yHa = yBo + 37; pan(xR, yHa, wR, 283 - yHa, "Objets harmonisés (3 au plus)");
    for (let j = 0; j < 3; j++) { const yy = yHa + 13 + j * ((283 - yHa - 14) / 3); cci(xR + 5, yy - 1.3, 1.6); doc.setDrawColor(...RUL); doc.line(xR + 9, yy, xR + wR - 3, yy); doc.line(xR + 9, yy + 6, xR + wR - 3, yy + 6); }

    /* ---------- Page 3 : magie ---------- */
    sheetPage();
    font(F.deco, "normal", 15, VIO); doc.text("Magie", X0, 22); font(F.body, "italic", 9, MUTD); doc.text(C(S.spell ? "Ton personnage lance des sorts dès le niveau 1." : "Pour le jour où ton personnage apprendra la magie : multiclassage, don, objet."), X1, 22, {align:"right"});
    const c4 = (XW - 9) / 4;
    [["Classe d'incantation", S.spell ? clsN : ""], ["Caractéristique", S.spell ? S.spell.a : ""], ["DD des sauvegardes", S.spell ? "base " + S.spell.dd : ""], ["Attaque de sort", S.spell ? "base " + S.spell.at : ""]].forEach(([l, v], i) => cell(X0 + i * (c4 + 3), 27, c4, 15, l, v));
    pan(X0, 45, XW, 40, "Emplacements de sorts");
    { const lw = 20, cw = (XW - 4 - lw) / 9, x0 = X0 + 2 + lw;
      lab(X0 + 4, 64.8, "Total"); lab(X0 + 4, 76.3, "Utilisés");
      doc.setDrawColor(...RUL); doc.setLineWidth(.2); doc.line(X0 + 2, 57, X1 - 2, 57);
      for (let lv = 1; lv <= 9; lv++) {
        const x = x0 + (lv - 1) * cw, cx = x + cw / 2;
        if (lv > 1) { doc.setDrawColor(...RUL); doc.line(x, 50, x, 83); }
        font(F.rub, "bold", 8.5, VIO); doc.text(`Niv. ${lv}`, cx, 55, {align:"center"});
        doc.setDrawColor(...RUL); doc.setLineWidth(.25); doc.roundedRect(cx - 6, 59.5, 12, 8, 1, 1);
        doc.roundedRect(cx - 6, 71, 12, 8, 1, 1);
      }
    }
    if (S.spell && S.spell.sl) lab(X0 + 4, 83.2, `niv. 1 au départ : ${S.spell.sl}`, 5);
    lab(X1 - 4, 83.2, "Coche « Prép. » pour chaque sort préparé. Les sorts mineurs sont toujours prêts.", 5, "right");
    const sp0 = (S.spells ? (S.spells.c || []).map(n => ["0", n]).concat((S.spells.l || []).map(n => ["1", n])) : []).concat((S.linSp || []).map(n => ["0", n + " (lignage)"]), S.mi ? S.mi.c.map(n => ["0", n + " (don)"]).concat(S.mi.l.map(n => ["1", n + " (don, 1/repos long)"])) : []);
    const wS = XW / 2 - 1.5;
    [0, 1].forEach(k => {
      const x = X0 + k * (wS + 3); pan(x, 88, wS, 195, k ? "Sorts (suite)" : "Sorts connus et préparés");
      lab(x + 3, 98, "Niv."); lab(x + 12, 98, "Sort"); lab(x + wS - 3, 98, "Prép.", 6.4, "right");
      for (let r = 0, yy = 104.5; yy < 280; r++, yy += 6) { doc.setDrawColor(...RUL); doc.line(x + 2, yy + 1.4, x + wS - 2, yy + 1.4); csq(x + wS - 7, yy - 2.6, 3); const sv = k === 0 ? sp0[r] : null; if (sv) { val(x + 4, yy, sv[0] === "0" ? "min." : sv[0], 8); val(x + 12, yy, sv[1], fit(sv[1], wS - 24, 8.8)); } }
    });

    /* ---------- Page 4 : progression ---------- */
    sheetPage();
    font(F.deco, "normal", 15, VIO); doc.text("Progression", X0, 22); font(F.body, "italic", 9, MUTD); doc.text(C("Une ligne par niveau : ce que ton personnage gagne en grandissant."), X1, 22, {align:"right"});
    const XP = [0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000, 85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000];
    pan(X0, 27, XW, 256);
    const cols = [[X0 + 3, "Niv."], [X0 + 13, "XP requis"], [X0 + 32.5, "Maît."], [X0 + 47.5, "PV max"], [X0 + 63, "Capacités, dons, sorts gagnés"]];
    cols.forEach(([x, t]) => lab(x, 33.5, t));
    for (let lv = 1; lv <= 20; lv++) {
      const yy = 41 + (lv - 1) * 12.1; doc.setDrawColor(...RUL); doc.setLineWidth(.2); doc.line(X0 + 2, yy + 6.4, X1 - 2, yy + 6.4);
      font(F.rub, "bold", 10, VIO); doc.text(String(lv), X0 + 6, yy + 1.5, {align:"center"});
      val(X0 + 13, yy + 1.5, String(XP[lv - 1]).replace(/\B(?=(\d{3})+(?!\d))/g, " "), 8.6); val(X0 + 33, yy + 1.5, "+" + (2 + Math.floor((lv - 1) / 4)), 8.6);
      if (lv === 1 && full) { val(X0 + 48, yy + 1.5, String(S.hp), 8.6); const t1 = CLASSES[S.c].l1.join(" ; "); font(F.body, "normal", 7.6, INKD); doc.splitTextToSize(C(t1), X1 - X0 - 66).slice(0, 2).forEach((s0, i) => doc.text(s0, X0 + 63, yy + 1.5 + i * 3.3)); }
    }
    [X0 + 11, X0 + 31, X0 + 46, X0 + 61].forEach(x => { doc.setDrawColor(...RUL); doc.line(x, 30, x, 281); });

    /* ---------- Page 5 : portrait et histoire ---------- */
    sheetPage();
    font(F.deco, "normal", 15, VIO); doc.text("Portrait et histoire", X0, 22);
    ty = 28;
    { const B = bref(false); font(F.body, "normal", 10.2, INKD); const ls = doc.splitTextToSize(C(B.t), XW - 8), hb = 12 + ls.length * 4.6 + (B.st ? 6 : 0);
      pan(X0, ty, XW, hb, "En bref"); font(F.body, "normal", 10.2, INKD); ls.forEach((l, i) => doc.text(l, X0 + 4, ty + 11 + i * 4.6)); if (B.st) { font(F.rub, "normal", 7.5, GLD); doc.text(C(B.st), X0 + 4, ty + hb - 3); } ty += hb + 7; }
    const secs = portrait().filter(([t]) => !t.startsWith("Qui est"));
    const wP = XW;
    const brk = need0 => { if (ty + need0 > 280) { sheetPage(); font(F.deco, "normal", 15, VIO); doc.text("Portrait et histoire (suite)", X0, 22); ty = 30; } };
    secs.forEach(([t, lines]) => {
      brk(12);
      font(F.rub, "normal", 7.6, VIO); doc.text(C(t.toUpperCase()), X0, ty, {charSpace:.5}); doc.setDrawColor(...GLD); doc.setLineWidth(.3); doc.line(X0, ty + 1.3, X1, ty + 1.3); ty += 5.5;
      lines.forEach(l => doc.splitTextToSize(C(l), wP).forEach(s0 => { brk(4.3); font(F.body, "normal", 9.6, INKD); doc.text(s0, X0, ty); ty += 4.3; })); ty += 3;
    });
    if (txt("secret")) { brk(12); font(F.rub, "normal", 7.6, RED); doc.text("SECRET, POUR LE MAÎTRE DU JEU SEULEMENT", X0, ty, {charSpace:.5}); ty += 5; doc.splitTextToSize(C(txt("secret")), wP).forEach(s0 => { brk(4.3); font(F.body, "italic", 9.6, INKD); doc.text(s0, X0, ty); ty += 4.3; }); ty += 3; }
    brk(45); pan(X0, ty, XW, 283 - ty, "Ce que l'aventure a changé"); rules(X0, ty + 4, XW, 283 - ty - 4, 6.5);

    /* ---------- Page 6 : relations et quêtes ---------- */
    sheetPage();
    font(F.deco, "normal", 15, VIO); doc.text("Relations et quêtes", X0, 22);
    const tbl = (yy, h, t, hd, ws) => { pan(X0, yy, XW, h, t); let x = X0 + 3; hd.forEach((c, i) => { lab(x, yy + 10.5, c); x += ws[i] * XW; }); x = X0; ws.slice(0, -1).forEach(w0 => { x += w0 * XW; doc.setDrawColor(...RUL); doc.line(x - 1, yy + 7, x - 1, yy + h - 2); }); rules(X0, yy + 12, XW, h - 12, 6.3); };
    tbl(27, 92, "Alliés et contacts", ["Nom", "Qui est-ce", "Où le trouver", "Ce qu'on se doit"], [.24, .26, .22, .28]);
    tbl(122, 56, "Rivaux et ennemis", ["Nom", "Pourquoi", "Où", "Danger"], [.24, .36, .22, .18]);
    tbl(181, 102, "Quêtes et pistes en cours", ["Quête ou piste", "Donnée par", "Où en est-on"], [.42, .22, .36]);


    /* ---------- Notes : deux pages au moins ---------- */
    const NP = doc.getNumberOfPages() + 1; SEC.push(["journal", "Journal", NP]);
    for (let p = 0; p < 2; p++) {
      doc.addPage(); doc.setFillColor(...PAPER); doc.rect(0, 0, W, H, "F");
      doc.setDrawColor(...GOLD); doc.setLineWidth(.6); doc.rect(7, 7, W - 14, H - 14); doc.setLineWidth(.2); doc.rect(9, 9, W - 18, H - 18);
      y = M + 8; font(F.deco, "normal", 18, VIOD); doc.text(C("Journal"), W / 2, y, {align:"center"}); y += 4; sepAt(y, 60); y += 16;
      doc.setDrawColor(...RULE); doc.setLineWidth(.25);
      while (y < H - M - 8) { doc.line(M, y, W - M, y); y += 8.5; }
    }

    /* ---------- Quatrième de couverture ---------- */
    bwOff(); doc.addPage(); doc.setFillColor(...BG); doc.rect(0, 0, W, H, "F");
    if (logo) try { doc.addImage(logo, "PNG", (W - 52) / 2, H - 34 - 35, 52, 35); } catch (e) {}

    bwOn();
    /* ---------- Index ---------- */
    doc.setPage(IDX); y = M + 18;
    font(F.deco, "normal", 22, GOLDS); doc.text("Sommaire", W / 2, y, {align:"center"}); y += 5; sepAt(y, 70); y += 20;
    SEC.forEach(([k, t, pg]) => {
      icon(k, M + 6, y - 9, 13);
      font(F.rub, "normal", 13, GOLDS); doc.text(C(t), M + 23, y);
      const tw = doc.getTextWidth(C(t)); font(F.rub, "bold", 13, GOLD); doc.text(String(pg), W - M - 8, y, {align:"right"});
      doc.setDrawColor(...LINE); doc.setLineWidth(.25); doc.setLineDashPattern([.6, 1.6], 0); doc.line(M + 25 + tw, y - 1, W - M - 16, y - 1); doc.setLineDashPattern([], 0);
      y += 19;
    });
    y = H - M - (player ? 52 : 40); sepAt(y, 60); y += 18;
    font(F.body, "italic", 11.5, MUT); doc.text(C("Campagne de Mi-Hiver · Sam'Areth, 1370 CV"), W / 2, y, {align:"center"}); y += 7;
    doc.text(C("Campagne familiale, Noël 2026"), W / 2, y, {align:"center"});
    if (player) { y += 12; font(F.body, "italic", 13, GOLDS); doc.text(C(heroName() + (isFem() ? ", jouée par " : ", joué par ") + player), W / 2, y, {align:"center"}); }

    const n = doc.getNumberOfPages();
    for (let i = 2; i <= n - 1; i++) {
      doc.setPage(i); const sc = SEC.filter(x => x[2] <= i).pop();
      const ft = C(`${sc ? sc[1] + "  ·  " : ""}${heroName()}  ·  ${i}/${n}`);
      font(F.body, "italic", 8.5, MUT); const fw = doc.getTextWidth(ft), tot = fw + (sc ? 7.5 : 0), x0 = W / 2 - tot / 2;
      if (sc) icon(sc[0], x0, H - 16, 6); doc.text(ft, x0 + (sc ? 7.5 : 0), H - 11.5);
    }
    const fn = clean(heroName()).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w-]+/g, "-").replace(/^-|-$/g, "") || "heros";
    doc.save(`cahier-${fn}.pdf`);
    toast("Cahier téléchargé");
  } catch (e) {
    console.error(e);
    toast("Échec : vérifie la connexion et réessaie");
  } finally { btn.disabled = false; btn.textContent = "Télécharger le cahier (PDF)"; }
}
on("#btnPdf", "click", makePdf);


/* ---------- Bandeaux ---------- */
const bands = [...document.querySelectorAll("details.band")];
function openSection(id, scroll = true) {
  const d = document.querySelector(`#${CSS.escape(id)} details.band`);
  if (!d) return false;
  bands.forEach(b => { if (b !== d) b.open = false; });
  d.open = true;
  if (scroll) requestAnimationFrame(() => d.scrollIntoView({block:"start"}));
  return true;
}
bands.forEach(d => d.addEventListener("toggle", () => {
  if (d.open) bands.forEach(b => { if (b !== d && b.open) b.open = false; });
}));
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute("href").slice(1);
  if (id === "accueil" || id === "intro") return;
  if (openSection(id)) { e.preventDefault(); history.replaceState(null, "", "#" + id); }
});
if (location.hash.length > 1) openSection(location.hash.slice(1));
addEventListener("hashchange", () => { if (location.hash.length > 1) openSection(location.hash.slice(1)); });

/* ---------- Lettrines ---------- */
document.querySelectorAll(".band-body > .intro:first-child, .band-body > .ch-banner + .intro, .city-lede").forEach(p => {
  const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) {
    const m = n.nodeValue.match(/^(\s*)([A-Za-zÀ-ÖØ-öø-ÿ])/);
    if (!m) { if (n.nodeValue.trim()) break; continue; }
    const sp = document.createElement("span"); sp.className = "lettrine"; const b = document.createElement("b"); b.textContent = m[2]; sp.append(b);
    n.nodeValue = n.nodeValue.slice(m[0].length); n.parentNode.insertBefore(sp, n); break;
  }
});

/* ---------- Nav highlight ---------- */
const links = [...document.querySelectorAll("nav.top a")];
if (links.length) {
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  links.forEach(a => a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + e.target.id)));
  const cur = links.find(a => a.getAttribute("href") === "#" + e.target.id), ul = document.querySelector("nav.top ul");
  if (cur && ul.scrollWidth > ul.clientWidth) ul.scrollTo({left:cur.offsetLeft - ul.clientWidth / 2 + cur.clientWidth / 2});
}), {rootMargin:"-40% 0px -55% 0px"});
document.querySelectorAll("header.hero, main section").forEach(s => io.observe(s));
}

if ($("#reperesGrid")) renderReperes();
if ($("#comp")) renderComp("especes");
if ($("#quiz")) { renderQuiz(); renderResults(); renderStats(); renderChoices(); refreshSummary(); }
if ($("#savoirGrid")) renderSavoir();
})();

/* ---------- Navigation : en haut de page, puis flottante pendant le défilement seulement ---------- */
(() => {
  const dock = document.querySelector(".dock"); if (!dock) return;
  const slot = dock.parentElement, root = document.documentElement;
  const btn = dock.querySelector(".dock-ch"), sh = document.getElementById("chsheet");
  let hideT = 0;
  const fixSlot = () => { if (!dock.classList.contains("floating")) slot.style.height = ""; else return; slot.style.height = dock.offsetHeight + "px"; };
  const tbh = () => root.style.setProperty("--tbh", dock.classList.contains("floating") && dock.classList.contains("show") ? (dock.offsetHeight + 18) + "px" : "8px");
  const busy = () => (sh && !sh.hidden) || dock.matches(":hover") || dock.contains(document.activeElement);
  const hide = () => { if (busy()) { hideT = setTimeout(hide, 900); return; } dock.classList.remove("show"); tbh(); };
  const onScroll = () => {
    const floating = slot.getBoundingClientRect().bottom < 0;
    if (floating && !dock.classList.contains("floating")) { slot.style.height = slot.offsetHeight + "px"; dock.classList.add("floating"); }
    if (!floating && dock.classList.contains("floating")) { dock.classList.remove("floating", "show"); slot.style.height = ""; }
    if (floating) { dock.classList.add("show"); clearTimeout(hideT); hideT = setTimeout(hide, 1600); }
    tbh();
  };
  addEventListener("scroll", onScroll, {passive:true}); addEventListener("resize", () => { slot.style.height = ""; onScroll(); }); onScroll();
  if (!btn || !sh) return;
  const place = () => root.style.setProperty("--dockb", Math.round(dock.getBoundingClientRect().bottom) + "px");
  const close = () => { sh.hidden = true; btn.setAttribute("aria-expanded", "false"); clearTimeout(hideT); if (dock.classList.contains("floating")) hideT = setTimeout(hide, 1600); };
  const open = () => { place(); sh.hidden = false; btn.setAttribute("aria-expanded", "true"); clearTimeout(hideT); const a = sh.querySelector('[aria-current="true"]') || sh.querySelector("a"); if (a) a.focus({preventScroll:true}); };
  btn.addEventListener("click", e => { e.stopPropagation(); sh.hidden ? open() : close(); });
  document.addEventListener("click", e => { if (!sh.hidden && !sh.contains(e.target) && e.target !== btn) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !sh.hidden) { close(); btn.focus(); } });
  addEventListener("scroll", () => { if (!sh.hidden) place(); }, {passive:true});
  const L = [...sh.querySelectorAll("a")], cur = btn.querySelector(".dc-cur");
  L.forEach(a => a.addEventListener("click", () => setTimeout(close, 0)));
  const secs = L.map(a => document.getElementById(a.dataset.sec)).filter(Boolean);
  const mark = id => L.forEach(a => { const on = a.dataset.sec === id; a.setAttribute("aria-current", String(on)); if (on && cur) cur.textContent = a.querySelector("span").textContent; });
  const pick = () => { let c = secs[0]; secs.forEach(s => { if (s.getBoundingClientRect().top <= 140) c = s; }); if (c) mark(c.id); };
  addEventListener("scroll", () => { clearTimeout(pick.t); pick.t = setTimeout(pick, 60); }, {passive:true});
  document.querySelectorAll("details.band").forEach(d => d.addEventListener("toggle", () => setTimeout(pick, 50)));
  pick();
})();
/* ---------- Écran de chargement entre les pages ---------- */
(() => {
  const PAGES = {
    "index.html":{img:"img/chargement-1.webp", vol:"D&D Samaret", t:"Dits et à-dires du joueur"},
    "volume-1.html":{img:"img/chargement-3.webp", vol:"Premier Volume", t:"Les Règles du jeu"},
    "volume-2.html":{img:"img/chargement-1.webp", vol:"Deuxième Volume", t:"Le monde, tel que tu le connais"},
    "volume-3.html":{img:"img/chargement-2.webp", vol:"Troisième Volume", t:"Le Personnage : contextes et création"}};
  const ld = document.getElementById("loader"); if (!ld) return;
  const img = ld.querySelector(".ld-img");
  img.addEventListener("error", () => { img.hidden = true; });
  const fill = page => { const p = PAGES[page] || PAGES["index.html"]; img.hidden = false; if (!img.src.endsWith(p.img)) img.src = p.img; ld.querySelector(".ld-vol").textContent = p.vol; ld.querySelector(".ld-title").textContent = p.t; };
  const pageOf = url => { const f = url.pathname.split("/").pop(); return f === "" ? "index.html" : f; };
  const t0 = performance.now();
  const hide = () => setTimeout(() => ld.classList.remove("on"), Math.max(0, 650 - (performance.now() - t0)));
  if (document.readyState === "complete") hide(); else addEventListener("load", hide);
  setTimeout(() => ld.classList.remove("on"), 4000);
  addEventListener("pageshow", e => { if (e.persisted) ld.classList.remove("on"); });
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    const url = new URL(a.getAttribute("href"), location.href);
    if (url.origin !== location.origin || !(url.pathname.endsWith(".html") || url.pathname.endsWith("/"))) return;
    if (url.pathname === location.pathname) return;
    e.preventDefault();
    fill(pageOf(url)); ld.classList.add("on");
    setTimeout(() => { location.href = url.href; }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 420);
  });
})();

/* ---------- Langue : FR / PT, choix mémorisé ---------- */
(() => {
  const a = document.querySelector(".dock-lang"); if (!a) return;
  const here = (document.documentElement.lang || "fr").slice(0, 2);
  let pref = null; try { pref = localStorage.getItem("dnd-lang"); } catch (e) {}
  if (pref && pref !== here && pref === a.dataset.lang && !sessionStorage.getItem("dnd-lang-stay")) { location.replace(a.getAttribute("href") + location.hash); return; }
  a.addEventListener("click", ev => { try { localStorage.setItem("dnd-lang", a.dataset.lang); } catch (e) {} ev.preventDefault(); location.href = a.getAttribute("href") + location.hash; });
})();
