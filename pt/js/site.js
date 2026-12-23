(() => {
"use strict";
const A = "https://www.aidedd.org/regles-24/";
const CL = A + "classes/";
const ES = A + "origines-des-personnages/description-des-especes/";
const HI = A + "origines-des-personnages/description-des-historiques/";

const CLASSES = {
  bar:{n:"Bárbaro",d:"Guerreiro selvagem movido pela Fúria: bate mais forte e aguenta melhor. Simples, sólido, espetacular.",c:"Força",dv:12,l1:["Fúria: bônus de dano e resistência aos golpes","Defesa sem Armadura (10 + Destreza + Constituição)","Maestrias de arma"],sub:[["Caminho da Árvore do Mundo","barbare/#arbre-monde"],["Caminho do Berserker","barbare/#berserker"],["Caminho do Coração Selvagem","barbare/#coeur-sauvage"],["Caminho do Fanático","barbare/"]],u:"barbare/"},
  brd:{n:"Bardo",d:"Artista cuja música é magia: apoia os aliados, encanta, engana e sabe um pouco de tudo.",c:"Carisma",dv:8,l1:["Inspiração de Bardo: oferece um dado bônus a um aliado","Magias (encantamento, cura, ilusões)"],sub:[["Colégio da Dança","barde/#danse"],["Colégio do Conhecimento","barde/#savoir"],["Colégio do Glamour","barde/#seduction"],["Colégio da Bravura","barde/#vaillance"]],u:"barde/"},
  clr:{n:"Clérigo",d:"Servo de um deus: cura, protege e golpeia com luz divina. O pilar do grupo.",c:"Sabedoria",dv:8,l1:["Magias divinas preparadas todo dia","Ordem Divina: protetor ou taumaturgo"],sub:[["Domínio da Guerra","clerc/#guerre"],["Domínio da Luz","clerc/#lumière"],["Domínio da Trapaça","clerc/#ruse"],["Domínio da Vida","clerc/#vie"]],u:"clerc/"},
  dru:{n:"Druida",d:"Guardião da natureza: magias dos elementos e das feras, cura e, a partir do nível 2, assume forma animal.",c:"Sabedoria",dv:8,l1:["Magias da natureza preparadas todo dia","Druídico, a língua secreta dos druidas","Forma Selvagem no nível 2"],sub:[["Círculo das Estrelas","druide/"],["Círculo da Terra","druide/#terre"],["Círculo da Lua","druide/#lune"],["Círculo do Mar","druide/#mers"]],u:"druide/"},
  ens:{n:"Feiticeiro",d:"A magia corre no sangue dele: menos magias que um mago, mas a partir do nível 2 ele as distorce (mais longe, mais forte, duas de uma vez).",c:"Carisma",dv:6,l1:["Magias inatas, sem grimório","Feitiçaria Inata","Pontos de feitiçaria e metamagia no nível 2"],sub:[["Feitiçaria Aberrante","ensorceleur/"],["Feitiçaria Dracônica","ensorceleur/#draconique"],["Feitiçaria Mecânica","ensorceleur/"],["Magia Selvagem","ensorceleur/#sauvage"]],u:"ensorceleur/"},
  gue:{n:"Guerreiro",d:"Mestre das armas e das armaduras. O mais simples de jogar e o mais resistente: sempre tem uma resposta em combate.",c:"Força ou Destreza",dv:10,l1:["Estilo de Luta (arquearia, defesa, duelismo…)","Retomar o Fôlego: cura-se no meio do combate","Maestrias de arma"],sub:[["Campeão","guerrier/#champion"],["Cavaleiro Arcano","guerrier/#chevalier-occulte"],["Mestre de Batalha","guerrier/#maitre-guerre"],["Guerreiro Psíquico","guerrier/"]],u:"guerrier/"},
  mag:{n:"Mago",d:"Erudito das artes arcanas: a maior biblioteca de magias, registrada num grimório. Poderoso, mas frágil.",c:"Inteligência",dv:6,l1:["Grimório: nele se acrescentam as magias encontradas","Adepto de Rituais","Recuperação Arcana"],sub:[["Abjurador","magicien/#abjurateur"],["Adivinho","magicien/#devin"],["Evocador","magicien/#evocateur"],["Ilusionista","magicien/#illusionniste"]],u:"magicien/"},
  moi:{n:"Monge",d:"Artista marcial: golpes rápidos desarmados, grande mobilidade e, a partir do nível 2, técnicas de foco.",c:"Destreza e Sabedoria",dv:8,l1:["Artes Marciais: golpe desarmado como ação bônus","Defesa sem Armadura (10 + Destreza + Sabedoria)"],sub:[["Credo dos Elementos","moine/#element"],["Credo da Misericórdia","moine/"],["Credo da Sombra","moine/#ombre"],["Credo da Mão Aberta","moine/#paume"]],u:"moine/"},
  occ:{n:"Bruxo",d:"Fez um pacto com uma entidade. Poucos espaços de magia, mas que voltam rápido, e dons estranhos permanentes.",c:"Carisma",dv:8,l1:["Magia de Pacto: poucas magias, recarregadas no descanso curto","Invocações: poderes permanentes à escolha"],sub:[["Patrono Arquifada","occultiste/#archifee"],["Patrono Celestial","occultiste/#celeste"],["Patrono Corruptor","occultiste/#fielon"],["Patrono Grande Antigo","occultiste/#grand-ancien"]],u:"occultiste/"},
  pal:{n:"Paladino",d:"Cavaleiro ligado por um juramento: armadura pesada, cura pela imposição das mãos, golpes divinos. O herói da linha de frente.",c:"Força e Carisma",dv:10,l1:["Cura pelas Mãos: uma reserva de 5 PV de cura","Magias divinas","Maestrias de arma"],sub:[["Juramento dos Anciões","paladin/#anciens"],["Juramento de Devoção","paladin/#devotion"],["Juramento de Glória","paladin/#gloire"],["Juramento de Vingança","paladin/#vengeance"]],u:"paladin/"},
  rod:{n:"Patrulheiro",d:"Caçador das terras selvagens: arco ou duas lâminas, rastreamento, sobrevivência e um pouco de magia da natureza.",c:"Destreza e Sabedoria",dv:10,l1:["Magias da natureza","Inimigo Favorito (Marca do Caçador)","Maestrias de arma"],sub:[["Mestre das Feras","rodeur/#belluaire"],["Caçador","rodeur/#chasseur"],["Perseguidor Sombrio","rodeur/#traqueur-tenebres"],["Andarilho Feérico","rodeur/"]],u:"rodeur/"},
  rou:{n:"Ladino",d:"Especialista das sombras: furtividade, fechaduras, armadilhas e um ataque furtivo devastador quando o inimigo está de costas.",c:"Destreza",dv:8,l1:["Ataque Furtivo: muito dano uma vez por turno","Especialização: bônus dobrado em duas perícias","Gíria dos Ladrões","Maestrias de arma"],sub:[["Lâmina da Alma","roublard/"],["Trapaceiro Arcano","roublard/#arnaqueur-arcanique"],["Assassino","roublard/#assassin"],["Ladrão","roublard/#voleur"]],u:"roublard/"}
};

const SPECIES = {
  aas:{n:"Aasimar",d:"Mortal tocado pelo plano celestial, muitas vezes guiado por uma voz angelical.",t:["Resiste a dano necrótico e radiante","Visão no escuro","Cura com um toque, uma vez por descanso longo","Conhece o truque luz","Nível 3: revelação celestial (asas, aura ou brilho)"],u:null},
  dra:{n:"Draconato",d:"Descendente dos dragões, orgulhoso e imponente.",t:["Ancestralidade dracônica: escolhe seu dragão, que define seu elemento","Sopro em cone ou em linha","Resistência ao seu elemento","Visão no escuro (18 m)","Nível 5: asas espectrais"],u:ES+"#drakeide"},
  elf:{n:"Elfo",d:"Povo antigo e gracioso, ligado ao mundo feérico.",t:["Linhagem: drow, alto elfo ou elfo da floresta (magias e bônus)","Vantagem contra encantamento","Proficiência em Intuição, Percepção ou Sobrevivência","Transe: 4 h de meditação em vez de dormir","Visão no escuro (18 m)"],u:ES+"#elfe"},
  gno:{n:"Gnomo",d:"Pequeno, curioso, inventivo ou amigo das feras.",t:["Vantagem nos testes de resistência de Inteligência, Sabedoria e Carisma","Linhagem: gnomo da floresta (ilusões, fala com animais) ou das rochas (pequenos aparelhos mecânicos)","Visão no escuro (18 m)"],u:ES+"#gnome"},
  gol:{n:"Golias",d:"Descendente dos gigantes, imenso e resistente.",t:["Ancestralidade gigante: um poder conforme o gigante (teletransporte, fogo, gelo, pedra, tempestade…)","Deslocamento 10,50 m","Constituição Poderosa","Nível 5: forma gigante"],u:ES+"#goliath"},
  hal:{n:"Halfling",d:"Pequeno, discreto, corajoso e incrivelmente sortudo.",t:["Sorte: rola de novo um 1 natural no d20","Bravura: vantagem contra o medo","Passa por entre criaturas maiores","Esconde-se com facilidade"],u:ES+"#halfelin"},
  hum:{n:"Humano",d:"O mais numeroso e o mais versátil dos povos.",t:["Engenhoso: uma Inspiração heroica a cada descanso longo","Uma perícia a mais","Um talento de origem a mais"],u:ES+"#humain"},
  nai:{n:"Anão",d:"Robusto e tenaz, nascido da pedra e da forja.",t:["Resistência a veneno","+1 PV por nível","Percebe vibrações através da pedra","Visão no escuro (36 m)"],u:ES+"#nain"},
  orc:{n:"Orc",d:"Feroz e resistente, recusa-se a cair.",t:["Resistência Implacável: volta a 1 PV em vez de 0, uma vez por descanso longo","Descarga de Adrenalina: avança como ação bônus","Visão no escuro (36 m)"],u:ES+"#orc"},
  tie:{n:"Tiefling",d:"Carrega no sangue a marca dos planos infernais.",t:["Legado: abissal (veneno), ctônico (necrótico) ou infernal (fogo)","Resistência e magias conforme o legado","Truque taumaturgia","Visão no escuro (18 m)"],u:ES+"#tieffelin"}
};

const BACKGROUNDS = {
  aco:{n:"Acólito",c:["Inteligência","Sabedoria","Carisma"],f:"Iniciado em Magia (clérigo)",s:"Intuição e Religião",o:"Suprimentos de calígrafo",a:"acolyte"},
  arn:{n:"Artesão",c:["Força","Destreza","Inteligência"],f:"Artífice",s:"Investigação e Persuasão",o:"Ferramentas de artesão à escolha",a:"artisan"},
  ati:{n:"Artista",c:["Força","Destreza","Carisma"],f:"Músico",s:"Acrobacia e Atuação",o:"Instrumento musical à escolha",a:"artiste"},
  cha:{n:"Charlatão",c:["Destreza","Constituição","Carisma"],f:"Habilidoso",s:"Prestidigitação e Enganação",o:"Kit de falsificação",a:"charlatan"},
  cri:{n:"Criminoso",c:["Destreza","Constituição","Inteligência"],f:"Alerta",s:"Prestidigitação e Furtividade",o:"Ferramentas de ladrão",a:"criminel"},
  erm:{n:"Eremita",c:["Constituição","Sabedoria","Carisma"],f:"Curandeiro",s:"Medicina e Religião",o:"Kit de herbalismo",a:"ermite"},
  fer:{n:"Fazendeiro",c:["Força","Constituição","Sabedoria"],f:"Vigoroso",s:"Adestrar Animais e Natureza",o:"Ferramentas de carpinteiro",a:"fermier"},
  gar:{n:"Guarda",c:["Força","Inteligência","Sabedoria"],f:"Alerta",s:"Atletismo e Percepção",o:"Jogo à escolha",a:"garde"},
  gui:{n:"Guia",c:["Destreza","Constituição","Sabedoria"],f:"Iniciado em Magia (druida)",s:"Furtividade e Sobrevivência",o:"Ferramentas de cartógrafo",a:"guide"},
  mch:{n:"Mercador",c:["Constituição","Inteligência","Carisma"],f:"Sortudo",s:"Adestrar Animais e Persuasão",o:"Instrumentos de navegador",a:"marchand"},
  mrn:{n:"Marinheiro",c:["Força","Destreza","Sabedoria"],f:"Brigão de Taverna",s:"Acrobacia e Percepção",o:"Instrumentos de navegador",a:"marin"},
  nob:{n:"Nobre",c:["Força","Inteligência","Carisma"],f:"Habilidoso",s:"História e Persuasão",o:"Jogo à escolha",a:"noble"},
  sag:{n:"Sábio",c:["Constituição","Inteligência","Sabedoria"],f:"Iniciado em Magia (mago)",s:"Arcanismo e História",o:"Suprimentos de calígrafo",a:"sage"},
  scr:{n:"Escriba",c:["Destreza","Inteligência","Sabedoria"],f:"Habilidoso",s:"Investigação e Percepção",o:"Suprimentos de calígrafo",a:"scribe"},
  sol:{n:"Soldado",c:["Força","Destreza","Constituição"],f:"Atacante Selvagem",s:"Atletismo e Intimidação",o:"Jogo à escolha",a:"soldat"},
  voy:{n:"Andarilho",c:["Destreza","Sabedoria","Carisma"],f:"Sortudo",s:"Furtividade e Intuição",o:"Ferramentas de ladrão",a:"voyageur"}
};

/* Repères diégétiques communs. f = fait établi ; x = true → à fixer par le MJ (affiché comme tel). */
const REPERES = [
  {t:"O mundo", l:[
    {f:"Você vive em Faerûn, o grande continente de Toril, nos Reinos Esquecidos."},
    {f:"Você está na Costa da Espada: um longo litoral de cidades mercantis, florestas e ruínas, de Neverwinter ao norte até as fronteiras de Amn ao sul, passando por Águas Profundas e pelo Portão de Baldur."},
    {f:"A época: o ano de 1370 do Calendário dos Vales, logo depois da crise dos Filhos de Bhaal (1368–1369)."},
    {f:"A aventura começa no desfiladeiro das Presas, onde a estrada do Comércio atravessa os picos das Nuvens."}]},
  {t:"A cidade", l:[
    {f:"Na região prospera Sam'Areth, cidade mercantil talhada na montanha: lá se vende de tudo, lá se enriquece depressa."},
    {f:"Foi fundada em 934 por três casas, anã, humana e halfling."}]},
  {t:"Castelo Sebo", l:[
    {f:"Castelo Sebo (Candlekeep) é uma fortaleza-biblioteca construída num promontório rochoso da costa. Guarda o maior tesouro de saber dos Reinos."},
    {f:"Monges cuidam dos livros. Para entrar, é preciso oferecer a eles uma obra que ainda não possuam."}]},
  {t:"A magia e os deuses", l:[
    {f:"Toda magia vem da Trama, um tecido invisível que envolve o mundo. Os magos a estudam, os feiticeiros a carregam no sangue, os sacerdotes a recebem de seus deuses."},
    {f:"Os deuses existem e às vezes respondem. Cada povo, cada ofício honra os seus."},
    {f:"A Trama está intacta; desde 1358, uma nova Mystra, outrora mortal, a protege."},
    {f:"A magia não é rara nem banal: cruza-se com magos na cidade, mas um objeto encantado continua sendo um tesouro."}]},
  {t:"A vida cotidiana", l:[
    {f:"O comércio é feito em peças de ouro (regra da nossa mesa: só contamos em ouro)."},
    {f:"Todo mundo fala o comum. Cada personagem conhece mais um idioma."},
    {f:"As estradas são seguras de dia perto das cidades, muito menos à noite e mais adiante."}]},
  {t:"Esta noite, na estalagem", l:[
    {f:"Você dorme na Grade, a estalagem da pequena fortaleza que guarda o desfiladeiro das Presas: a uns dez dias a cavalo do Portão de Baldur, a três ou quatro dias de Sam'Areth."},
    {f:"É a noite do Meio do Inverno, e uma tempestade fecha o desfiladeiro."},
    {f:"Cada um tem seu motivo para estar ali: é uma das perguntas do questionário."},
    {f:"Nenhum de vocês conhece os outros."},
    {f:"O que se murmura no salão comum: o Mestre do Jogo vai contar a você na mesa."}]}
];

const ABIL = ["Força","Destreza","Constituição","Inteligência","Sabedoria","Carisma"];
const ABIL_IC = ["for","dex","con","int","sag","cha"];
const THEME_IC = {"L'origine":"origine","L'apparence":"apparence","O caráter":"caractere","L'histoire":"histoire","L'auberge":"auberge","A estrada":"origine","O estilo":"style","O jogador":"joueur","Aparência":"apparence","Caráter":"caractere","História":"histoire"};
const v2 = (k, cls = "v2i") => el("img", {class:cls, src:`../img/v2/${k}.webp?v=1`, width:"128", height:"128", alt:"", "aria-hidden":"true", loading:"lazy"});

/* type: c = choix noté, t = texte libre. w = poids {clé: points}. */
const Q = [
  {p:"O jogador",id:"nom",type:"t",q:"Seu nome, e o nome do seu personagem se ele já tiver um.",ph:"Ex.: Marcos — Aldric de Valombre"},
  {p:"O jogador",id:"plaisir",type:"c",q:"Em volta da mesa, o que mais alegra você?",o:[
    ["Combates de tirar o fôlego",{bar:2,gue:2,pal:1,moi:1}],
    ["Falar, convencer, blefar",{brd:2,occ:1,rou:1,pal:1,ens:1}],
    ["Resolver enigmas, entender o mundo",{mag:2,clr:1,dru:1,occ:1}],
    ["Explorar, vasculhar, sobreviver",{rod:2,rou:1,dru:1,moi:1}]]},
  {p:"O jogador",id:"complexite",type:"c",q:"Quanta mecânica você quer manejar?",h:"Os conjuradores lidam com uma lista de magias e com « espaços » que se esvaziam quando se lança uma magia e se recarregam depois de um descanso.",o:[
    ["O mínimo possível: quero agir, não calcular",{bar:2,gue:2,rou:1,pal:1}],
    ["Algumas escolhas a cada turno",{rod:1,moi:1,pal:1,clr:1,occ:1}],
    ["Muitas opções, gosto de otimizar",{mag:2,dru:2,brd:1,ens:1,clr:1}]]},
  {p:"O jogador",id:"magie",type:"c",q:"Que lugar a magia ocupa na vida dele?",o:[
    ["Nenhum: ele desconfia dela ou vive sem ela",{bar:2,gue:2,rou:2,moi:1}],
    ["Um pouco, como apoio",{pal:2,rod:2,gue:1,rou:1}],
    ["No coração do personagem",{mag:2,ens:2,occ:2,dru:1,clr:1,brd:1}]]},
  {p:"O jogador",id:"place",type:"c",q:"Num grupo, onde ele fica?",h:"Sem mapa nem miniaturas, falamos em zonas: corpo a corpo com o inimigo, perto ou longe.",o:[
    ["Na frente: eu levo os golpes",{bar:2,gue:2,pal:2}],
    ["Atrás: eu ataco de longe",{rod:2,mag:1,ens:1,occ:1,gue:1}],
    ["No meio: eu curo e dou apoio",{clr:2,brd:2,dru:2,pal:1}],
    ["Nas sombras, onde ninguém me espera",{rou:2,moi:1,occ:1,rod:1}]]},
  {p:"L'origine",id:"peuple",type:"c",q:"De que povo ele vem?",h:"A espécie dá características (visão no escuro, sopro, sorte…); os bônus de atributo vêm do antecedente.",o:[
    ["Um povo antigo e gracioso",{elf:2}],
    ["Pequeno e esperto",{gno:2,hal:2}],
    ["Robusto e teimoso, sob a montanha",{nai:2}],
    ["Dos gigantes",{gol:2}],
    ["Dos dragões",{dra:2}],
    ["Marcado pelos planos infernais",{tie:2}],
    ["Tocado pelo plano celestial",{aas:2}],
    ["Feroz e resistente",{orc:2}],
    ["Humano, simplesmente",{hum:2}]]},
  {p:"O estilo",id:"porte",type:"c",q:"Uma porta pesada e trancada bloqueia o caminho. O que você faz?",h:"Cada tentativa incerta se resolve com uma rolagem de d20 + modificador, contra uma dificuldade que só o MJ conhece.",o:[
    ["Eu a arrombo",{bar:2,gue:1,gol:1},"Diante de um obstáculo, primeiro a força."],
    ["Eu abro a fechadura",{rou:2,cri:1},"Nenhuma fechadura resiste muito tempo a ele."],
    ["Procuro uma magia ou um mecanismo escondido",{mag:2,ens:1,gno:1},"Um obstáculo é um enigma a ser entendido."],
    ["Convenço o guarda a abri-la",{brd:2,pal:1,occ:1,cha:1},"As palavras abrem mais portas que as chaves."],
    ["Procuro outra entrada",{rod:2,moi:1,dru:1},"Sempre há outro caminho."]]},
  {p:"O estilo",id:"source",type:"c",q:"De onde o seu personagem tira a força dele?",h:"Cada classe se apoia num atributo principal: é ali que você vai pôr o seu melhor valor.",o:[
    ["Do treino e da disciplina",{gue:2,moi:2},"A força dele vem do treino e da disciplina."],
    ["De uma fúria interior",{bar:2},"Uma fúria surda ruge em seu coração."],
    ["De um deus, de uma fé",{clr:2,pal:2},"A força dele vem de uma fé."],
    ["Da natureza",{dru:2,rod:2},"A natureza é sua fonte e sua casa."],
    ["De um pacto com uma entidade",{occ:2},"Um pacto secreto o une a uma entidade sem nome."],
    ["Do sangue: um dom inato",{ens:2},"A magia corre em seu sangue."],
    ["Do estudo e dos livros",{mag:2},"Todo o seu saber foi arrancado dos livros."],
    ["Da voz e do charme",{brd:2},"A voz é sua arma."],
    ["Da astúcia",{rou:2},"A astúcia é sua sobrevivência."]]},
  {p:"O estilo",id:"tombe",type:"c",q:"Um companheiro desaba. O que você faz?",h:"Com 0 pontos de vida, cai-se inconsciente e fazem-se « testes contra a morte »: 3 sucessos, está salvo; 3 falhas, morre.",o:[
    ["Eu o curo",{clr:2,pal:2,dru:1,brd:1},"Nunca abandona um ferido."],
    ["Eu vingo a queda dele",{bar:2,gue:1,rod:1},"Quem fere os seus paga por isso."],
    ["Eu o levo para um lugar seguro",{moi:1,rou:1,gue:1},"Salvar primeiro, lutar depois."],
    ["Eu viro o jogo com um golpe de gênio",{mag:1,ens:1,brd:1,occ:1},"Mantém a cabeça fria quando tudo desaba."]]},
  {p:"O estilo",id:"arme",type:"c",q:"Que arma ele tem na mão?",h:"Regra da nossa mesa: cada personagem tem uma única « maestria de arma », um efeito bônus próprio de uma arma (derrubar, retardar, trespassar…).",o:[
    ["Uma grande arma de duas mãos",{bar:2,gue:1,pal:1}],
    ["A espada e o escudo",{gue:2,pal:2,clr:1}],
    ["L'arc",{rod:2,gue:1}],
    ["Adagas",{rou:2}],
    ["Os punhos, um bordão",{moi:2,dru:1}],
    ["Nenhuma: um cajado mágico, um livro, uma voz",{mag:1,ens:1,occ:1,brd:1}]]},
  {p:"O estilo",id:"enigme",type:"c",q:"Um enigma de alquimia ou de óptica bloqueia a passagem. O que você faz?",o:[
    ["Eu o analiso metodicamente",{mag:2,clr:1}],
    ["Confio na minha intuição",{dru:1,ens:1,rod:1}],
    ["Deixo outro resolver e guardo a entrada",{gue:1,bar:2}],
    ["Tento ao acaso, para ver",{rou:1,ens:1,brd:1}]]},
  {p:"O estilo",id:"lois",type:"c",q:"Que relação ele tem com as leis?",h:"O dado de vida da classe define a resistência do personagem: d6 frágil, d12 muito robusto.",o:[
    ["Um juramento é sagrado",{pal:2,clr:1,moi:1},"A palavra dada vale mais que a sua vida."],
    ["Pragmático: depende",{gue:1,rod:1},"Julga cada regra pelo que ela protege."],
    ["A liberdade antes de tudo",{bar:1,ens:1,brd:1},"Não suporta nem correntes nem senhores."],
    ["Foram feitas para serem contornadas",{rou:2,occ:1},"Uma lei é só um muro com uma porta escondida."]]},
  {p:"O caráter",id:"traits",type:"m",max:3,q:"Escolha até três palavras que o descrevem.",o:[
    "corajoso","prudente","curioso","risonho","taciturno","leal","ambicioso","rancoroso",
    "generoso","impulsivo","astuto","melancólico","orgulhoso","bondoso","falador","desconfiado"]},
  {p:"L'origine",id:"milieu",type:"c",q:"Onde ele cresceu?",h:"O antecedente é a vida dele antes: dá +2/+1 a dois dos seus três atributos (ou +1 aos três), duas perícias, uma ferramenta e um pequeno talento.",o:[
    ["No templo",{aco:2,erm:1,clr:1}],
    ["Na oficina ou no mercado",{arn:2,mch:2}],
    ["Nas estradas, na rua",{cri:2,voy:2,cha:1}],
    ["No castelo, na corte",{nob:2,scr:1}],
    ["No campo, na floresta",{fer:2,gui:2,erm:1}],
    ["No quartel",{sol:2,gar:2}],
    ["Num navio, no porto",{mrn:2,mch:1}],
    ["Nos palcos, de feira em feira",{ati:2,cha:1}],
    ["Entre os livros",{sag:2,scr:2}]]},
  {p:"L'origine",id:"metier",type:"c",q:"Antes da aventura, qual era o ofício ou o talento dele?",o:[
    ["Rezar e servir",{aco:3}],["Fabricar com as minhas mãos",{arn:3}],["Tocar, cantar, dançar",{ati:3}],["Enganar os crédulos",{cha:3}],
    ["Roubar, abrir fechaduras",{cri:3}],["Curar com as plantas, longe do mundo",{erm:3}],["Trabalhar a terra e os animais",{fer:3}],["Montar guarda",{gar:3}],
    ["Guiar em terras selvagens",{gui:3}],["Comprar e vender",{mch:3}],["Navegar",{mrn:3}],["Comandar, brilhar em sociedade",{nob:3}],
    ["Estudar",{sag:3}],["Copiar e arquivar",{scr:3}],["Combater num exército",{sol:3}],["Vagar, viver de pouco",{voy:3}]]},
  {p:"L'histoire",id:"perte",type:"c",trope:true,q:"O que ele perdeu?",o:[["Um ente querido, morto ou desaparecido",{}],["Sua família, dispersa",{}],["Seu lar, queimado ou tomado",{}],["Um título, uma posição, uma herança",{}],["Um objeto de família, roubado",{}],["Sua fé, ou aquilo em que acreditava",{}],["Parte da sua memória",{}],["Nada ainda, e ele teme isso",{}],["Outra coisa: vou explicar no fim",{}]]},
  {p:"L'histoire",id:"secret",type:"c",trope:true,q:"Que segredo ele esconde? (Só o Mestre do Jogo vai ler.)",o:[["Ele cometeu um crime nunca punido",{}],["Ele não é quem diz ser",{}],["Ele é procurado, com outro nome",{}],["Ele ouve uma voz que ninguém mais ouve",{}],["Ele pertenceu a uma sociedade secreta",{}],["Ele carrega um objeto que não deveria ter pegado",{}],["Seu sangue esconde uma ascendência inesperada",{}],["Ele tem medo do que realmente é",{}],["Outra coisa: vou explicar no fim",{}]]},
  {p:"L'auberge",id:"auberge",type:"c",q:"Esta noite, seu personagem dorme na Grade, uma pequena fortaleza com sua estalagem no desfiladeiro das Presas, na estrada do Comércio entre o Portão de Baldur e Amn. Por que ele está lá?",h:"Na noite do Meio do Inverno, uma tempestade fecha o desfiladeiro. Cada um dorme conforme a bolsa: a suíte para os mais ricos, o sótão para os outros.",o:[
    ["Ele está a caminho de Sam'Areth em busca de uma resposta",{mag:1,clr:1,sag:1,scr:1},"está a caminho de Sam'Areth, onde espera encontrar uma resposta"],
    ["Ele carrega um objeto raro, que quer vender ou mandar avaliar",{mag:1,brd:1,sag:1},"carrega um objeto raro, que quer vender ou mandar avaliar"],
    ["Ele foge de alguém, ou de alguma coisa",{rou:1,occ:1,cri:1},"foge de alguém, ou de alguma coisa"],
    ["Uma mensagem anônima marcou um encontro com ele aqui",{occ:1,ens:1},"atende a uma mensagem anônima que marcou um encontro com ele aqui"],
    ["Ele escolta uma pessoa ou uma carga",{gue:1,pal:1,sol:1,gar:1},"escolta uma pessoa ou uma carga"],
    ["Ele trabalha aqui, ou é frequentador da casa",{brd:1,mch:1,ati:1},"trabalha na estalagem, ou é frequentador da casa"],
    ["Ele persegue alguém que passou por ali",{rod:2,gui:1},"persegue alguém que passou por ali"],
    ["A tempestade o forçou a parar",{dru:1,voy:1},"foi forçado a parar pela tempestade"]]},
  {p:"A estrada",id:"destination",type:"c",q:"Aonde leva a estrada dele?",h:"Entre a Grade e Sam'Areth estendem-se três ou quatro dias de montanha, vale e lago. Se o objetivo dele estiver no caminho, o Mestre do Jogo vai colocá-lo no mapa.",o:[
    ["A Sam'Areth, a cidade talhada na montanha",{},"vai a Sam'Areth"],
    ["A lugar nenhum além: a Grade é o objetivo dele",{},"não tem outro objetivo além da Grade"],
    ["Algum lugar na estrada, entre o desfiladeiro e a cidade",{},"vai a um lugar da estrada, entre o desfiladeiro e a cidade"],
    ["Ele ainda não sabe",{},"ainda não sabe aonde a estrada o levará"]]},
  {p:"A estrada",id:"motif",type:"c",q:"O que o move?",o:[
    ["Uma promessa a cumprir",{pal:1,clr:1},"cumprir uma promessa"],
    ["Uma dívida a pagar, ou a cobrar",{rou:1,mch:1},"acertar uma dívida"],
    ["Uma pessoa a reencontrar",{rod:1,brd:1},"reencontrar alguém"],
    ["Um objeto a entregar, vender ou recuperar",{mch:1,cri:1},"um assunto envolvendo um objeto: entregá-lo, vendê-lo ou recuperá-lo"],
    ["Uma verdade a descobrir",{mag:1,sag:1},"descobrir uma verdade"],
    ["Fugir do que deixa para trás",{rou:1,occ:1},"fugir do que deixa para trás"],
    ["Um trabalho, um contrato, um soldo",{gue:1,sol:1},"um trabalho, um contrato"],
    ["Uma vingança",{bar:1,rod:1},"uma vingança"]]},
  {p:"L'histoire",id:"ideal",type:"c",trope:true,q:"Seu ideal: o que o guia.",h:"Regra da nossa mesa: sem tendência. Um ideal e um defeito bastam para dar vida a um caráter; muitas vezes é o defeito que torna um personagem memorável.",o:[["A liberdade acima de tudo",{}],["Minha palavra é sagrada",{}],["Os fracos devem ser protegidos",{}],["O saber é a verdadeira riqueza",{}],["Os meus primeiro",{}],["O poder pertence ao mais forte",{}],["Todos merecem uma segunda chance",{}],["A tradição deve ser respeitada",{}],["Outra coisa: vou explicar no fim",{}]]},
  {p:"L'histoire",id:"defaut",type:"c",trope:true,q:"Seu defeito: o que vai perdê-lo.",o:[["Ele nunca recua diante de uma aposta",{}],["Ele mente por reflexo",{}],["Orgulhoso demais para pedir ajuda",{}],["A raiva o domina depressa",{}],["Ele não confia em ninguém",{}],["Sua curiosidade é imprudente",{}],["O ouro sempre o tenta",{}],["O medo o faz fugir",{}],["Outra coisa: vou explicar no fim",{}]]},
  {p:"Para terminar",id:"libre",type:"t",q:"Para terminar, tudo o que você quiser detalhar sobre o seu personagem (opcional): um lugar, uma pessoa, um detalhe sobre uma resposta, um detalhe da aparência dele. Sem ordem: o Mestre do Jogo vai ler tudo.",ph:"A irmã dele, Ilse, vive enclausurada no templo do lago; ele tem uma cicatriz na bochecha…"}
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
    el("div", {class:"qmeta"}, el("span", {class:"qtheme"}, THEME_IC[q.p] ? v2(THEME_IC[q.p], "v2i qt") : null, q.p), (() => { const sel = el("select", {class:"qjump", "aria-label":"Ir para uma pergunta"}); Q.forEach((qq, k) => { if (!qOn(k)) return; const done = Array.isArray(state.a[qq.id]) ? state.a[qq.id].length : (state.a[qq.id] != null && state.a[qq.id] !== ""); const o = el("option", {value:String(k), text:`${k + 1} / ${n}${done ? " ✓" : ""}`}); if (k === i) o.selected = true; sel.append(o); }); sel.addEventListener("change", () => { clearTimeout(renderQuiz.adv); state.i = +sel.value; save(); renderQuiz(); }); return sel; })()),
    el("div", {class:"progress", role:"progressbar", "aria-valuemin":"0", "aria-valuemax":String(n), "aria-valuenow":String(i + 1)}, el("i", {style:`width:${(i + 1) / n * 100}%`})),
    el("p", {class:"qtitle", id:"qt", text:q.q})
  );
  if (q.h) box.append(el("p", {class:"hint"}, el("b", {text:"Lembrete de regra"}), q.h));
  if (q.type === "m") {
    const cur = Array.isArray(state.a[q.id]) ? state.a[q.id] : [];
    const wrap = el("div", {class:"options", role:"group", "aria-labelledby":"qt", style:"grid-template-columns:repeat(auto-fill,minmax(140px,1fr))"});
    q.o.forEach(label => {
      wrap.append(el("button", {class:"opt pick", type:"button", "aria-pressed":String(cur.includes(label)), onclick:() => {
        const s = new Set(Array.isArray(state.a[q.id]) ? state.a[q.id] : []);
        if (s.has(label)) s.delete(label); else if (s.size < q.max) s.add(label); else { toast(`${q.max} palavras no máximo`); return; }
        state.a[q.id] = [...s]; save(); renderQuiz(); refreshSummary();
      }}, el("span", {class:"dot sq", "aria-hidden":"true"}), el("span", {class:"ol", text:label})));
    });
    box.append(el("p", {class:"empty", text:`${cur.length} / ${q.max} escolhido${cur.length > 1 ? "s" : ""}`}), wrap);
  } else if (q.type === "c") {
    const wrap = el("div", {class:"options", role:"group", "aria-labelledby":"qt"});
    q.o.forEach(([label], k) => {
      wrap.append(el("button", {class:"opt pick", type:"button", "aria-pressed":String(state.a[q.id] === k), onclick:ev => {
        state.a[q.id] = k; save();
        wrap.querySelectorAll(".opt").forEach(b => { b.setAttribute("aria-pressed", "false"); b.classList.remove("just"); });
        ev.currentTarget.setAttribute("aria-pressed", "true"); ev.currentTarget.classList.add("just");
        const nb = box.querySelector(".qnav .btn:not(.ghost)"); if (nb && !nb.dataset.last) nb.textContent = "Próxima";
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
  const prev = el("button", {class:"btn ghost", type:"button", onclick:() => { clearTimeout(renderQuiz.adv); state.i = Math.max(0, qStep(state.i, -1)); save(); renderQuiz(); }, text:"Anterior"});
  if (qStep(i, -1) < 0) prev.disabled = true;
  const isLast = qStep(i, 1) >= n;
  const next = el("button", {class:"btn", type:"button", onclick:() => {
    if (isLast) finish(); else { state.i = qStep(state.i, 1); save(); renderQuiz(); }
  }, text:isLast ? "Ver meus resultados" : (q.type === "c" && state.a[q.id] == null ? "Pular esta pergunta" : "Próxima")});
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
    el("dl", {}, el("dt", {text:"Atrib."}), el("dd", {text:c.c}), el("dt", {text:"Dado de vida"}), el("dd", {text:"d" + c.dv})),
    el("div", {class:"tag", text:"Desde o início"}), ul,
    el("details", {class:"sub"}, el("summary", {text:"Subclasses (nível 3)"}), sub),
    el("div", {class:"links"}, el("a", {href:CL + c.u, target:"_blank", rel:"noopener", text:"Para saber mais (opcional, em francês): AideDD →"}))
  );
}
const clsIcon = (k, cls = "cicon") => el("img", {class:cls, src:`../img/classes/${k}.webp?v=1`, width:"128", height:"128", alt:"", "aria-hidden":"true", loading:"lazy"});
const face = (k, cls = "face") => el("img", {class:cls, src:`../img/especes/${k}.webp?v=1`, width:"256", height:"256", alt:"Retrato: " + SPECIES[k].n, loading:"lazy"});
function speciesCard(k, pct, rank) {
  const s = SPECIES[k];
  const ul = el("ul"); s.t.forEach(x => ul.append(el("li", {text:x})));
  return el("article", {class:"card sp-card" + (rank === 0 ? " rank1" : "")},
    pct != null ? el("span", {class:"match", text:pct + " %"}) : null,
    face(k),
    el("div", {class:"tag", text:"Espécie"}),
    el("h3", {text:s.n}), el("p", {text:s.d}), ul,
    el("div", {class:"links"}, s.u
      ? el("a", {href:s.u, target:"_blank", rel:"noopener", text:"Para saber mais (opcional, em francês): AideDD →"})
      : el("span", {class:"empty", text:"Não há página francesa livre: o Mestre do Jogo vai dar os detalhes a você."}))
  );
}
const bgIcon = (k, cls = "bicon") => el("img", {class:cls, src:`../img/historiques/${k}.webp?v=1`, width:"128", height:"128", alt:"", "aria-hidden":"true", loading:"lazy"});
function bgCard(k, pct, rank) {
  const b = BACKGROUNDS[k];
  return el("article", {class:"card" + (rank === 0 ? " rank1" : "")},
    pct != null ? el("span", {class:"match", text:pct + " %"}) : null,
    el("div", {class:"chead"}, bgIcon(k), el("div", {}, el("div", {class:"tag", text:"Antecedente"}), el("h3", {text:b.n}))),
    el("dl", {},
      el("dt", {text:"Atrib."}), el("dd", {text:b.c.join(", ")}),
      el("dt", {text:"Talento"}), el("dd", {text:b.f}),
      el("dt", {text:"Perícias"}), el("dd", {text:b.s}),
      el("dt", {text:"Ferramenta"}), el("dd", {text:b.o})),
    el("div", {class:"links"}, el("a", {href:HI + "#" + b.a, target:"_blank", rel:"noopener", text:"Para saber mais (opcional, em francês): AideDD →"}))
  );
}

/* ---------- Portrait ---------- */
const DEAD_Q = new Set(["passe","origine","dette","quete","auberge_detail","but_detail","but_lieu","allure","visage","signe","presence"]);
const txt = id => { if (DEAD_Q.has(id)) return ""; const v = state.a[id]; if (typeof v === "string") return v.trim(); if (typeof v === "number") { const q = Q.find(x => x.id === id); if (q && q.trope && q.o[v] && q.o[v][0] && !/^Outra coisa/.test(q.o[v][0])) return gtx(q.o[v][0]); } return ""; };
const pick = id => { const q = Q.find(x => x.id === id), v = state.a[id]; return q && v != null && q.o[v] ? q.o[v] : null; };
/* ---------- Accord en genre (Féminin) ---------- */
const FEM_W = {"Anão":"Anã","Humano":"Humana","Elfo":"Elfa","Gnomo":"Gnoma","Bárbaro":"Bárbara","Bardo":"Barda","Clérigo":"Clériga","Feiticeiro":"Feiticeira","Guerreiro":"Guerreira","Mago":"Maga","Monge":"Monja","Bruxo":"Bruxa","Paladino":"Paladina","Patrulheiro":"Patrulheira","Ladino":"Ladina",
  "Acólito":"Acólita","Artesão":"Artesã","Charlatão":"Charlatã","Criminoso":"Criminosa","Eremita":"Eremita","Fazendeiro":"Fazendeira","Mercador":"Mercadora","Marinheiro":"Marinheira","Sábio":"Sábia","Andarilho":"Andarilha",
  corajoso:"corajosa",curioso:"curiosa",risonho:"risonha",taciturno:"taciturna",ambicioso:"ambiciosa",rancoroso:"rancorosa",generoso:"generosa",impulsivo:"impulsiva",astuto:"astuta","melancólico":"melancólica",orgulhoso:"orgulhosa",bondoso:"bondosa",falador:"faladora",desconfiado:"desconfiada"};
const isFem = () => state.a.genre === "f";
const gw = w => isFem() && FEM_W[w] ? FEM_W[w] : w;
const spNm = k => k && SPECIES[k] ? gw(SPECIES[k].n) : "", clNm = k => k && CLASSES[k] ? gw(CLASSES[k].n) : "", bgNm = k => k && BACKGROUNDS[k] ? gw(BACKGROUNDS[k].n) : "";
const trList = () => (Array.isArray(state.a.traits) ? state.a.traits : []).map(gw);
const gtx = t => !isFem() || !t ? t : t.replace(/\bEle\b/g, "Ela").replace(/\bele\b/g, "ela").replace(/\bdele\b/g, "dela").replace(/\bDizem que ele é\b/g, "Dizem que ela é")
  .replace(/\bo levará\b/g, "a levará").replace(/\bo domina\b/g, "a domina").replace(/\bo faz fugir\b/g, "a faz fugir").replace(/\bo forçou\b/g, "a forçou").replace(/\bforçado\b/g, "forçada")
  .replace(/\bOrgulhoso demais\b/g, "Orgulhosa demais").replace(/\bprocurado\b/g, "procurada").replace(/\bo une\b/g, "a une").replace(/\bo tornou\b/g, "a tornou").replace(/\bo formou\b/g, "a formou").replace(/\bo forjou\b/g, "a forjou").replace(/\bo endureceu\b/g, "a endureceu");
function parseNom() {
  const n = (txt("nom") || "").trim(); if (!n) return {hero:"", player:""};
  const parts = n.split(/\s+[—–-]\s+/);
  if (parts.length > 1) return {player:parts[0].trim(), hero:parts.slice(1).join(" — ").trim()};
  const m = n.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (m && m[1]) return {hero:m[1].trim(), player:m[2].trim()};
  return {hero:n, player:""};
}
function heroName() { return parseNom().hero || "Seu personagem"; }
function portrait() {
  const H = heroName(), s = scores(), sec = [];
  const who = [];
  if (answeredCount() >= 5) {
    const g = suggestions()[state.choice != null ? state.choice : 0], lab = state.choice != null ? "escolhido" : "provável";
    who.push(`Povo ${lab}: ${spNm(g.sp)}`);
    who.push(`Vocação ${state.choice != null ? "escolhida" : "provável"}: ${clNm(g.c)}`);
    who.push(`Passado ${lab}: ${bgNm(g.bg)}`);
  }
  if (who.length) sec.push(["Quem é " + H, who]);
  const car = [];
  const tr = trList();
  if (tr.length) car.push("Em três palavras: " + tr.join(", ") + ".");
  ["source", "porte", "fort", "tombe", "lois"].forEach(id => { const o = pick(id); if (o && o[2]) car.push(o[2]); });
  if (txt("ideal")) car.push("Seu ideal: " + txt("ideal"));
  if (txt("defaut")) car.push("Seu defeito: " + txt("defaut"));
  if (car.length) sec.push(["Caráter", car.map(gtx)]);
  const hist = [];
  if (txt("passe")) hist.push("Passado: " + txt("passe"));
  if (txt("origine")) hist.push("Origem: " + txt("origine"));
  if (txt("perte")) hist.push("Perda: " + txt("perte"));
  if (txt("dette")) hist.push("Dívida: " + txt("dette"));
  if (txt("quete")) hist.push("Busca: " + txt("quete"));
  if (txt("libre")) hist.push("Detalhes: " + txt("libre"));
  if (hist.length) sec.push(["História", hist.map(gtx)]);
  const inn = [], ao = pick("auberge");
  if (ao) inn.push(`${H} ${ao[2]}.`);
  if (txt("auberge_detail")) inn.push(txt("auberge_detail"));
  const de = pick("destination"), mo = pick("motif");
  if (de || mo) inn.push(`${H}${de ? " " + de[2] : ""}${mo ? (de ? ", para " : " parte para ") + mo[2] : ""}.`);
  if (txt("but_detail")) inn.push(txt("but_detail"));
  if (txt("but_lieu")) inn.push("O lugar, na estrada: " + txt("but_lieu"));
  if (inn.length) sec.push(["Esta noite, na Grade", inn.map(gtx)]);
  const vis = [];
  if (genreTxt()) vis.push("Gênero: " + genreTxt());
  if (txt("taille") || txt("poids")) vis.push("Altura: " + [txt("taille"), txt("poids")].filter(Boolean).join(", "));
  if (txt("allure")) vis.push("Jeito: " + txt("allure"));
  if (txt("visage")) vis.push("Rosto: " + txt("visage"));
  if (txt("signe")) vis.push("Detalhe marcante: " + txt("signe"));
  if (txt("presence")) vis.push("Voz e postura: " + txt("presence"));
  if (vis.length) sec.push(["Aparência", vis]);
  return sec;
}
function portraitCard() {
  const sec = portrait();
  const card = el("article", {class:"card rank1"}, el("div", {class:"tag", text:"Retrato"}), el("h3", {text:heroName()}));
  if (!sec.length) { card.append(el("p", {class:"empty", text:"O retrato vai se desenhando conforme as suas respostas."})); return card; }
  sec.forEach(([t, lines]) => {
    const ic = t.startsWith("Quem é") ? "identite" : t.startsWith("Esta noite") ? "auberge" : THEME_IC[t];
    card.append(el("div", {class:"tag ptag", style:"margin-top:10px"}, ic ? v2(ic, "v2i pt") : null, t));
    const ul = el("ul"); lines.forEach(l => ul.append(el("li", {text:l}))); card.append(ul);
  });
  return card;
}

/* ---------- Résumés ---------- */

/* ---------- Trois suggestions ---------- */
const PRIMARY = {bar:["Força"],brd:["Carisma"],clr:["Sabedoria"],dru:["Sabedoria"],ens:["Carisma"],gue:["Força","Destreza"],mag:["Inteligência"],moi:["Destreza","Sabedoria"],occ:["Carisma"],pal:["Força","Carisma"],rod:["Destreza","Sabedoria"],rou:["Destreza"]};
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
const du = n => "do " + n.toLowerCase();
/* Suggestions ludiques : un surnom, une accroche, et les réponses qui ont pesé. */
const EPI = {bar:"a tempestade de duas mãos",brd:"a voz que abre todas as portas",clr:"a luz que reergue os caídos",dru:"o guardião das mil formas",ens:"o sangue que crepita",gue:"a muralha de aço",mag:"a biblioteca ambulante",moi:"o punho que respira",occ:"o signatário do pacto",pal:"o juramento de armadura",rod:"o rastreador que não deixa escapar nada",rou:"a sombra dos becos"};
const QUIP = {
  bar:"uma fúria de bárbaro só espera para sair",brd:"um bardo faz de cada palavra uma arma",clr:"é a fé de um clérigo que fala",dru:"a natureza responde aos druidas",ens:"um feiticeiro não escolhe sua magia, ele a carrega",gue:"um guerreiro sempre tem uma resposta de aço",mag:"um mago sempre quer entender",moi:"um monge faz do próprio corpo uma técnica",occ:"um bruxo sabe que todo poder tem um preço",pal:"um paladino cumpre a palavra, custe o que custar",rod:"um patrulheiro lê o terreno como um livro",rou:"um ladino nunca entra pela porta da frente",
  aas:"uma luz celestial vela por ele",dra:"o sangue dos dragões ruge",elf:"os elfos têm todo o tempo do mundo",gno:"nada como um gnomo para engenhocar o impossível",gol:"os gigantes deixaram sua marca",hal:"a sorte dos halflings é lendária",hum:"o humano se adapta a tudo",nai:"um anão nunca se dobra",orc:"um orc sempre se levanta",tie:"a herança infernal não se apaga",
  aco:"ele cresceu à sombra dos altares",arn:"suas mãos sabem moldar",ati:"o palco o formou",cha:"a mentira é uma arte",cri:"a rua lhe ensinou seus segredos",erm:"a solidão o tornou sábio",fer:"a terra o tornou sólido",gar:"ele sabe montar guarda",gui:"os caminhos selvagens não têm segredo para ele",mch:"tudo se negocia",mrn:"o mar o endureceu",nob:"ele nasceu para comandar",sag:"os livros lhe ensinaram tudo",scr:"nada escapa à sua pena",sol:"o exército o forjou",voy:"a estrada é a sua casa"};
const ta = n => "sua " + n;
const de = n => "de " + n.toLowerCase();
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
  if (rc.length) lines.push(rc.map(r => `« ${r.label} »`).join(" e ") + `: ${QUIP[g.c]}.`);
  reasons(g.sp, 1).forEach(r => lines.push(`« ${r.label} »: ${QUIP[g.sp]}.`));
  const rb = reasons(g.bg, 1)[0];
  lines.push(rb ? `« ${rb.label} »: um passado ${de(B.n)} sob medida${g.shared.length ? ", que reforça " + g.shared.map(ta).join(" e ") : ""}.` : `Um passado ${de(B.n)}, porque ${QUIP[g.bg]}${g.shared.length ? ", e porque reforça " + g.shared.map(ta).join(" e ") : ""}.`);
  const uniq = [...new Set(lines)];
  const ul = el("ul", {class:"plain"}); uniq.forEach(t => ul.append(el("li", {style:"margin-bottom:6px", text:"✦ " + t})));
  const chosen = state.choice === i;
  return el("article", {class:"card sugg" + (chosen ? " chosen" : "")},
    el("div", {class:"sugg-head"}, face(g.sp, "face sm"), clsIcon(g.c, "cicon sm"), el("div", {}, el("div", {class:"tag", text:`Proposition ${i + 1}`}), el("h3", {text:`${S.n} ${C.n.toLowerCase()}, ${EPI[g.c]}`}))),
    el("p", {text:`Um passado ${de(B.n)}. ${C.d}`}),
    el("div", {class:"tag", style:"margin-top:4px", text:"Por que ela se parece com você"}),
    ul,
    el("div", {class:"links"},
      S.u ? el("a", {href:S.u, target:"_blank", rel:"noopener", text:S.n + " →"}) : null,
      el("a", {href:CL + C.u, target:"_blank", rel:"noopener", text:C.n + " →"}),
      el("a", {href:HI + "#" + B.a, target:"_blank", rel:"noopener", text:B.n + " →"})),
    el("div", {class:"qrow"}, infoBtn("sp", g.sp, S.n + "?"), infoBtn("c", g.c, C.n + "?"), infoBtn("bg", g.bg, B.n + "?")),
    el("p", {style:"margin-top:12px"}, el("button", {class:chosen ? "btn" : "btn ghost", type:"button", text:chosen ? "Ponto de partida escolhido ✓ (desfazer)" : "Partir desta proposta", onclick:() => {
      state.choice = chosen ? null : i;
      if (state.choice != null) { state.bg = g.bg; state.slots = ["", ""]; state.sh.cls = g.c; state.sh.sp = g.sp; state.prop = {c:g.c, sp:g.sp, bg:g.bg, i}; toast("Proposta " + (i + 1) + " adotada: tudo continua editável"); }
      else { state.prop = null; }
      renderChoices();
      save(); renderResults(); renderStats(); refreshSummary();
    }}))
  );
}

/* Savoir du personnage : k = jetons sp:espèce, c:classe, bg:historique, ab:raison d'être à la Herse (index de l'option). */
const SAVOIR = [
  {k:"sp:nai", t:"Entre anões", f:"A guarnição da Grade obedece a uma sargento anã, Hargra."},
  {k:"sp:hal", t:"Uma anfitriã do seu povo", f:"Mãe Bramble, que cuida da Grade há vinte anos, é halfling."},
  {k:"sp:tie", t:"Os olhares", f:"O vilarejo da Grade desconfia de estrangeiros. Você sabe por experiência para quem se voltam primeiro as acusações."},
  {k:"c:clr c:pal bg:aco bg:erm", t:"A deusa mortal", f:"Durante o Tempo das Perturbações, em 1358, a própria Mystra pereceu. Uma mortal, Meia-Noite, tornou-se a nova deusa da magia."},
  {k:"c:clr c:pal bg:aco", t:"O nome de Bhaal", f:"Bhaal, deus do assassinato, morreu em 1358. Mas seus filhos mortais ensanguentaram o Portão de Baldur e Amn em 1368 e 1369."},
  {k:"c:mag c:ens c:occ c:brd bg:sag", t:"A magia em Amn", f:"Em Amn, ao sul do desfiladeiro, usar magia arcana sem licença é crime. Em Athkatla, os Magos Encapuzados caçam os infratores."},
  {k:"c:rod c:dru c:bar bg:gui", t:"Os picos das Nuvens", f:"Estas montanhas são terra de dragões. Mais abaixo, a região também conhece kobolds, gnolls e ankhegs."},
  {k:"c:rod c:dru bg:gui bg:voy bg:fer dest:2", t:"Os dois caminhos", f:"Pela montanha, Sam'Areth fica a quatro dias de caminhada, e no inverno é fácil se perder. Pelo vale e depois de barco pelo lago, contam-se uns três dias."},
  {k:"c:rou bg:cri bg:cha", t:"A Sombra de Amn", f:"Em Athkatla, a guilda dos Ladrões das Sombras controla o submundo de Amn. Seus agentes atuam muito além da capital."},
  {k:"c:gue c:pal bg:sol bg:gar", t:"A guarnição da Grade", f:"Uns quinze soldados sob o comando da sargento anã Hargra: um terço vem de Amn, um terço do Portão de Baldur, um terço de Sam'Areth."},
  {k:"bg:mch bg:arn bg:nob", t:"O Trono de Ferro", f:"Nascido em 1347, o Trono de Ferro foi decapitado no Portão de Baldur em 1368. Dizem que o que restou dele não desarmou."},
  {k:"bg:mch bg:voy bg:cri", t:"A Rede Negra", f:"Os Zhentarim, chamados de Rede Negra, vivem do comércio das caravanas, e do que elas transportam longe dos olhares."},
  {k:"bg:mch bg:voy bg:gui ab:4 dest:2", t:"Os preços do desfiladeiro", f:"Para chegar a Sam'Areth: o barco do lago custa 1 po; um lugar na caravana, 2 po por dia; um cavalo, 5 po por dia e 50 po de caução."},
  {k:"ab:0 dest:0 bg:cri bg:cha", t:"Os portões de Sam'Areth", f:"O portão da cidade está fechado: só se entra pagando, e depois de inspeção. Os subúrbios vivem sob toque de recolher."},
  {k:"ab:0 bg:aco bg:ati", t:"Mi-Hiver", f:"Este ano, a festa do Meio do Inverno está proibida em Sam'Areth."},
  {k:"ab:1", t:"Mandar avaliar", f:"Em Sam'Areth, é no mercado e nas oficinas dos subúrbios que se manda avaliar um objeto."},
  {k:"ab:5", t:"A casa", f:"Mãe Bramble cuida da Grade há vinte anos. O vilarejo tem três comércios e uns vinte moradores o ano todo, que desconfiam de estrangeiros. A suíte custa 5 po a noite; a despensa transborda de provisões."},
  {k:"ab:2 ab:3 ab:6", t:"Um vilarejo que acusa", f:"Aqui, quando algo dá errado, o vilarejo logo procura um culpado entre os estrangeiros."},
  {k:"ab:7 bg:mrn c:dru", t:"A tempestade", f:"Uma tempestade dessa força fecha o desfiladeiro: ninguém sobe nem desce enquanto ela sopra."}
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
  if (ty === "sp") return "Porque você é " + SPECIES[v].n.toLowerCase();
  if (ty === "c") return "Porque você é " + CLASSES[v].n.toLowerCase();
  if (ty === "bg") return "Pelo seu passado: " + BACKGROUNDS[v].n.toLowerCase();
  if (ty === "ab") return "Pelo que traz você à Grade";
  if (ty === "dest") return "Pelo objetivo da sua estrada";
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
    who.replaceChildren("Seu personagem ainda não existe: o que ele sabe depende dele. ", el("a", {href:"volume-3.html#questionnaire", text:"Responda primeiro às perguntas do Terceiro Volume."}));
    return;
  }
  const bg = state.bg || (baseGuess() || {}).bg || "";
  who.textContent = [heroName(), sp ? SPECIES[sp].n : "", c ? CLASSES[c].n : "", bg ? BACKGROUNDS[bg].n : ""].filter(Boolean).join(" · ");
  const list = SAVOIR.filter(e => knows(e.k));
  if (!list.length) { g.append(el("div", {class:"card"}, el("p", {text:"Por enquanto, seu personagem não sabe mais que os outros. O que ele vai aprender vai se jogar na mesa."}))); return; }
  list.forEach(e => g.append(el("div", {class:"card"}, el("h3", {text:e.t}), el("p", {text:e.f}), el("span", {class:"why", text:knowWhy(e.k, t)}))));
}
function renderReperes() {
  const g = $("#reperesGrid"); g.replaceChildren();
  REPERES.forEach(({t, l}) => {
    const ul = el("ul");
    l.forEach(({f, x}) => ul.append(el("li", {}, x ? el("span", {class:"house", text:"a definir"}) : null, f)));
    g.append(el("div", {class:"card"}, el("h3", {text:t}), ul));
  });
}

function renderResults() {
  const box = $("#results"); box.replaceChildren();
  box.append(el("h3", {class:"subhead", text:"O retrato"}), el("div", {class:"grid", style:"grid-template-columns:1fr"}, portraitCard()));
  if (answeredCount() < 5) { box.append(el("p", {class:"empty", text:"Responda a pelo menos cinco perguntas de escolha para ver os personagens tomarem forma."})); return; }
  const s = scores();
  const sg = el("div", {class:"grid deck"});
  suggestions().forEach((g, i) => sg.append(suggestionCard(g, i)));
  sg.append(el("article", {class:"card sugg self"},
    el("div", {class:"tag", text:"Ou então"}), el("h3", {text:"Eu mesmo escolho"}),
    el("p", {text:"Espécie, classe e antecedente: você escolhe o que quiser, em menus, com a explicação de cada opção."}),
    el("p", {style:"margin-top:12px"}, el("button", {class:"btn ghost", type:"button", text:"Eu mesmo escolho", onclick:() => {
      state.choice = null; state.prop = null; state.sh.cls = ""; state.sh.sp = ""; state.bg = ""; state.slots = ["", ""];
      save(); renderChoices(); renderStats(); renderResults(); refreshSummary(); openSection("caracteristiques");
    }}))));
  box.append(el("h3", {class:"subhead", text:"Três propostas"}),
    el("div", {class:"prop-note"}, el("b", {text:"Aqui estão três propostas, tiradas das suas respostas. "}), "São só ideias: você pode partir de uma delas, misturá-las ou escolher tudo sozinho na etapa seguinte. Nada está decidido enquanto você não escolher. O «? » ao lado de um nome explica o que é."), sg, el("p", {class:"swipe", "aria-hidden":"true", text:"← deslize →"}));
  const det = el("details", {class:"sub", style:"margin-top:24px"}, el("summary", {text:"Ver o detalhe das pistas, categoria por categoria"}));
  const block = (title, dict, fn) => {
    const g = el("div", {class:"grid"});
    top(dict, s).forEach(([k, p], r) => g.append(fn(k, p, r)));
    det.append(el("h3", {class:"subhead", text:title}), g);
  };
  block("Espécies", SPECIES, speciesCard);
  block("Classes", CLASSES, classCard);
  block("Antecedentes", BACKGROUNDS, bgCard);
  box.append(det);
  box.append(el("p", {class:"row", style:"margin-top:24px"},
    el("a", {class:"btn", href:"#caracteristiques", text:"Distribuir meus atributos"}),
    el("a", {class:"btn ghost", href:"#envoyer", text:"Enviar ao Mestre do Jogo"})));
}

/* ---------- Étape 1 : « ? » et ligne de conséquence sous chaque menu ---------- */
function renderPickInfo() {
  const P = state.prop || null;
  const mark = (key, val) => !val ? "" : P && P[key] === val ? `<span class="from">proposto (proposta ${P.i + 1}), você pode mudar</span>` : `<span class="from mine">sua escolha</span>`;
  const sp = state.sh.sp, c = state.sh.cls, bg = state.bg;
  const set = (id, html) => { const n = $(id); if (n) n.innerHTML = html; };
  const esc = t => String(t).replace(/[&<>]/g, m => ({"&":"&amp;","<":"&lt;",">":"&gt;"})[m]);
  set("#lnSp", sp ? mark("sp", sp) + esc(SPECIES[sp].d) : "Escolha uma espécie.");
  set("#lnCls", c ? mark("c", c) + esc(`${CLASSES[c].n}: ${CLASSES[c].d} Atributo principal: ${CLASSES[c].c}.`) : "Escolha uma classe.");
  set("#lnBg", bg ? mark("bg", bg) + esc(`Reforça ${BACKGROUNDS[bg].c.join(", ")} · talento: ${BACKGROUNDS[bg].f} · perícias: ${BACKGROUNDS[bg].s}.`) : "Escolha um antecedente.");
  [["#qSp", "sp", sp], ["#qCls", "c", c], ["#qBg", "bg", bg]].forEach(([id, kind, k]) => { const n = $(id); if (!n) return; n.replaceChildren(); if (k) n.append(infoBtn(kind, k, "?")); });
}
/* Genre : masculin, féminin, agenré ou non communiqué */
const GENRES = [["m", "Masculino", "male"], ["f", "Feminino", "female"], ["a", "Agênero", "androgynous"], ["n", "Não informado", ""]];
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
  if (!sp) { box.append(el("div", {class:"bonusrow"}, el("label", {text:"Altura:"}), el("span", {class:"empty", text:"escolha primeiro uma espécie"}))); return; }
  if (!H) {
    const sel = el("select", {id:"pickTaille"}, el("option", {value:"", text:"— escolher —"}), ...["Baixo para a espécie", "Mediano para a espécie", "Alto para a espécie"].map(v => el("option", {value:v, text:v})));
    sel.value = state.a.taille || ""; sel.addEventListener("change", () => { state.a.taille = sel.value; save(); renderSheet(); refreshSummary(); });
    box.append(el("div", {class:"bonusrow"}, el("label", {for:"pickTaille", text:"Altura:"}), sel), el("p", {class:"pickline", text:"O AideDD não dá uma faixa de altura para esta espécie."}));
    return;
  }
  const cats = Object.keys(H);
  if (!cats.includes(state.a.hcat)) state.a.hcat = cats[0];
  const [lo, hi] = H[state.a.hcat];
  let cm = state.a.hcm; let adj = false;
  if (typeof cm !== "number" || cm < lo || cm > hi) { adj = typeof cm === "number"; cm = Math.round((lo + hi) / 2); }
  state.a.hcm = cm; state.a.taille = cmTxt(cm); save();
  const val = el("span", {class:"hval", text:cmTxt(cm)});
  const rng = el("input", {type:"range", id:"inTaille", min:String(lo), max:String(hi), step:"1", value:String(cm), "aria-label":"Altura"});
  rng.addEventListener("input", () => { state.a.hcm = +rng.value; state.a.taille = cmTxt(+rng.value); val.textContent = state.a.taille; save(); });
  rng.addEventListener("change", () => { renderSheet(); refreshSummary(); });
  const row = el("div", {class:"hrow"}, el("label", {for:"inTaille"}, "Altura:", val));
  if (cats.length > 1) row.append(el("div", {class:"hcat", role:"group", "aria-label":"Categoria de tamanho"}, ...cats.map(k => el("button", {type:"button", "aria-pressed":String(state.a.hcat === k), text:k === "M" ? "Médio" : "Pequeno", onclick:() => { state.a.hcat = k; state.a.hcm = null; save(); renderHeight(); renderSheet(); refreshSummary(); }}))));
  row.append(rng, el("div", {class:"hb"}, el("span", {text:cmTxt(lo)}), el("span", {text:cmTxt(hi)})));
  if (adj) row.append(el("p", {class:"pickline", text:"Altura ajustada à sua espécie."}));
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
  const L = [["1", "Escolhas", st1], ["2", "Atributos", st2], ["3", "Perícias", st3], ["4", "Magias", st4, c && !sm ? "nenhuma" : null], ["5", "Passado", null, "opcional"], ["6", "Aparência", null, "opcional"], ["7", "Equipamento", st7]];
  nav.replaceChildren(...L.map(([n, t, ok, alt]) => el("a", {href:"#st-" + n, class:ok ? "done" : ok === null ? "opt" : "", onclick:e => { e.preventDefault(); const h = document.getElementById("st-" + n); if (h) h.scrollIntoView({block:"start"}); }}, el("b", {text:n}), el("span", {text:t}), el("small", {text:alt || (ok ? "fait" : "a fazer")}))));
}

/* ---------- Bulle « ? » : la carte du compendium, sur place ---------- */
function infoCard(kind, k) { return kind === "sp" ? speciesCard(k) : kind === "c" ? classCard(k) : bgCard(k); }
function openInfo(kind, k) {
  if (!k) return;
  let d = document.getElementById("infoDlg");
  if (!d) {
    d = el("dialog", {id:"infoDlg", class:"info", "aria-label":"O que é isso?"});
    d.addEventListener("click", e => { if (e.target === d) d.close(); });
    document.body.append(d);
  }
  d.replaceChildren(
    el("div", {class:"ihead"}, el("b", {text:kind === "sp" ? "A espécie" : kind === "c" ? "A classe" : "L'historique"}), el("button", {class:"qbtn", type:"button", "aria-label":"Fechar", text:"×", onclick:() => d.close()})),
    el("div", {class:"ibody"}, infoCard(kind, k)),
    el("div", {class:"ifoot"}, el("button", {class:"btn ghost", type:"button", text:"Ver no compêndio", onclick:() => { d.close(); goComp(kind, k); }})));
  d.showModal();
}
function goComp(kind, k) {
  const tab = kind === "sp" ? "especes" : kind === "c" ? "classes" : "historiques";
  const go = () => { const b = document.querySelector(`[data-tab="${tab}"]`); if (b) b.click(); openSection("compendium"); };
  if (document.getElementById("compendium")) go(); else location.href = "volume-1.html#compendium";
}
function infoBtn(kind, k, label) {
  return el("button", {class:"qbtn", type:"button", "aria-label":"O que é isso? " + (label || ""), text:label || "?", onclick:e => { e.preventDefault(); openInfo(kind, typeof k === "function" ? k() : k); }});
}

/* ---------- Compendium ---------- */
const COMP_INTRO = {
  especes:["O que é uma espécie", "Sua espécie é o seu povo: o que o seu corpo sabe fazer de nascença.", ["Ela define seu tamanho (Pequeno ou Médio) e seu deslocamento.", "Ela dá a você traços: visão no escuro, resistência a um tipo de dano, magias inatas, sopro, sorte…", "Ela dá o seu idioma além do comum (regra da mesa).", "Ela não muda seus atributos: quem faz isso é o antecedente."]],
  classes:["O que é uma classe", "Sua classe é o seu ofício de aventureiro: o que você faz em combate e fora dele. É a escolha que mais pesa no seu jeito de jogar.", ["Ela define seus pontos de vida, as armas e armaduras que você sabe usar e seus testes de resistência com proficiência.", "Ela dá suas perícias (a escolher na lista dela) e suas características, incluindo as magias para os conjuradores.", "O atributo principal dela é onde você deve pôr o seu melhor valor."]],
  historiques:["O que é um antecedente", "Seu antecedente é o que você fazia antes da aventura. Muitas vezes é ele, mais que a espécie, que molda a personalidade do seu personagem.", ["Ele dá +2 e +1 (ou +1, +1 e +1) a três atributos.", "Ele dá um talento de origem, duas perícias e uma ferramenta.", "Ele conta de onde você vem: o Mestre do Jogo vai usá-lo na história."]]};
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
  $("#bgName").textContent = state.bg ? BACKGROUNDS[state.bg].n + " (" + BACKGROUNDS[state.bg].c.join(", ") + ")" : "nenhum (etapa 1)";
  const box = $("#stats"); box.replaceChildren();
  let over = false;
  state.stats.forEach((v, idx) => {
    const bonus = bonusFor(idx), fin = v + bonus;
    if (fin > 17) over = true;
    const minus = el("button", {type:"button", "aria-label":"Diminuir " + ABIL[idx], text:"−", onclick:() => { state.stats[idx]--; save(); renderStats(); refreshSummary(); }});
    const plus = el("button", {type:"button", "aria-label":"Aumentar " + ABIL[idx], text:"+", onclick:() => { state.stats[idx]++; save(); renderStats(); refreshSummary(); }});
    if (v <= 8) minus.disabled = true;
    if (v >= 15 || COST[v + 1] - COST[v] > pool) plus.disabled = true;
    box.append(el("div", {class:"stat"},
      v2(ABIL_IC[idx], "v2i st"),
      el("div", {class:"n", text:ABIL[idx]}),
      el("div", {class:"v", text:String(fin)}),
      el("div", {class:"m", text:"modificateur " + mod(fin)}),
      el("div", {class:"b", text:bonus ? `${v} +${bonus} → ${fin} (antecedente)` : `base ${v}`}),
      el("div", {class:"stepper"}, minus, plus)));
  });
  const sel = $("#bgPick");
  if (!sel.options.length) {
    sel.append(el("option", {value:"", text:"— escolher —"}));
    Object.entries(BACKGROUNDS).forEach(([k, b]) => sel.append(el("option", {value:k, text:b.n})));
  }
  sel.value = state.bg || "";
  renderBonus();
  $("#statWarn").textContent = over ? "Um atributo passa de 17: mude o bônus ou baixe a base." : (pool > 0 ? `Ainda restam ${pool} point${pool > 1 ? "s" : ""} para gastar.` : "");
}
on("#bgPick", "change", e => { state.bg = e.target.value; state.slots = ["", ""]; state.sh.tool = ""; save(); renderStats(); renderChoices(); renderPickInfo(); });
function renderBonus() {
  const box = $("#bonusBox"); if (!box) return; box.replaceChildren();
  const b = BACKGROUNDS[state.bg];
  if (!b) { box.className = "bonusbox"; box.append(el("h3", {text:"O bônus do seu antecedente"}), el("p", {class:"empty", text:"Escolha primeiro um antecedente (etapa 1): ele vai dizer quais atributos reforça."})); return; }
  const done = state.mode === "111" || (state.slots[0] && state.slots[1]);
  box.className = "bonusbox" + (done ? "" : " todo");
  const upd = () => { save(); renderStats(); refreshSummary(); if (typeof renderSteps === "function") renderSteps(); };
  const modes = el("div", {class:"bmodes", role:"group", "aria-label":"Distribuição do bônus"},
    el("button", {type:"button", "aria-pressed":String(state.mode !== "111"), text:"+2 e +1", onclick:() => { state.mode = "21"; upd(); }}),
    el("button", {type:"button", "aria-pressed":String(state.mode === "111"), text:"+1, +1 e +1", onclick:() => { state.mode = "111"; state.slots = ["", ""]; upd(); }}));
  const cards = el("div", {class:"bcards"});
  b.c.forEach(name => {
    const idx = ABIL.indexOf(name), base = state.stats[idx], bon = bonusFor(idx), fin = base + bon;
    const m = Math.floor((fin - 10) / 2);
    const card = el("div", {class:"bcard" + (bon ? " on" : "")}, v2(ABIL_IC[idx], "v2i st"), el("div", {class:"n", text:name}),
      el("div", {class:"badge", text:bon ? "+" + bon : ""}),
      el("div", {class:"calc", text:bon ? `${base} + ${bon} = ${fin} (modificador ${m >= 0 ? "+" : ""}${m})` : `${base} (modificador ${m >= 0 ? "+" : ""}${m})`}));
    if (state.mode !== "111") {
      const bb = el("div", {class:"bb"}); let cap = "";
      [[2, 0], [1, 1]].forEach(([v, si]) => {
        const on = state.slots[si] === name;
        const btn = el("button", {type:"button", "aria-pressed":String(on), "aria-label":`+${v} en ${name}`, text:"+" + v, onclick:() => {
          if (on) state.slots[si] = ""; else { state.slots[si] = name; if (state.slots[1 - si] === name) state.slots[1 - si] = ""; }
          upd();
        }});
        if (!on && base + v > 17) { btn.disabled = true; cap = "Este valor passaria de 17"; }
        bb.append(btn);
      });
      card.append(bb, el("div", {class:"cap", text:cap}));
    }
    cards.append(card);
  });
  box.append(el("h3", {text:`O bônus do seu antecedente: ${b.n}`}),
    ...(done ? [] : [el("p", {class:"todo-t", text:"A fazer: coloque o seu +2 e o seu +1."})]),
    el("p", {text:`Seu antecedente reforça três atributos: ${b.c.join(", ")}. Escolha como distribuir o bônus: +2 em um e +1 em outro, ou +1 nos três. Nenhum pode passar de 17.`}),
    modes, cards);
}
on("#resetStats", "click", () => { state.stats = [8,8,8,8,8,8]; save(); renderStats(); refreshSummary(); });

/* ---------- Apparence et prompts d'illustration ---------- */
const LOOK = [
  ["age", "Idade aparente", [["Jovem adulto", "young adult"], ["No auge da vida", "mature"], ["Maduro, curtido", "middle-aged, weathered"], ["Idoso", "old"], ["Venerável", "venerable, ancient-looking"]]],
  ["build", "Porte", [["Franzino", "slight and wiry"], ["Esguio", "slender"], ["Atlético", "athletic"], ["Atarracado", "stocky and broad"], ["Maciço", "massive and powerful"], ["Redondo", "round and sturdy"]]],
  ["skin", "Pele", sp => sp === "dra" ? [["Escamas vermelhas", "red scales"], ["Escamas azuis", "blue scales"], ["Escamas verdes", "green scales"], ["Escamas negras", "black scales"], ["Escamas brancas", "white scales"], ["Escamas de ouro", "gold scales"], ["Escamas de prata", "silver scales"], ["Escamas de bronze", "bronze scales"], ["Escamas de cobre", "copper scales"], ["Escamas de latão", "brass scales"]]
      : sp === "tie" ? [["Vermelho escuro", "deep red skin"], ["Violeta", "violet skin"], ["Azul crepúsculo", "dusky blue skin"], ["Cinza cinzento", "ash-grey skin"], ["Tom humano", "human-toned skin"]]
      : sp === "gol" ? [["Cinza pedra, manchada", "stone-grey skin with darker mottled patches"], ["Ardósia, marcas claras", "slate skin with pale markings"], ["Marrom terra, manchada", "earth-brown skin with darker patches"]]
      : sp === "orc" ? [["Cinza-esverdeada", "grey-green skin"], ["Cinza", "grey skin"], ["Marrom escuro", "dark brown skin"], ["Oliva", "olive skin"]]
      : [["Muito clara", "very fair skin"], ["Clara", "fair skin"], ["Morena clara", "olive skin"], ["Morena", "brown skin"], ["Escura", "dark brown skin"], ["Muito escura", "deep dark skin"]]],
  ["hair", "Cabelo", [["Pretos", "black hair"], ["Castanho-escuros", "brown hair"], ["Castanhos", "chestnut hair"], ["Ruivos", "red hair"], ["Loiros", "blond hair"], ["Brancos", "white hair"], ["Grisalhos", "grey hair"], ["Prateados", "silver hair"], ["Careca", "bald head"]]],
  ["cut", "Penteado", [["Curtos", "short-cropped"], ["Longos e soltos", "long and loose"], ["Trançados", "braided"], ["Presos", "tied back"], ["Desgrenhados", "wild and unkempt"], ["Raspados nas laterais", "shaved on the sides"]]],
  ["eyes", "Olhos", [["Castanho-escuros", "brown eyes"], ["Pretos", "dark eyes"], ["Verdes", "green eyes"], ["Azuis", "blue eyes"], ["Grisalhos", "grey eyes"], ["Âmbar", "amber eyes"], ["Dourados", "golden eyes"], ["Violeta", "violet eyes"]]],
  ["beard", "Pelos do rosto", [["Imberbe", "clean-shaven"], ["Barba por fazer", "stubble"], ["Bigode", "a moustache"], ["Barba curta", "a short beard"], ["Barba longa", "a long beard"], ["Barba trançada, com anéis", "a braided beard with rings"]]],
  ["garb", "Roupa", [["De viagem, capa com capuz", "practical travel clothes and a hooded cloak"], ["Peles de inverno", "warm furs and a heavy winter cloak"], ["Rica e bordada", "fine embroidered garments"], ["Túnica longa", "long robes"], ["Gasta, remendada", "worn, patched clothes"], ["Tabardo militar", "a military tabard"], ["Mística, amuletos", "layered mystical garments with charms"]]],
  ["colors", "Cores dominantes", [["Marrons e verdes", "earthy browns and greens"], ["Azuis profundos e preto", "deep blues and black"], ["Púrpura e ouro", "purple and gold"], ["Carmesim e couro escuro", "crimson and dark leather"], ["Branco e prata", "white and silver"], ["Cinzas apagados", "muted greys"], ["Vivas e alegres", "bright, joyful colours"]]],
  ["expr", "Expressão", [["Séria", "serious"], ["Risonha", "warm and amused"], ["Orgulhosa", "proud"], ["Melancólica", "melancholic"], ["Desconfiada", "wary"], ["Serena", "serene"], ["Feroz", "fierce"]]],
  ["pose", "Pose de corpo inteiro", [["De pé, orgulhoso", "standing tall and proud"], ["Em guarda", "in a ready combat stance"], ["Em repouso, apoiado na arma", "relaxed, leaning on a weapon or staff"], ["Em marcha", "striding forward"], ["Lançando uma magia", "casting a spell, one hand glowing"]]]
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
    const opts = lookOpts(f, sp), sel = el("select", {id:"look-" + f[0]}, el("option", {value:"", text:"— à escolha —"}), ...opts.map(([v]) => el("option", {value:v, text:v})));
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
  const notes = fr.length ? ` Player's notes (in French, follow them closely): ${fr.join("; ")}.` : "";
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
  if (!P) { box.append(el("p", {class:"empty", text:"Escolha primeiro uma espécie e uma classe."})); return; }
  [["1. Retrato de corpo inteiro (fazer primeiro)", P.body], ["2. Rosto (anexar a imagem de corpo inteiro obtida)", P.face]].forEach(([t, v]) => {
    const ta = el("textarea", {readonly:"", "aria-label":t}); ta.value = v;
    const b = el("button", {class:"btn ghost", type:"button", text:"Copiar", onclick:async () => { try { await navigator.clipboard.writeText(v); toast("Copiado!"); } catch (e) { ta.select(); toast("Selecionado: copie manualmente"); } }});
    box.append(el("div", {class:"prompt-box"}, el("h4", {text:t}), ta, b));
  });
  box.append(el("p", {class:"row", style:"margin-top:12px"}, el("button", {class:"btn", type:"button", text:"Baixar meus prompts visuais (texto)", onclick:() => {
    const nm = heroName().replace(/[^\p{L}\p{N} _.-]/gu, "").replace(/\s+/g, " ").trim() || "personnage";
    const refs = P.refs.length ? `Imagens de referência para anexar, nesta ordem:\n${P.refs.map((r, i) => `  ${i + 1}. ${r.fr}: ${r.url}`).join("\n")}\n\n` : "";
    const body = `${heroName()}\n\n1. Retrato de corpo inteiro (fazer primeiro)\n${refs}${P.body}\n\n2. Rosto (na mesma conversa, anexando a imagem de corpo inteiro obtida)\n${P.face}\n`;
    const url = URL.createObjectURL(new Blob([body], {type:"text/plain;charset=utf-8"}));
    const a = el("a", {href:url, download:`Prompts visuais - ${nm}.txt`}); document.body.append(a); a.click(); a.remove();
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
    try { localStorage.setItem(IMGK[k], url); toast("Imagem salva"); } catch (e) { toast("Imagem pesada demais para este aparelho"); }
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
  elf:{t:"Linhagem", o:["Drow","Alto elfo","Elfo da floresta"]},
  gno:{t:"Linhagem", o:["Gnomo da floresta","Gnomo das rochas"]},
  tie:{t:"Legado ínfero", o:["Abissal (veneno)","Ctônico (necrótico)","Infernal (fogo)"]},
  dra:{t:"Ancestralidade dracônica", o:["Dragão branco (frio)","Dragão azul (elétrico)","Dragão negro (ácido)","Dragão vermelho (fogo)","Dragão verde (veneno)","Dragão de latão (fogo)","Dragão de prata (frio)","Dragão de bronze (elétrico)","Dragão de cobre (ácido)","Dragão de ouro (fogo)"]},
  gol:{t:"Ancestralidade gigante", o:["Gigante das colinas","Gigante do fogo","Gigante do gelo","Gigante das nuvens","Gigante das pedras","Gigante das tempestades"]}
};
const toolChoice = () => { const bg = state.bg; return bg && /à escolha/.test(BACKGROUNDS[bg].o) ? BACKGROUNDS[bg].o : ""; };
function renderLinTool() {
  const box = $("#linTool"); if (!box) return; box.replaceChildren();
  const sp = curSp(), L = LINEAGE[sp];
  if (L) {
    if (state.sh.lin && !L.o.includes(state.sh.lin)) state.sh.lin = "";
    const sel = el("select", {id:"pickLin"}, el("option", {value:"", text:"— escolher —"}), ...L.o.map(o => el("option", {value:o, text:o})));
    sel.value = state.sh.lin || "";
    sel.addEventListener("change", () => { state.sh.lin = sel.value; save(); renderSheet(); refreshSummary(); renderCheck(); });
    box.append(el("div", {class:"bonusrow"}, el("label", {for:"pickLin", text:L.t + ":"}), sel));
  } else state.sh.lin = "";
  const tc = toolChoice();
  if (tc) {
    let inp;
    if (/instrument/i.test(tc)) { inp = el("select", {id:"pickTool"}, el("option", {value:"", text:"— escolher —"}), ...GEAR.filter(g => g[2] === "ins").map(g => el("option", {value:g[1], text:g[1]}))); }
    else inp = el("input", {type:"text", id:"pickTool", placeholder:/jogo/i.test(tc) ? "Ex.: dados, cartas…" : "Ex.: ferramentas de ferreiro, de oleiro…", autocomplete:"off"});
    inp.value = state.sh.tool || "";
    inp.addEventListener(inp.tagName === "SELECT" ? "change" : "input", () => { state.sh.tool = inp.value; save(); renderSheet(); refreshSummary(); renderCheck(); });
    box.append(el("div", {class:"bonusrow"}, el("label", {for:"pickTool", text:tc.replace(/ à escolha/, "") + ":"}), inp));
  } else state.sh.tool = "";
}

/* ---------- Contrôle avant le cahier ---------- */
function missingList() {
  const M = [], c = curCls(), sp = curSp(), K = KIT[c];
  if (!txt("nom")) M.push(["O nome do seu personagem", "questionnaire"]);
  if (!sp) M.push(["A espécie", "caracteristiques"]);
  if (!state.a.genre) M.push(["O gênero", "caracteristiques"]);
  if (!c) M.push(["A classe", "caracteristiques"]);
  if (!state.bg) M.push(["L'historique", "caracteristiques"]);
  if (LINEAGE[sp] && !state.sh.lin) M.push([LINEAGE[sp].t, "caracteristiques"]);
  if (toolChoice() && !(state.sh.tool || "").trim()) M.push(["A ferramenta ou o instrumento do antecedente", "caracteristiques"]);
  const left = 27 - spent(); if (left > 0) M.push([`${left} ponto${left > 1 ? "s" : ""} de atributo para gastar`, "caracteristiques"]);
  if (state.bg && state.mode !== "111" && !(state.slots[0] && state.slots[1])) M.push(["O bônus do antecedente (+2 e +1)", "caracteristiques"]);
  if (K) {
    if (state.sh.skills.length < K.n) M.push([`${K.n - state.sh.skills.length} perícia${K.n - state.sh.skills.length > 1 ? "s" : ""} de classe`, "caracteristiques"]);
    if (SPSKILL[sp] && !state.sh.spSkill) M.push(["A perícia da espécie", "caracteristiques"]);
    if (K.exp && state.sh.exp.length < K.exp) M.push(["L'expertise", "caracteristiques"]);
    if (K.ma && !state.sh.mastery) M.push(["A maestria de arma", "caracteristiques"]);
    if (state.sh.eqMode === "start") {
      const g = ensureSt();
      if (!g.m) M.push(["Uma arma corpo a corpo", "caracteristiques"]);
      if (!g.r) M.push(["Uma arma à distância", "caracteristiques"]);
      if (!g.a) M.push(["Uma armadura ou uma roupa", "caracteristiques"]);
      if (!g.g && g.u !== "g-nage") M.push(["Luvas", "caracteristiques"]);
      if (!g.s) M.push(["Uma mochila", "caracteristiques"]);
      if (stPurse() < 0) M.push(["Seu equipamento passa de 150 po", "caracteristiques"]);
    } else if (state.sh.eqMode === "buy") {
      const cart = state.sh.cart || {}, ws = WEAPONS.filter(w => cart[w[0]] > 0);
      if (!ws.some(w => !w[7])) M.push(["Uma arma corpo a corpo", "caracteristiques"]);
      if (!ws.some(isRangedRow)) M.push(["Uma arma à distância", "caracteristiques"]);
      if (cartSpent() > budget(c) + 1e-9) M.push(["Seu equipamento passa do que há na sua bolsa", "caracteristiques"]);
    } else {
      if (!kitMelee(c) && !state.sh.wMelee) M.push(["Uma arma corpo a corpo", "caracteristiques"]);
      if (!kitRange(c) && !state.sh.wRange) M.push(["Uma arma à distância", "caracteristiques"]);
    }
    if (c === "occ" && !state.sh.inv) M.push(["A invocação mística", "caracteristiques"]); if (miCls()) { const m0 = miPick(); if (m0.c.length < 2 || m0.l.length < 1) M.push(["As magias do talento " + BACKGROUNDS[state.bg].f, "caracteristiques"]); } const sm = spellMax(c);
    if (sm) { const pk = spellPick(c); if (pk.c.length < sm.c) M.push([`${sm.c - pk.c.length} magia${sm.c - pk.c.length > 1 ? "s" : ""} truque${sm.c - pk.c.length > 1 ? "s" : ""}`, "caracteristiques"]); if (pk.l.length < sm.l) M.push([`${sm.l - pk.l.length} magia${sm.l - pk.l.length > 1 ? "s" : ""} de nível 1`, "caracteristiques"]); }
  }
  return M;
}
function renderCheck() {
  const box = $("#pdfCheck"), btn = $("#btnPdf"); if (!box || !btn) return;
  const M = missingList(); box.replaceChildren();
  btn.disabled = M.length > 0;
  if (!M.length) { box.append(el("p", {class:"ok-line", text:"Tudo preenchido: seu caderno está pronto."})); return; }
  box.append(el("p", {class:"warn", text:"Antes de baixar o seu caderno, falta preencher:"}));
  const ul = el("ul", {class:"check-list"}); M.forEach(([t, id]) => ul.append(el("li", {}, el("a", {href:"#" + id, text:t})))); box.append(ul);
}
/* ---------- Export ---------- */
function buildSummary() {
  const s = scores(), L = [];
  const nm = (state.a.nom || "").trim();
  L.push("D&D SAMARET — Ditos e não-ditos do jogador");
  L.push("Jogador / personagem: " + (nm || "(não informado)"));
  L.push("");
  if (answeredCount() >= 5) {
    L.push("TRÊS SUGESTÕES");
    suggestions().forEach((g, i) => L.push(`${state.choice === i ? "★ ESCOLHIDA — " : ""}${i + 1}. ${SPECIES[g.sp].n} · ${CLASSES[g.c].n} · ${BACKGROUNDS[g.bg].n}`));
    if (state.choice == null) L.push("(nenhuma pista escolhida por enquanto)");
    L.push("");
    L.push("PISTAS POR CATEGORIA");
    L.push("Espécies: " + top(SPECIES, s).map(([k, p]) => `${SPECIES[k].n} (${p} %)`).join(", "));
    L.push("Classes: " + top(CLASSES, s).map(([k, p]) => `${CLASSES[k].n} (${p} %)`).join(", "));
    L.push("Antecedentes: " + top(BACKGROUNDS, s).map(([k, p]) => `${BACKGROUNDS[k].n} (${p} %)`).join(", "));
    L.push("");
  }
  const sec = portrait();
  if (sec.length) {
    L.push("PORTRAIT");
    sec.forEach(([t, lines]) => { L.push("— " + t); lines.forEach(l => L.push("  " + l)); });
    if (txt("secret")) { L.push("— Segredo (só para o Mestre do Jogo)"); L.push("  " + txt("secret")); }
    L.push("");
  }
  L.push("RESPOSTAS");
  Q.forEach((q, i) => {
    if (q.id === "nom") return;
    const v = state.a[q.id];
    const ans = q.type === "c" ? (v != null ? q.o[v][0] : "—")
      : q.type === "m" ? (Array.isArray(v) && v.length ? v.join(", ") : "—")
      : ((v || "").trim() || "—");
    L.push(`${i + 1}. ${q.q}\n   → ${ans}`);
  });
  L.push("");
  L.push("ATRIBUTOS (compra de pontos, " + spent() + "/27 gastos)");
  if (state.bg) L.push("Antecedente: " + BACKGROUNDS[state.bg].n + (state.mode === "111" ? " (+1/+1/+1)" : ` (+2 ${state.slots[0] || "?"}, +1 ${state.slots[1] || "?"})`));
  state.stats.forEach((v, i) => { const f = v + bonusFor(i); L.push(`${ABIL[i]}: ${f} (${mod(f)})`); });
  const S = computeSheet();
  if (S.c && S.sp) {
    L.push("");
    L.push("FICHE");
    L.push(`${spNm(S.sp)}${S.lin ? " (" + S.lin + ")" : ""} · ${clNm(S.c)} 1 · ${state.bg ? bgNm(state.bg) : "antecedente?"}`);
    L.push("Ferramenta: " + S.tool);
    L.push(`CA ${S.ac} · PV ${S.hp} · Iniciativa ${sgn(S.init)} · Deslocamento ${S.speed}`);
    L.push("Perícias com proficiência: " + (S.skills.filter(x => x.p).map(x => `${x.n} ${sgn(x.m)}${x.e ? " (especialização)" : ""}`).join(", ") || "—"));
    L.push("Idiomas: " + S.langs);
    if (state.sh.mastery) L.push("Maestria de arma: " + state.sh.mastery);
    L.push("Equipamento: " + S.eq);
    const PR = buildPrompts(); if (PR) { L.push(""); L.push("PROMPTS DE ILUSTRAÇÃO (para o Mestre do Jogo)"); L.push("Rosto: " + PR.face); L.push("Retrato de corpo inteiro: " + PR.body); }
    if (S.linSp && S.linSp.length) L.push("Magias de linhagem: " + S.linSp.join(", ")); if (S.mi) L.push(S.feat + ": " + (S.mi.c.concat(S.mi.l).join(", ") || "a escolher")); if (S.invoc) L.push("Invocação mística: " + S.invoc[0]); if (S.spells) { if (S.spell.ca) L.push("Truques: " + (S.spells.c.join(", ") || "a escolher")); L.push((S.spells.book ? "Grimório: " : "Magias de nível 1: ") + (S.spells.l.join(", ") || "a escolher")); }
  }
  return L.join("\n");
}
function refreshSummary() {
  if (typeof renderCheck === "function") renderCheck();
  if (typeof renderPrompts === "function") renderPrompts();
  const t = buildSummary();
  $("#summary").textContent = t;
  if ($("#btnWa")) $("#btnWa").href = "https://wa.me/?text=" + encodeURIComponent(t);
  if ($("#btnMail")) $("#btnMail").href = "mailto:?subject=" + encodeURIComponent("Meu personagem — D&D Samaret") + "&body=" + encodeURIComponent(t);
}
on("#btnCopy", "click", async () => {
  try { await navigator.clipboard.writeText(buildSummary()); toast("Copiado!"); }
  catch (e) { const r = document.createRange(); r.selectNodeContents($("#summary")); const sl = getSelection(); sl.removeAllRanges(); sl.addRange(r); toast("Selecionado: copie manualmente"); }
});
on("#btnShare", "click", async () => {
  const t = buildSummary();
  if (navigator.share) { try { await navigator.share({title:"Meu personagem — D&D Samaret", text:t}); } catch (e) {} }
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
  if (wipeArmed) { wipeArmed = false; $("#btnWipe").textContent = "Apagar tudo e recomeçar"; return true; }
  wipeArmed = true; $("#btnWipe").textContent = "Tem certeza? Toque de novo para apagar";
  setTimeout(() => { wipeArmed = false; $("#btnWipe").textContent = "Apagar tudo e recomeçar"; }, 4000);
  return false;
}

/* ---------- Fiche complète ---------- */
const SKILLS = [["Acrobacia","Destreza"],["Arcanismo","Inteligência"],["Atletismo","Força"],["Furtividade","Destreza"],["Adestrar Animais","Sabedoria"],["Prestidigitação","Destreza"],["História","Inteligência"],["Intimidação","Carisma"],["Intuição","Sabedoria"],["Investigação","Inteligência"],["Medicina","Sabedoria"],["Natureza","Inteligência"],["Percepção","Sabedoria"],["Persuasão","Carisma"],["Religião","Inteligência"],["Atuação","Carisma"],["Sobrevivência","Sabedoria"],["Enganação","Carisma"]];
const ALLSK = SKILLS.map(x => x[0]);
const LANGS = ["Dracônico","Élfico","Gigante","Gnomo","Goblin","Halfling","Anão","Orc","Abissal","Celestial","Infernal","Primordial","Fala Profunda","Silvestre","Subcomum"];
/* Kits vérifiés sur AideDD (règles 2024, équipement option A). ac(dex, con, sag). Attaque : [nom, F | D | fin, dé, type]. */
const KIT = {
  bar:{n:2,l:["Adestrar Animais","Atletismo","Intimidação","Natureza","Percepção","Sobrevivência"],eq:"Machado grande, 4 machadinhas, pacote de aventureiro e 15 po",arm:"Armaduras leves e médias, escudos",ac:(d,c)=>10+d+c,acN:"Defesa sem Armadura: 10 + Des + Con",at:[["Machado grande","F","1d12","cortante"],["Machadinha (arremesso)","F","1d6","cortante"]],ma:true},
  brd:{n:3,l:ALLSK,eq:"Armadura de couro, 2 adagas, instrumento musical à escolha, pacote de artista e 19 po",arm:"Armaduras leves",ac:d=>11+d,acN:"Armadura de couro: 11 + Des",at:[["Adaga","fin","1d4","perfurante"]],sp:["Carisma",2,4,2]},
  clr:{n:2,l:["História","Intuição","Medicina","Persuasão","Religião"],eq:"Camisão de malha, escudo, maça, símbolo sagrado, pacote de sacerdote e 7 po",arm:"Armaduras leves e médias, escudos",ac:d=>13+Math.min(d,2)+2,acN:"Camisão de malha (13 + Des, máx. +2) + escudo (+2)",at:[["Maça","F","1d6","contundente"]],sp:["Sabedoria",3,4,2]},
  dru:{n:2,l:["Adestrar Animais","Arcanismo","Intuição","Medicina","Natureza","Percepção","Religião","Sobrevivência"],eq:"Armadura de couro, escudo, foice curta, foco druídico (cajado), pacote de aventureiro, kit de herbalismo e 9 po",arm:"Armaduras leves, escudos",ac:d=>11+d+2,acN:"Armadura de couro (11 + Des) + escudo (+2)",at:[["Foice curta","F","1d4","cortante"],["Bordão","F","1d6","contundente"]],sp:["Sabedoria",2,4,2]},
  ens:{n:2,l:["Arcanismo","Enganação","Intuição","Intimidação","Persuasão","Religião"],eq:"Lança, 2 adagas, foco arcano (cristal), pacote de explorador de masmorras e 28 po",arm:"Nenhuma",ac:d=>10+d,acN:"Sem armadura: 10 + Des",at:[["Lança","F","1d6","perfurante"],["Adaga","fin","1d4","perfurante"]],sp:["Carisma",4,2,2]},
  gue:{n:2,l:["Acrobacia","Adestrar Animais","Atletismo","História","Intuição","Intimidação","Persuasão","Percepção","Sobrevivência"],eq:"Cota de malha, espada grande, mangual, 8 azagaias, pacote de explorador de masmorras e 4 po",arm:"Armaduras leves, médias e pesadas, escudos",ac:()=>16,acN:"Cota de malha: 16 (Força 13 recomendada)",at:[["Espada grande","F","2d6","cortante"],["Mangual","F","1d8","contundente"],["Azagaia (arremesso)","F","1d6","perfurante"]],ma:true},
  mag:{n:2,l:["Arcanismo","História","Intuição","Investigação","Medicina","Natureza","Religião"],eq:"2 adagas, foco arcano (cajado), túnica, grimório, pacote de estudioso e 5 po",arm:"Nenhuma",ac:d=>10+d,acN:"Sem armadura: 10 + Des",at:[["Adaga","fin","1d4","perfurante"]],sp:["Inteligência",3,4,2]},
  moi:{n:2,l:["Acrobacia","Atletismo","História","Intuição","Religião","Furtividade"],eq:"Lança, 5 adagas, ferramentas de artesão ou instrumento musical, pacote de aventureiro e 11 po",arm:"Nenhuma",ac:(d,c,w)=>10+d+w,acN:"Defesa sem Armadura: 10 + Des + Sab",at:[["Mãos nuas (artes marciais)","fin","1d6","contundente"],["Lança","fin","1d6","perfurante"]]},
  occ:{n:2,l:["Arcanismo","Enganação","História","Intimidação","Investigação","Natureza","Religião"],eq:"Armadura de couro, foice curta, 2 adagas, foco arcano (orbe), livro (saber oculto), pacote de estudioso e 15 po",arm:"Armaduras leves",ac:d=>11+d,acN:"Armadura de couro: 11 + Des",at:[["Foice curta","F","1d4","cortante"],["Adaga","fin","1d4","perfurante"]],sp:["Carisma",2,2,1,"magia de pacto: o espaço volta no descanso curto"]},
  pal:{n:2,l:["Atletismo","Intuição","Intimidação","Medicina","Persuasão","Religião"],eq:"Cota de malha, escudo, espada longa, 6 azagaias, símbolo sagrado, pacote de sacerdote e 9 po",arm:"Armaduras leves, médias e pesadas, escudos",ac:()=>18,acN:"Cota de malha (16) + escudo (+2)",at:[["Espada longa","F","1d8","cortante"],["Azagaia (arremesso)","F","1d6","perfurante"]],sp:["Carisma",0,2,2],ma:true},
  rod:{n:3,l:["Adestrar Animais","Atletismo","Intuição","Investigação","Natureza","Percepção","Furtividade","Sobrevivência"],eq:"Armadura de couro batido, cimitarra, espada curta, arco longo, 20 flechas, aljava, foco druídico (ramo de visco), pacote de aventureiro e 7 po",arm:"Armaduras leves e médias, escudos",ac:d=>12+d,acN:"Couro batido: 12 + Des",at:[["Arco longo","D","1d8","perfurante"],["Cimitarra","fin","1d6","cortante"],["Espada curta","fin","1d6","perfurante"]],sp:["Sabedoria",0,2,2],ma:true},
  rou:{n:4,l:["Acrobacia","Atletismo","Enganação","Intuição","Intimidação","Investigação","Percepção","Persuasão","Prestidigitação","Furtividade"],eq:"Armadura de couro, 2 adagas, espada curta, arco curto, 20 flechas, aljava, ferramentas de ladrão, pacote de assaltante e 8 po",arm:"Armaduras leves",ac:d=>11+d,acN:"Armadura de couro: 11 + Des",at:[["Espada curta","fin","1d6","perfurante"],["Arco curto","D","1d6","perfurante"],["Adaga","fin","1d4","perfurante"]],ma:true,exp:2}
};
/* Langues : règle maison de la table, commun + langue de l'espèce, sans choix. */
const SP_LANG = {aas:"Celestial", dra:"Dracônico", elf:"Élfico", gno:"Gnomo", gol:"Gigante", hal:"Halfling", nai:"Anão", orc:"Orc", tie:"Infernal"};
const langsOf = (c, sp) => ["Comum", SP_LANG[sp]].filter(Boolean).join(", ") + (c === "dru" ? ", Druídico" : "") + (c === "rou" ? ", Gíria dos Ladrões" : "");
const SPEED = {gol:"10,50 m"}, SIZE = {hal:"Pequeno",gno:"Pequeno",hum:"Médio ou Pequeno",tie:"Médio ou Pequeno",aas:"Médio ou Pequeno"};
const SPSKILL = {elf:["Intuição","Percepção","Sobrevivência"], hum:ALLSK};

/* ---------- Équipement libre (règles 2024, AideDD) ---------- */
/* Or de départ, option B de la classe (Guerrier : option C) ; historique : option B, 50 po. */
const GOLD = {bar:75,brd:90,clr:110,dru:50,ens:50,gue:155,mag:55,moi:50,occ:100,pal:150,rod:150,rou:100}, BG_GOLD = 50;
/* Maîtrises : armures L légères, M intermédiaires, H lourdes, S boucliers ; armes S courantes, M guerre, ML guerre légères, MFL guerre finesse ou légères. */
const ARMPROF = {bar:"LMS",brd:"L",clr:"LMS",dru:"LS",ens:"",gue:"LMHS",mag:"",moi:"",occ:"L",pal:"LMHS",rod:"LMS",rou:"L"};
const WPROF = {bar:"M",brd:"S",clr:"S",dru:"S",ens:"S",gue:"M",mag:"S",moi:"ML",occ:"S",pal:"M",rod:"M",rou:"MFL"};
/* Armures : [id, nom, type, CA de base, Force requise, désavantage Discrétion, prix] */
const ARMORS = [
  ["matel","Armadura acolchoada","L",11,0,1,5],["cuir","Armadura de couro","L",11,0,0,10],["clou","Armadura de couro batido","L",12,0,0,45],
  ["peau","Gibão de peles","M",12,0,0,10],["chem","Camisão de malha","M",13,0,0,50],["ecai","Brunea","M",14,0,1,50],["cuir2","Peitoral","M",14,0,0,400],["demi","Meia-armadura","M",15,0,1,750],
  ["brog","Cota de anéis","H",14,0,1,30],["cotte","Cota de malha","H",16,13,1,75],["clib","Cota de talas","H",17,15,1,200],["harn","Placas","H",18,15,1,1500]];
/* Armes : [id, nom, dés, type, propriétés, botte, cat S|M, distance, finesse, légère, prix] */
const WEAPONS = [
  ["baton","Bordão","1d6","contundente","Versátil (1d8)","Derrubar","S",0,0,0,.2],
  ["dague","Adaga","1d4","perfurante","Acuidade, Leve, Arremesso","Talho","S",0,1,1,2],
  ["gourd","Clava","1d4","contundente","Leve","Lentidão","S",0,0,1,.1],
  ["hachet","Machadinha","1d6","cortante","Leve, Arremesso","Irritar","S",0,0,1,5],
  ["javel","Azagaia","1d6","perfurante","Arremesso","Lentidão","S",0,0,0,.5],
  ["lance","Lança","1d6","perfurante","Arremesso, Versátil (1d8)","Enfraquecer","S",0,0,0,1],
  ["marlg","Martelo leve","1d4","contundente","Leve, Arremesso","Talho","S",0,0,1,2],
  ["masse","Maça","1d6","contundente","—","Enfraquecer","S",0,0,0,5],
  ["massue","Clava grande","1d8","contundente","Duas mãos","Empurrar","S",0,0,0,.2],
  ["serpe","Foice curta","1d4","cortante","Leve","Talho","S",0,0,1,1],
  ["arbl","Besta leve","1d8","perfurante","Recarga, Duas mãos, Munição (virotes)","Lentidão","S",1,0,0,25],
  ["arcc","Arco curto","1d6","perfurante","Duas mãos, Munição (flechas)","Irritar","S",1,0,0,25],
  ["flech","Dardo","1d4","perfurante","Acuidade, Arremesso","Irritar","S",1,1,0,.05],
  ["frond","Funda","1d4","contundente","Munição (balas)","Lentidão","S",1,0,0,.1],
  ["cimet","Cimitarra","1d6","cortante","Acuidade, Leve","Talho","M",0,1,1,25],
  ["coutil","Glaive","1d10","cortante","Alcance, Duas mãos, Pesada","Raspão","M",0,0,0,20],
  ["e2m","Espada grande","2d6","cortante","Duas mãos, Pesada","Raspão","M",0,0,0,50],
  ["ecour","Espada curta","1d6","perfurante","Acuidade, Leve","Irritar","M",0,1,1,10],
  ["elong","Espada longa","1d8","cortante","Versátil (1d10)","Enfraquecer","M",0,0,0,15],
  ["fleau","Mangual","1d8","contundente","—","Enfraquecer","M",0,0,0,10],
  ["fouet","Chicote","1d4","cortante","Alcance, Acuidade","Lentidão","M",0,1,0,2],
  ["h2m","Machado grande","1d12","cortante","Duas mãos, Pesada","Trespassar","M",0,0,0,30],
  ["hache","Machado de batalha","1d8","cortante","Versátil (1d10)","Derrubar","M",0,0,0,10],
  ["halle","Alabarda","1d10","cortante","Alcance, Duas mãos, Pesada","Trespassar","M",0,0,0,20],
  ["larcon","Lança de cavalaria","1d10","perfurante","Alcance, Duas mãos, Pesada","Derrubar","M",0,0,0,10],
  ["maill","Malho","2d6","contundente","Duas mãos, Pesada","Derrubar","M",0,0,0,10],
  ["marg","Martelo de guerra","1d8","contundente","Versátil (1d10)","Empurrar","M",0,0,0,15],
  ["morg","Maça estrela","1d8","perfurante","—","Enfraquecer","M",0,0,0,15],
  ["picg","Picareta de guerra","1d8","perfurante","Versátil (1d10)","Enfraquecer","M",0,0,0,5],
  ["pique","Pique","1d10","perfurante","Alcance, Duas mãos, Pesada","Empurrar","M",0,0,0,5],
  ["rapi","Rapieira","1d8","perfurante","Acuidade","Irritar","M",0,1,0,25],
  ["trid","Tridente","1d8","perfurante","Arremesso, Versátil (1d10)","Derrubar","M",0,0,0,5],
  ["arbp","Besta de mão","1d6","perfurante","Recarga, Leve, Munição (virotes)","Irritar","M",1,0,1,75],
  ["arblo","Besta pesada","1d10","perfurante","Recarga, Duas mãos, Pesada, Munição (virotes)","Empurrar","M",1,0,0,50],
  ["arcl","Arco longo","1d8","perfurante","Duas mãos, Pesada, Munição (flechas)","Lentidão","M",1,0,0,50],
  ["sarb","Zarabatana","1","perforant","Recarga, Munição (agulhas)","Irritar","M",1,0,0,10]];
/* Matériel : [id, nom, catégorie, prix, note] */
const GEAR = [
  ["bouc","Escudo","arm",10,"+2 na CA"],
  ["fleches","Flechas (20)","mun",1,""],["carreaux","Virotes (20)","mun",1,""],["billes","Balas de funda (20)","mun",.04,""],["dards","Agulhas de zarabatana (50)","mun",1,""],
  ["carquois","Aljava","mun",1,"contém 20 flechas"],["etui","Estojo de virotes","mun",1,"contém 20 virotes"],
  ["f-bag","Foco arcano: varinha","foc",10,"mago, feiticeiro, bruxo"],["f-bat","Foco arcano: cajado","foc",5,"também serve de bordão"],["f-cri","Foco arcano: cristal","foc",10,""],["f-orb","Foco arcano: orbe","foc",20,""],["f-sce","Foco arcano: cetro","foc",10,""],
  ["d-if","Foco druídico: varinha de teixo","foc",10,"druida, patrulheiro"],["d-bat","Foco druídico: cajado de madeira","foc",5,""],["d-houx","Foco druídico: ramo de azevinho","foc",1,""],
  ["s-amu","Símbolo sagrado: amuleto","foc",5,"clérigo, paladino"],["s-emb","Símbolo sagrado: emblema","foc",5,""],["s-rel","Símbolo sagrado: relicário","foc",5,""],
  ["i-chal","Charamela","ins",2,"um instrumento serve de foco ao bardo"],["i-cor","Trompa","ins",3,""],["i-cornm","Gaita de foles","ins",30,""],["i-flute","Flauta","ins",2,""],["i-pan","Flauta de pã","ins",12,""],["i-luth","Alaúde","ins",35,""],["i-lyre","Lira","ins",30,""],["i-tamb","Tambor","ins",6,""],["i-tymp","Saltério","ins",25,""],["i-viole","Viola","ins",30,""],
  ["o-vol","Ferramentas de ladrão","out",25,"fechaduras e armadilhas"],["o-herb","Kit de herbalismo","out",5,""],["o-deg","Kit de disfarce","out",25,""],["o-contr","Kit de falsificação","out",15,""],["o-nav","Instrumentos de navegador","out",25,""],["o-emp","Kit de envenenador","out",50,""],
  ["p-exp","Pacote de aventureiro","sac",10,"o necessário para viajar"],["p-sout","Pacote de explorador de masmorras","sac",12,"o necessário para descer sob a terra"],["p-cam","Pacote de assaltante","sac",16,""],["p-ecc","Pacote de sacerdote","sac",33,""],["p-dip","Pacote de diplomata","sac",39,""],["p-art","Pacote de artista","sac",40,""],["p-eru","Pacote de estudioso","sac",40,""],
  ["potion","Poção de cura","mat",50,"recupera 2d4 + 2 PV"],["trousse","Kit de primeiros socorros","mat",5,"estabiliza sem teste"],["rations","Rações (1 dia)","mat",.5,""],["outre","Odre cheio","mat",.2,""],["torche","Tocha","mat",.01,""],
  ["corde","Corda","mat",1,""],["grappin","Gancho de escalada","mat",2,""],["pied","Pé de cabra","mat",2,""],["escal","Kit de escalada","mat",25,""],["lant","Lanterna furta-fogo","mat",5,""],["huile","Óleo (frasco)","mat",.1,""],
  ["couch","Saco de dormir","mat",1,""],["couv","Cobertor","mat",.5,""],["tente","Barraca","mat",2,""],["chaine","Corrente","mat",5,""],["menot","Algemas","mat",2,""],["miroir","Espelho","mat",5,""],
  ["livre","Livro","mat",25,""],["parch","Pergaminho","mat",.1,""],["encre","Tinta","mat",10,""],["plume","Caneta tinteiro","mat",.02,""],["robe","Túnica","mat",1,""],["tenue","Roupa de viajante","mat",2,""],["habits","Roupas finas","mat",15,""],["vue","Luneta","mat",1000,""]];
const SHOP_CATS = [["arm","Armaduras e escudo"],["ws","Armas simples"],["wm","Armas marciais"],["mun","Munição"],["foc","Focos"],["ins","Instrumentos musicais"],["out","Ferramentas"],["sac","Pacotes prontos"],["mat","Equipamento de aventura"]];
const ITEM = {};
ARMORS.forEach(([id, n, t, b, f, d, p]) => ITEM[id] = {id, n, cat:"arm", p, kind:"armor", t, b, f, d, info:`CA ${b}${t === "L" ? " + Des" : t === "M" ? " + Des (máx. 2)" : ""}${f ? ", Força " + f : ""}${d ? ", desvantagem em Furtividade" : ""}`});
WEAPONS.forEach(([id, n, dice, ty, pr, ma, c, rg, fin, li, p]) => ITEM[id] = {id, n, cat:c === "S" ? "ws" : "wm", p, kind:"weapon", dice, ty, c, rg, fin, li, info:`${dice} ${ty} · ${pr} · maestria: ${ma}`});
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
  {id:"vetements", n:"Roupas de viagem", t:"N", p:2, d:"Sem armadura: CA 10 + Des. Lã resistente e capa com capuz."},
  {id:"cuir", n:"Armadura de couro", t:"L", p:10, d:"Armadura leve: CA 11 + Des. Não atrapalha nem a furtividade nem as magias."},
  {id:"chem", n:"Camisão de malha", t:"M", p:50, d:"Armadura média: CA 13 + Des (no máximo +2). Mais segura, mas é preciso saber usá-la."},
  {id:"robe-cape", n:"Túnica e Manto de Proteção", t:"N", p:1, u:true, d:"Incomum. Sem armadura: CA 10 + Des, +1 graças ao manto, e +1 em todos os seus testes de resistência (link). Você paga a túnica (1 po); o manto é presente, e conta como seu objeto incomum."}];
const ST_G = [
  {id:"g-cuir", n:"Luvas de couro", p:1, d:"Simples luvas de couro marrom. Sem efeito de jogo."},
  {id:"g-fourr", n:"Mitenes forradas", p:1, d:"Mitenes forradas de pele, para o inverno. Sem efeito de jogo."},
  {id:"g-maille", n:"Manoplas de malha", p:5, d:"Manoplas de malha. Sem efeito de jogo."},
  {id:"g-cav", n:"Luvas de cavaleiro", p:2, d:"Luvas longas de couro para segurar as rédeas. Sem efeito de jogo."}];
const ST_B = [
  {id:"", n:"Botas de viagem", p:0, d:"Botas de couro resistentes, para a estrada. Presente para todos. Sem efeito de jogo."},
  {id:"b-fourr", n:"Botas forradas", p:1, d:"Botas forradas de pele, para a neve do desfiladeiro. Sem efeito de jogo."},
  {id:"b-cav", n:"Botas de cavaleiro", p:2, d:"Botas altas de couro, para a sela e os estribos. Sem efeito de jogo."},
  {id:"b-ferr", n:"Botas ferradas", p:2, d:"Solas com cravos, bico reforçado: firmes no gelo e na rocha. Sem efeito de jogo."}];
const ST_S = [
  {id:"besace", n:"Bolsa a tiracolo", p:1, d:"Bolsa de couro usada a tiracolo. Conteúdo: a definir pelo Mestre do Jogo."},
  {id:"sac-dos", n:"Mochila", p:2, d:"Mochila de lona com alças e cobertor enrolado. Conteúdo: a definir pelo Mestre do Jogo."}];
const ST_U = [
  {id:"b-elf", n:"Botas Élficas", r:"bottes", d:"Seus passos não fazem barulho, em qualquer superfície; vantagem nos testes de Destreza (Furtividade)."},
  {id:"b-gel", n:"Botas das Terras Invernais", r:"bottes", lien:true, d:"Resistência a frio; você suporta −18 °C; gelo e neve não são terreno difícil para você (link)."},
  {id:"b-sept", n:"Botas de Sete Léguas", r:"bottes", lien:true, d:"Deslocamento de 9 m, nunca reduzido pela carga ou pela armadura pesada; salto de 9 m por 3 m de deslocamento, uma vez por turno (link)."},
  {id:"g-nage", n:"Luvas de Natação e Escalada", r:"gants", lien:true, d:"Deslocamentos de escalada e natação iguais ao seu deslocamento; +5 nos testes de Força (Atletismo) para escalar ou nadar (link)."}];
const PROP_TXT = {"Acuidade":"usa-se com Destreza, se for melhor", "Leve":"permite um ataque extra com uma 2ª arma leve", "Arremesso":"também pode ser arremessada", "Versátil":"mais dano empunhada com as duas mãos", "Duas mãos":"empunha-se com as duas mãos", "Pesada":"desvantagem se sua Força (ou sua Destreza, para uma arma à distância) for menor que 13", "Recarga":"um único disparo por ação", "Munição":"dispara munição (20 incluídas)", "Alcance":"ataca a 3 m"};
const propText = pr => pr.split(", ").map(p => { const k = Object.keys(PROP_TXT).find(x => p.startsWith(x)); return k ? PROP_TXT[k] : ""; }).filter(Boolean).join("; ");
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
  if (m) L.push(m.n); if (r) L.push(r.n + ", " + (ammoOf(r) || "20 munições")); if (a) L.push(a.n);
  L.push(u && u.r === "bottes" ? u.n : (ST_B.find(x => x.id === g.b) || ST_B[0]).n);
  if (u && u.r === "gants") L.push(u.n); else if (gl) L.push(gl.n);
  if (sc) L.push(sc.n + " (conteúdo a definir)"); if (g.pot) L.push(g.pot + (g.pot > 1 ? " poções" : " poção") + " de cura");
  if (c === "mag") L.push("grimório (de classe)");
  return L.join(", ") + "; bolsa: " + Math.max(0, stPurse()) + " po";
}

/* ---------- Sorts (listes du SRD 5.2, noms d'AideDD) ---------- */
const SPELLS = {
  brd:{c:["Globos de Luz","Luz","Mãos Mágicas","Consertar","Mensagem","Ilusão Menor","Prestidigitação","Lampejo Estelar","Golpe Certeiro","Zombaria Viciosa"],
       l:["Amizade Animal","Perdição","Enfeitiçar Pessoa","Leque Cromático","Comando","Compreender Idiomas","Curar Ferimentos","Detectar Magia","Disfarçar-se","Sussurros Dissonantes","Fogo das Fadas","Queda Suave","Palavra Curativa","Heroísmo","Riso Histérico de Tasha","Identificação","Escrita Ilusória","Passos Longos","Imagem Silenciosa","Sono","Falar com Animais","Onda Trovejante","Servo Invisível"]},
  clr:{c:["Orientação","Luz","Consertar","Resistência","Chama Sagrada","Poupar os Moribundos","Taumaturgia"],
       l:["Perdição","Bênção","Comando","Criar ou Destruir Água","Curar Ferimentos","Detectar o Bem e o Mal","Detectar Magia","Detectar Veneno e Doença","Raio Guiador","Palavra Curativa","Infligir Ferimentos","Proteção contra o Bem e o Mal","Purificar Alimentos e Bebidas","Santuário","Escudo da Fé"]},
  dru:{c:["Arte Druídica","Elementalismo","Orientação","Consertar","Mensagem","Rajada de Veneno","Produzir Chama","Resistência","Bordão Místico","Poupar os Moribundos","Lampejo Estelar","Chicote de Espinhos","Estrondo"],
       l:["Amizade Animal","Enfeitiçar Pessoa","Criar ou Destruir Água","Curar Ferimentos","Detectar Magia","Detectar Veneno e Doença","Constrição","Fogo das Fadas","Névoa Obscurecente","Bom Fruto","Palavra Curativa","Faca de Gelo","Salto","Passos Longos","Proteção contra o Bem e o Mal","Purificar Alimentos e Bebidas","Onda Trovejante"],
       note:"Falar com Animais está sempre preparada (Druídico) e não conta."},
  ens:{c:["Respingo Ácido","Toque Arrepiante","Globos de Luz","Elementalismo","Raio de Fogo","Luz","Mãos Mágicas","Consertar","Mensagem","Ilusão Menor","Rajada de Veneno","Prestidigitação","Raio de Gelo","Toque Chocante","Explosão Feiticeira","Golpe Certeiro"],
       l:["Mãos Flamejantes","Enfeitiçar Pessoa","Orbe Cromático","Leque Cromático","Compreender Idiomas","Detectar Magia","Disfarçar-se","Recuo Acelerado","Vitalidade Falsa","Queda Suave","Névoa Obscurecente","Área Escorregadia","Faca de Gelo","Salto","Armadura Arcana","Mísseis Mágicos","Raio Nauseante","Escudo","Imagem Silenciosa","Sono","Onda Trovejante"]},
  mag:{c:["Respingo Ácido","Toque Arrepiante","Globos de Luz","Elementalismo","Raio de Fogo","Luz","Mãos Mágicas","Consertar","Mensagem","Ilusão Menor","Rajada de Veneno","Prestidigitação","Raio de Gelo","Toque Chocante","Golpe Certeiro"],
       l:["Alarme","Mãos Flamejantes","Enfeitiçar Pessoa","Orbe Cromático","Leque Cromático","Compreender Idiomas","Detectar Magia","Disfarçar-se","Recuo Acelerado","Vitalidade Falsa","Queda Suave","Convocar Familiar","Disco Flutuante de Tenser","Névoa Obscurecente","Área Escorregadia","Riso Histérico de Tasha","Faca de Gelo","Identificação","Escrita Ilusória","Salto","Passos Longos","Armadura Arcana","Mísseis Mágicos","Proteção contra o Bem e o Mal","Raio Nauseante","Escudo","Imagem Silenciosa","Sono","Onda Trovejante","Servo Invisível"],
       book:6, note:"Seis magias no grimório; a cada dia, ele prepara quatro."},
  occ:{c:["Toque Arrepiante","Rajada Mística","Mãos Mágicas","Ilusão Menor","Rajada de Veneno","Prestidigitação","Golpe Certeiro"],
       l:["Perdição","Enfeitiçar Pessoa","Compreender Idiomas","Detectar Magia","Recuo Acelerado","Repreensão Infernal","Bruxaria","Riso Histérico de Tasha","Escrita Ilusória","Proteção contra o Bem e o Mal","Falar com Animais","Servo Invisível"]},
  pal:{c:[], l:["Bênção","Comando","Curar Ferimentos","Detectar o Bem e o Mal","Detectar Magia","Detectar Veneno e Doença","Favor Divino","Destruição Divina","Heroísmo","Proteção contra o Bem e o Mal","Purificar Alimentos e Bebidas","Destruição Escaldante","Escudo da Fé"]},
  rod:{c:[], l:["Alarme","Amizade Animal","Curar Ferimentos","Detectar Magia","Detectar Veneno e Doença","Golpe Constritor","Constrição","Névoa Obscurecente","Bom Fruto","Marca do Caçador","Salto","Passos Longos","Falar com Animais"]}
};
/* Sélection de départ (décision du Maître du Jeu) : assez de choix, pas toute la liste. Tous ces noms viennent des listes ci-dessus. */
const SPELL_SEL = {
  brd:{c:["Zombaria Viciosa","Luz","Mãos Mágicas","Ilusão Menor","Prestidigitação","Mensagem"], l:["Palavra Curativa","Curar Ferimentos","Enfeitiçar Pessoa","Sono","Sussurros Dissonantes","Riso Histérico de Tasha","Heroísmo","Fogo das Fadas","Detectar Magia"]},
  clr:{c:["Chama Sagrada","Orientação","Luz","Taumaturgia","Poupar os Moribundos","Resistência"], l:["Curar Ferimentos","Palavra Curativa","Bênção","Escudo da Fé","Raio Guiador","Comando","Santuário","Detectar Magia"]},
  dru:{c:["Arte Druídica","Bordão Místico","Chicote de Espinhos","Produzir Chama","Orientação","Estrondo"], l:["Curar Ferimentos","Palavra Curativa","Constrição","Fogo das Fadas","Onda Trovejante","Bom Fruto","Névoa Obscurecente","Amizade Animal","Detectar Magia"]},
  ens:{c:["Raio de Fogo","Raio de Gelo","Toque Chocante","Luz","Mãos Mágicas","Prestidigitação","Ilusão Menor","Toque Arrepiante"], l:["Mísseis Mágicos","Escudo","Mãos Flamejantes","Sono","Enfeitiçar Pessoa","Armadura Arcana"]},
  mag:{c:["Raio de Fogo","Raio de Gelo","Mãos Mágicas","Luz","Prestidigitação","Ilusão Menor"], l:["Mísseis Mágicos","Escudo","Armadura Arcana","Sono","Mãos Flamejantes","Detectar Magia","Convocar Familiar","Área Escorregadia","Enfeitiçar Pessoa","Recuo Acelerado"]},
  occ:{c:["Rajada Mística","Mãos Mágicas","Ilusão Menor","Prestidigitação","Toque Arrepiante"], l:["Bruxaria","Repreensão Infernal","Enfeitiçar Pessoa","Recuo Acelerado","Proteção contra o Bem e o Mal","Riso Histérico de Tasha"]},
  pal:{c:[], l:["Bênção","Curar Ferimentos","Destruição Divina","Escudo da Fé","Favor Divino","Heroísmo"]},
  rod:{c:[], l:["Marca do Caçador","Curar Ferimentos","Constrição","Golpe Constritor","Bom Fruto","Amizade Animal"]}};
Object.entries(SPELL_SEL).forEach(([k, v]) => { ["c", "l"].forEach(t => { const bad = v[t].filter(n => !SPELLS[k][t].includes(n)); if (bad.length) console.warn("Magia fora da lista", k, bad); SPELLS[k][t] = v[t]; }); });
const spellPick = c => { const S = state.sh.spells = state.sh.spells || {}, o = S[c] = S[c] || {}; o.c = o.c || []; o.l = o.l || []; return o; };
const MI_CLS = {aco:"clr", gui:"dru", sag:"mag"};
const LIN_SP = {elf:[["Globos de Luz"],["Prestidigitação"],["Arte Druídica"]], gno:[["Ilusão Menor"],["Consertar","Prestidigitação"]], tie:[["Rajada de Veneno"],["Toque Arrepiante"],["Raio de Fogo"]]};
const INVOC = [["Armadura de Sombras","você lança armadura arcana em si mesma sem gastar espaço (CA 13 + Des)"],["Mente Sobrenatural","vantagem nos testes de resistência de Constituição para manter a concentração"],["Pacto da Corrente","convocar familiar sem gastar espaço, com formas especiais; o familiar pode atacar no seu lugar"],["Pacto da Lâmina","você conjura uma arma de pacto corpo a corpo, Carisma para o ataque e o dano"],["Pacto do Tomo","um livro com 3 truques e 2 rituais de nível 1 de qualquer classe, a escolher com o Mestre do Jogo"]];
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
  out.perc = 10 + out.skills.find(x => x.n === "Percepção").m;
  if (!C) return out;
  const con = modOf("Constituição"), dex = modOf("Destreza"), wis = modOf("Sabedoria");
  out.hp = C.dv + con + (sp === "nai" ? 1 : 0);
  const buy = state.sh.eqMode === "buy", stm = state.sh.eqMode === "start";
  if (stm) {
    const g = ensureSt(), a = ST_A.find(x => x.id === g.a);
    let base, note;
    const unarm = () => c === "bar" ? [10 + dex + con, "Defesa sem Armadura: 10 + Des + Con"] : c === "moi" ? [10 + dex + wis, "Defesa sem Armadura: 10 + Des + Sab"] : [10 + dex, "Sem armadura: 10 + Des"];
    if (a && a.t === "L" && armOk(c, ITEM.cuir)) { base = 11 + dex; note = a.n + ": 11 + Des"; }
    else if (a && a.t === "M" && armOk(c, ITEM.chem)) { base = 13 + Math.min(dex, 2); note = a.n + ": 13 + Des (máx. 2)"; }
    else { [base, note] = unarm(); if (a) note = a.n + "; " + note; }
    if (g.a === "robe-cape") { base += 1; note += " + 1 (Manto de Proteção)"; }
    out.ac = base; out.acN = note;
  } else if (buy) {
    const cart = state.sh.cart || {}, has = id => (cart[id] || 0) > 0;
    const armors = ARMORS.map(a => ITEM[a[0]]).filter(it => has(it.id) && armOk(c, it));
    const shield = has("bouc") && armOk(c, ITEM.bouc) && c !== "moi";
    const acOf = it => it.t === "L" ? it.b + dex : it.t === "M" ? it.b + Math.min(dex, 2) : it.b;
    const best = armors.sort((a, b) => acOf(b) - acOf(a))[0];
    let base, note;
    let warn = "";
    if (best) { base = acOf(best); note = `${best.n}: ${best.b}${best.t === "L" ? " + Des" : best.t === "M" ? " + Des (máx. 2)" : ""}`; if (best.f && scoreOf(0) < best.f) warn = `; Force ${best.f} exigida, senão deslocamento −3 m`; }
    else if (c === "bar") { base = 10 + dex + con; note = "Defesa sem Armadura: 10 + Des + Con"; }
    else if (c === "moi" && !has("bouc")) { base = 10 + dex + wis; note = "Defesa sem Armadura: 10 + Des + Sab"; }
    else { base = 10 + dex; note = "Sem armadura: 10 + Des"; }
    out.ac = base + (shield ? 2 : 0); out.acN = note + (shield ? " + escudo (+2)" : "") + warn;
  } else {
    const a = state.sh.aBase, it = a && a !== "none" && ITEM[a];
    if (it && armOk(c, it)) {
      const sh = kitHasShield(c), base = it.t === "L" ? it.b + dex : it.t === "M" ? it.b + Math.min(dex, 2) : it.b;
      out.ac = base + (sh ? 2 : 0); out.acN = `${it.n}: ${it.b}${it.t === "L" ? " + Des" : it.t === "M" ? " + Des (máx. 2)" : ""}${sh ? " + escudo (+2)" : ""}${it.f && scoreOf(0) < it.f ? "; Força " + it.f + " exigida, senão deslocamento −3 m" : ""}`;
    } else if (a === "none") {
      const sh = kitHasShield(c);
      if (c === "bar") { out.ac = 10 + dex + con; out.acN = "Defesa sem Armadura: 10 + Des + Con"; }
      else if (c === "moi") { out.ac = 10 + dex + wis; out.acN = "Defesa sem Armadura: 10 + Des + Sab"; }
      else { out.ac = 10 + dex; out.acN = "Sem armadura: 10 + Des"; }
      if (sh) { out.ac += 2; out.acN += " + escudo (+2)"; }
    } else { out.ac = K.ac(dex, con, wis); out.acN = K.acN; }
  }
  out.init = dex; out.speed = (sp === "elf" && LINEAGE.elf.o.indexOf(state.sh.lin) === 2) ? "10,5 m" : (SPEED[sp] || "9 m"); out.size = HEIGHT[sp] ? ((HEIGHT[sp][state.a.hcat] ? state.a.hcat : Object.keys(HEIGHT[sp])[0]) === "P" ? "Pequeno" : "Médio") : (SIZE[sp] || "Médio");
  const capeS = state.sh.eqMode === "start" && ensureSt().a === "robe-cape" ? 1 : 0;
  out.saves = ABIL.map(a => ({n:a, p:SAVES[c].includes(a), m:modOf(a) + (SAVES[c].includes(a) ? P : 0) + capeS}));
  out.attacks = attackList(c).map(([n, t, d, ty, pf]) => {
    const m = t === "F" ? modOf("Força") : t === "D" ? dex : Math.max(modOf("Força"), dex);
    return {n, b:sgn(m + (pf === false ? 0 : P)), d:`${d}${m ? (m > 0 ? " + " + m : " − " + (-m)) : ""} ${ty}${pf === false ? " (arma sem proficiência)" : ""}`, ma:state.sh.mastery === n};
  });
  if (c === "rou") out.attacks.push({n:"Ataque Furtivo", b:"—", d:"+1d6, uma vez por turno (vantagem ou aliado adjacente ao alvo)"});
  if (K.sp) { const [a, ca, pr, sl, note] = K.sp, m = modOf(a); out.spell = {a, dd:8 + m + P, at:sgn(m + P), ca, pr, sl, note}; }
  out.eq = state.sh.eqMode === "start" ? stText(c) : state.sh.eqMode === "buy" ? cartText(c) : kitEqText(c); out.arm = K.arm;
  if (state.sh.eqMode === "start") { out.purse = Math.max(0, stPurse()); const U = ST_U.find(x => x.id === ensureSt().u); out.unc = ensureSt().a === "robe-cape" ? "Manto de Proteção: +1 na CA e nos testes de resistência (link)" : U ? U.n + ": " + U.d : ""; }
  const sm = spellMax(c);
  if (sm) { const pk = spellPick(c); out.spells = {c:pk.c.slice(), l:pk.l.slice(), book:!!(SPELLS[c] && SPELLS[c].book)}; } out.linSp = linSpells(); if (miCls()) { const m = miPick(); out.mi = {c:m.c.slice(), l:m.l.slice()}; } if (c === "occ") out.invoc = state.sh.inv ? INVOC.find(x => x[0] === state.sh.inv) : null; out.feat = state.bg ? BACKGROUNDS[state.bg].f : "";
  out.tool = state.bg ? (toolChoice() && state.sh.tool ? state.sh.tool : BACKGROUNDS[state.bg].o) : "";
  out.lin = state.sh.lin || "";
  out.langs = langsOf(c, sp);
  return out;
}

const wTuple = (c, it) => { const monkW = c === "moi" && !it.rg && (it.c === "S" || it.li); return [it.n, it.rg ? "D" : (it.fin || monkW) ? "fin" : "F", monkW && ["1d4", "1"].includes(it.dice) ? "1d6" : it.dice, it.ty, wpnProf(c, it)]; };
const kitArmorName = c => { const n = (KIT[c].acN || "").split(":")[0]; return ARMORS.some(a => a[1] === n) ? n : ""; };
const kitHasShield = c => /escudo/i.test(KIT[c].eq) && c !== "moi";
const wRow = name => WEAPONS.find(w => w[1] === String(name).replace(/ \(arremesso\)$/, ""));
const isRangedRow = w => !!w[7] || /Arremesso/.test(w[4]);
const kitMelee = c => (KIT[c].at || []).find(a => { const w = wRow(a[0]); return w && !w[7] && !/\(arremesso\)/.test(a[0]); }) || null;
const kitRange = c => (KIT[c].at || []).find(a => { const w = wRow(a[0]); return w && (w[7] || /\(arremesso\)/.test(a[0])); }) || null;
const AMMO = {"flechas":"aljava com 20 flechas", "virotes":"estojo com 20 virotes", "balas":"20 balas de funda", "agulhas":"50 agulhas"};
const ammoOf = it => { const m = (WEAPONS.find(w => w[0] === it.id) || [])[4] || ""; const k = Object.keys(AMMO).find(a => m.includes("(" + a + ")")); return k ? AMMO[k] : ""; };
const rTuple = (c, it) => { const t = wTuple(c, it); if (!it.rg) t[0] = it.n + " (arremesso)"; return t; };
function kitEqText(c) {
  let t = KIT[c].eq; const m = state.sh.wMelee && ITEM[state.sh.wMelee], r = state.sh.wRange && ITEM[state.sh.wRange], a = state.sh.aBase;
  const swap = (from, to) => { const re = new RegExp("(\\d+\\s+)?" + from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "s?", "i"); if (re.test(t)) { t = t.replace(re, to.charAt(0).toLowerCase() + to.slice(1)); return true; } return false; };
  const km = kitMelee(c), kr = kitRange(c);
  if (m && km) swap(km[0], m.n);
  if (r) { const lab = r.n + (ammoOf(r) ? ", " + ammoOf(r) : ""); if (!(kr && swap(kr[0].replace(/ \(arremesso\)$/, ""), lab))) t = lab + ", " + t; }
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
    if (!L.length) L.push(["Mãos nuas", "F", "1", "contundente"]);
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
  if (!L.length) L.push(["Mãos nuas", "F", "1", "contundente"]);
  return L;
}
function cartSpent() { const cart = state.sh.cart || {}; return Object.entries(cart).reduce((t, [id, q]) => t + (ITEM[id] ? ITEM[id].p * q : 0), 0); }
function budget(c) { return (GOLD[c] || 0) + BG_GOLD; }
function cartText(c) {
  const cart = state.sh.cart || {};
  const items = Object.entries(cart).filter(([id, q]) => q > 0 && ITEM[id]).map(([id, q]) => (q > 1 ? q + " × " : "") + ITEM[id].n);
  if (c === "mag") items.push("grimório (de classe)");
  const left = budget(c) - cartSpent();
  return (items.length ? items.join(", ") : "nada ainda") + "; bolsa: " + fmtPo(Math.max(0, left));
}
function renderGear() {
  const box = $("#gear"); if (!box) return;
  box.replaceChildren();
  const c = curCls();
  box.append(el("div", {class:"giftbox"}, el("b", {text:"Um objeto só seu. "}), "Além do que você escolher aqui, o Mestre do Jogo vai entregar ao seu personagem um objeto que pertence só a ele, depois que sua ficha, seu caderno e seus prompts forem enviados."));
  if (!c) { box.append(el("p", {class:"empty", text:"Escolha primeiro uma classe (etapa 1)."})); return; }
  const g = ensureSt(), left = stPurse();
  const upd = () => { save(); renderGear(); renderSheet(); refreshSummary(); renderChoices(); };
  box.append(el("p", {class:"hint"}, el("b", {text:"Como fazer"}), "Você tem 150 po. Escolha uma arma corpo a corpo, uma arma à distância, uma armadura, luvas, botas e uma mochila. As botas de viagem são presente. O que sobrar é a sua bolsa no começo da partida. Os itens que sua classe não sabe usar aparecem em cinza, com o motivo."));
  box.append(el("div", {class:"purse2" + (left < 0 ? " over" : ""), role:"status"}, el("span", {}, "Gasto ", el("b", {text:stCost() + " po"})), el("span", {}, "Bolsa restante ", el("span", {class:"big", text:left + " po"}))));
  const icon = id => id ? el("img", {class:"gi", src:`../img/equip/${id}.webp`, alt:"", loading:"lazy", onerror:function () { this.replaceWith(el("span", {class:"gi empty"})); }}) : el("span", {class:"gi empty"});
  const row = (key, label, opts, cur, desc) => {
    const sel = el("select", {id:"st-" + key}, el("option", {value:"", text:"— escolher —"}));
    opts.forEach(o => { const op = el("option", {value:o.v, text:o.t}); if (o.off) op.disabled = true; sel.append(op); });
    sel.value = cur || "";
    sel.addEventListener("change", () => { g[key] = sel.value; if (key === "a" && sel.value === "robe-cape") g.u = ""; upd(); });
    return el("div", {class:"gearrow"}, icon(cur), el("div", {}, el("label", {for:"st-" + key, text:label}), sel, desc ? el("div", {class:"gd"}, ...desc) : null));
  };
  const heavyNote = w => /Pesada/.test(w[4]) ? (w[7] ? scoreOf(1) : scoreOf(0)) < 13 : false;
  const RANGE = {arcc:"distância 24/96 m", arbl:"distância 24/96 m", dague:"arremesso 6/18 m", lance:"arremesso 6/18 m"};
  const wStat = (id, w) => [`${w[2]} ${w[3]}`, w[4] && w[4] !== "—" ? w[4] : "", RANGE[id] || ""].filter(Boolean).join(" · ");
  const wOpt = ([id, p]) => { const w = stW(id), it = ITEM[id], ok = wpnProf(c, it); return {v:id, t:`${w[1]} — ${wStat(id, w)} — ${p} po${ok ? "" : " (sem proficiência para a sua classe)"}`, off:!ok}; };
  const cmp = (title, head, rows) => el("details", {class:"cmp"}, el("summary", {text:title}), el("div", {class:"cmp-w"}, el("table", {}, el("thead", {}, el("tr", {}, ...head.map(h => el("th", {text:h})))), el("tbody", {}, ...rows.map(r => el("tr", {class:r.off ? "off" : ""}, ...r.c.map(x => el("td", {text:x}))))))));
  const wRows = L => L.map(([id, p]) => { const w = stW(id); return {off:!wpnProf(c, ITEM[id]), c:[w[1], `${w[2]} ${w[3]}`, [w[4] && w[4] !== "—" ? w[4] : "—", RANGE[id] || ""].filter(Boolean).join(" · "), w[5], p + " po"]}; });
  const wDesc = id => { if (!id) return null; const w = stW(id), p = (ST_M.concat(ST_R).find(x => x[0] === id) || [])[1]; return [el("span", {class:"pr", text:p + " po · "}), `${w[2]} ${w[3]}${w[4] && w[4] !== "—" ? " · " + w[4] : ""}. `, propText(w[4]) ? "Em resumo: " + propText(w[4]) + ". " : "", `Maestria: ${w[5]}.`, RANGE[id] ? ` ${RANGE[id][0].toUpperCase() + RANGE[id].slice(1)}.` : "", heavyNote(w) ? el("span", {class:"warn", text:" Arma pesada: com menos de 13, você ataca com desvantagem."}) : ""]; };
  box.append(row("m", "Arma corpo a corpo", ST_M.map(wOpt), g.m, wDesc(g.m)));
  box.append(cmp("Comparar as 10 armas corpo a corpo", ["Arma", "Dano", "Propriedades", "Maestria", "Preço"], wRows(ST_M)));
  box.append(row("r", "Arma à distância (+ 20 munições, 1 po)", ST_R.map(wOpt), g.r, wDesc(g.r)));
  box.append(cmp("Comparar as armas à distância", ["Arma", "Dano", "Propriedades", "Maestria", "Preço"], wRows(ST_R)));
  const ACT = {vetements:"CA 10 + Des", cuir:"CA 11 + Des", chem:"CA 13 + Des (máx. +2)", "robe-cape":"CA 10 + Des + 1, resistência +1"};
  const aOk = a => a.t === "N" || (a.t === "L" ? armOk(c, ITEM.cuir) : armOk(c, ITEM.chem));
  const aOpt = a => { const ok = aOk(a); return {v:a.id, t:`${a.n} — ${ACT[a.id]} — ${a.p} po${ok ? "" : " (sua classe não sabe usá-la)"}`, off:!ok}; };
  const A = ST_A.find(x => x.id === g.a);
  const aRow = row("a", "Armadura ou roupa", ST_A.map(aOpt), g.a, A ? [el("span", {class:"pr", text:A.p + " po · "}), A.d, (c === "bar" || c === "moi") && A.t === "N" ? ` Sua classe tem Defesa sem Armadura: vale a melhor CA.` : ""] : null);
  box.append(aRow, cmp("Comparar as armaduras", ["Armadura", "Tipo", "Classe de armadura", "Preço"], ST_A.map(a => ({off:!aOk(a), c:[a.n, a.t === "N" ? "nenhuma" : a.t === "L" ? "leve" : "média", ACT[a.id], a.p + " po"]}))));
  const G = ST_G.find(x => x.id === g.g);
  if (g.u === "g-nage") box.append(el("div", {class:"gearrow"}, icon("g-nage"), el("div", {}, el("label", {text:"Luvas"}), el("div", {class:"gd", text:"Suas Luvas de Natação e Escalada (objeto incomum) substituem o par de luvas."}))));
  else box.append(row("g", "Luvas", ST_G.map(x => ({v:x.id, t:`${x.n} — ${x.p} po`})), g.g, G ? [el("span", {class:"pr", text:G.p + " po · "}), G.d] : null));
  const S0 = ST_S.find(x => x.id === g.s);
  box.append(row("s", "Mochila", ST_S.map(x => ({v:x.id, t:`${x.n} — ${x.p} po`})), g.s, S0 ? [el("span", {class:"pr", text:S0.p + " po · "}), S0.d] : null));
  const bootsU = ST_U.find(x => x.id === g.u && x.r === "bottes");
  if (bootsU) box.append(el("div", {class:"gearrow"}, icon(bootsU.id), el("div", {}, el("label", {text:"Botas"}), el("div", {class:"gd", text:bootsU.n + " (objeto incomum), no lugar de um par comum."}))));
  else {
    const B = ST_B.find(x => x.id === g.b) || ST_B[0], bsel = el("select", {id:"st-b"});
    ST_B.forEach(x => bsel.append(el("option", {value:x.id, text:`${x.n} — ${x.p ? x.p + " po" : "presente"}`})));
    bsel.value = g.b || "";
    bsel.addEventListener("change", () => { g.b = bsel.value; upd(); });
    box.append(el("div", {class:"gearrow"}, icon("bottes"), el("div", {}, el("label", {for:"st-b", text:"Botas"}), bsel, el("div", {class:"gd"}, el("span", {class:"pr", text:(B.p ? B.p + " po" : "presente") + " · "}), B.d))));
  }
  if (g.a === "robe-cape") box.append(el("div", {class:"gearrow"}, icon("robe-cape"), el("div", {}, el("label", {text:"Objeto incomum (presente)"}), el("div", {class:"gd", text:"Seu Manto de Proteção: é o seu objeto incomum. Para pegar outro, escolha outra roupa."}))));
  else { const U = ST_U.find(x => x.id === g.u); box.append(row("u", "Objeto incomum (presente, opcional, só um)", ST_U.map(x => ({v:x.id, t:x.n + " — presente"})), g.u, U ? [U.d] : [`Ou então a Túnica e Manto de Proteção, no menu « Armadura ou roupa ».`])); }
  const pq = g.pot || 0, maxPot = Math.floor((left + pq * POT_PO) / POT_PO);
  box.append(el("div", {class:"gearrow"}, el("img", {class:"gi", src:"../img/magic/potion-guerison.webp", alt:"", loading:"lazy"}), el("div", {}, el("label", {text:"Poções de cura (50 po cada)"}),
    el("div", {class:"potq"}, el("button", {type:"button", "aria-label":"Uma poção a menos", text:"−", "data-off":pq ? "0" : "1", onclick:() => { g.pot = Math.max(0, pq - 1); upd(); }}), el("b", {text:String(pq)}), el("button", {type:"button", "aria-label":"Uma poção a mais", text:"+", onclick:() => { if (pq + 1 > maxPot) { toast("Ouro insuficiente"); return; } g.pot = pq + 1; upd(); }})),
    el("div", {class:"gd", text:"Beber uma poção recupera 2d4 + 2 pontos de vida. Opcional."}))));
  box.querySelectorAll('button[data-off="1"]').forEach(b => b.disabled = true);
  if (left < 0) box.append(el("p", {class:"warn", text:`Você passou dos seus 150 po em ${-left} po: troque um item.`}));
}
function renderSpells() {
  const box = $("#spells"); if (!box) return; box.replaceChildren();
  const c = curCls(), sm = c && spellMax(c);
  if (!c) { box.append(el("p", {class:"empty", text:"Escolha primeiro uma classe (etapa 1)."})); return; }
  renderSpellExtras(box, c);
  if (!sm) { box.append(el("p", {class:"empty", text:`${CLASSES[c].n}: sem magias no nível 1.`})); return; }
  const L = SPELLS[c], pk = spellPick(c);
  pk.c = pk.c.filter(n => L.c.includes(n)).slice(0, sm.c); pk.l = pk.l.filter(n => L.l.includes(n)).slice(0, sm.l);
  const toggle = (arr, max, what) => n => {
    const s = new Set(pk[arr]);
    if (s.has(n)) s.delete(n); else if (s.size < max) s.add(n); else { toast(`${max} ${what} no máximo`); return; }
    pk[arr] = [...s]; save(); renderSpells(); renderSheet(); refreshSummary();
  };
  box.append(el("p", {class:"hint"}, el("b", {text:"Onde ler as magias"}), "Aqui está uma seleção de magias para começar bem: as mais úteis no nível 1, não a lista toda. As descrições completas estão no AideDD (em francês) ou no livreto que o Mestre do Jogo vai entregar a você. Você poderá trocá-las: clérigos, druidas e magos depois de cada descanso longo, os outros ao subir de nível."));
  if (sm.c) {
    box.append(el("p", {}, el("b", {text:`Truques: escolha ${sm.c}`}), ` (${pk.c.length} / ${sm.c}). Podem ser lançados à vontade.`));
    const w = pills(L.c, pk.c, sm.c, toggle("c", sm.c, "truques")); w.classList.add("splist"); box.append(w);
  }
  box.append(el("p", {style:"margin-top:14px"}, el("b", {text:L.book ? `Grimório: escolha ${sm.l} magias de nível 1` : `Magias de nível 1: escolha ${sm.l}`}), ` (${pk.l.length} / ${sm.l}).`));
  const w2 = pills(L.l, pk.l, sm.l, toggle("l", sm.l, "sorts")); w2.classList.add("splist"); box.append(w2);
  if (L.note) box.append(el("p", {class:"empty", style:"margin-top:10px", text:L.note}));
}

function renderSpellExtras(box, c) {
  const re = () => { save(); renderSpells(); renderSheet(); refreshSummary(); };
  const ls = linSpells();
  if (ls.length) box.append(el("p", {}, el("b", {text:"Magias da sua linhagem"}), ": " + ls.join(", ") + ". Sempre conhecidas, além das da sua classe."));
  if (c === "occ") {
    box.append(el("p", {style:"margin-top:10px"}, el("b", {text:"Invocação mística: escolha 1"}), " (" + (state.sh.inv ? 1 : 0) + " / 1). Um poder permanente."));
    const w = pills(INVOC.map(x => x[0]), state.sh.inv ? [state.sh.inv] : [], 1, n => { state.sh.inv = state.sh.inv === n ? "" : n; re(); }); w.classList.add("splist"); box.append(w);
    const d = INVOC.find(x => x[0] === state.sh.inv); if (d) box.append(el("p", {class:"empty", text:d[0] + ": " + d[1] + "."}));
  }
  const k = miCls();
  if (k && SPELLS[k]) {
    const m = miPick(), L = SPELLS[k];
    m.c = m.c.filter(n => L.c.includes(n)).slice(0, 2); m.l = m.l.filter(n => L.l.includes(n)).slice(0, 1);
    const tg = (arr, max) => n => { const st = new Set(m[arr]); if (st.has(n)) st.delete(n); else if (st.size < max) st.add(n); else { toast(`${max} no máximo`); return; } m[arr] = [...st]; re(); };
    box.append(el("p", {style:"margin-top:14px"}, el("b", {text:BACKGROUNDS[state.bg].f}), ": o talento do seu antecedente. 2 truques e 1 magia de nível 1 desta lista; a magia de nível 1 pode ser lançada uma vez por descanso longo sem gastar espaço."));
    box.append(el("p", {}, el("b", {text:`Truques: escolha 2`}), ` (${m.c.length} / 2).`));
    const w1 = pills(L.c, m.c, 2, tg("c", 2)); w1.classList.add("splist"); box.append(w1);
    box.append(el("p", {style:"margin-top:10px"}, el("b", {text:`Magias de nível 1: escolha 1`}), ` (${m.l.length} / 1).`));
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
    pc.append(el("option", {value:"", text:"— escolher —"})); Object.entries(CLASSES).forEach(([k, v]) => pc.append(el("option", {value:k, text:v.n})));
    ps.append(el("option", {value:"", text:"— escolher —"})); Object.entries(SPECIES).forEach(([k, v]) => ps.append(el("option", {value:k, text:v.n})));
  }
  pc.value = state.sh.cls; ps.value = state.sh.sp;
  renderPickInfo(); renderGenre(); renderHeight(); if (typeof renderSteps === "function") renderSteps();
  const box = $("#choices"); box.replaceChildren();
  const c = curCls(), sp = curSp();
  if (!c) { box.append(el("p", {class:"empty", text:"Escolha primeiro uma classe (etapa 1), ou responda às perguntas."})); renderSheet(); renderGear(); renderSpells(); return; }
  const K = KIT[c], bgS = bgSkills();
  state.sh.skills = state.sh.skills.filter(n => K.l.includes(n) && !bgS.includes(n)).slice(0, K.n);
  box.append(el("p", {}, el("b", {text:`Perícias ${du(CLASSES[c].n)}: escolha ${K.n}`}), ` (${state.sh.skills.length} / ${K.n}). As do antecedente já estão adquiridas.`));
  box.append(pills(K.l, state.sh.skills, K.n, n => {
    const s = new Set(state.sh.skills);
    if (s.has(n)) s.delete(n); else if (s.size < K.n) s.add(n); else { toast(`${K.n} no máximo`); return; }
    state.sh.skills = [...s]; save(); renderChoices();
  }, bgS));
  if (SPSKILL[sp]) {
    const sel = el("select", {"aria-label":"Perícia da espécie"}); sel.append(el("option", {value:"", text:"— escolher —"}));
    SPSKILL[sp].filter(n => !bgS.includes(n) && !state.sh.skills.includes(n) || n === state.sh.spSkill).forEach(n => sel.append(el("option", {value:n, text:n})));
    sel.value = state.sh.spSkill; sel.addEventListener("change", () => { state.sh.spSkill = sel.value; save(); renderChoices(); });
    box.append(el("div", {class:"bonusrow"}, el("label", {text:`Perícia oferecida pela espécie (${SPECIES[sp].n}):`}), sel));
  } else state.sh.spSkill = "";
  if (K.exp) {
    const profs = [...bgS, ...state.sh.skills, ...(state.sh.spSkill ? [state.sh.spSkill] : [])];
    state.sh.exp = state.sh.exp.filter(n => profs.includes(n));
    box.append(el("p", {style:"margin-top:14px"}, el("b", {text:"Especialização: "}), `escolha ${K.exp} perícias com proficiência cujo bônus é dobrado (${state.sh.exp.length} / ${K.exp}).`));
    box.append(pills(profs, state.sh.exp, K.exp, n => {
      const s = new Set(state.sh.exp);
      if (s.has(n)) s.delete(n); else if (s.size < K.exp) s.add(n); else { toast(`${K.exp} no máximo`); return; }
      state.sh.exp = [...s]; save(); renderChoices();
    }));
  } else state.sh.exp = [];
  box.append(el("p", {style:"margin-top:14px"}, el("b", {text:"Idiomas: "}), langsOf(c, sp) + " (conforme a sua espécie, nada a escolher)."));
  if (K.ma) {
    const ms = el("select", {"aria-label":"Maestria de arma"}); ms.append(el("option", {value:"", text:"— escolher —"}));
    const eqd = attackList(c).filter(a => a[0] !== "Mãos nuas" && !/artes marciais/.test(a[0])).map(a => a[0]);
    const prof = WEAPONS.map(w => ITEM[w[0]]).filter(it => it && wpnProf(c, it)).map(it => it.n).filter(n => !eqd.includes(n));
    const atl = [...eqd, ...prof];
    if (state.sh.mastery && !atl.includes(state.sh.mastery)) state.sh.mastery = "";
    if (eqd.length) { const g1 = el("optgroup", {label:"Tuas armas"}); eqd.forEach(n => g1.append(el("option", {value:n, text:n}))); ms.append(g1); }
    if (prof.length) { const g2 = el("optgroup", {label:eqd.length ? "Outras armas que você domina" : "Armas que você domina"}); prof.forEach(n => g2.append(el("option", {value:n, text:n}))); ms.append(g2); }
    ms.value = state.sh.mastery;
    ms.addEventListener("change", () => { state.sh.mastery = ms.value; save(); renderSheet(); refreshSummary(); });
    box.append(el("div", {class:"bonusrow"}, el("label", {text:"Sua maestria de arma (regra da casa: só uma):"}), ms));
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
  if (!S.c || !S.sp) { box.append(el("p", {class:"empty", text:"A ficha aparece assim que a classe e a espécie forem definidas."})); return; }
  const row = (k, v) => [el("dt", {text:k}), el("dd", {text:v})];
  const CARD_IC = {"Identidade":"identite","Perícias (● proficiência, ◆ especialização)":"competences","Magia":"sorts"};
  const card = (t, ...kids) => el("article", {class:"card"}, el("div", {class:"tag ptag"}, CARD_IC[t] ? v2(CARD_IC[t], "v2i pt") : null, t), ...kids);
  const g = el("div", {class:"grid"});
  box.append(el("div", {class:"sheet-rib"},
    el("span", {class:"rt-band"}, el("span", {class:"rt-main", style:`font-size:${Math.min(5, 86 / Math.max(heroName().length, 1)).toFixed(2)}cqw`}, el("span", {text:heroName()}))),
    el("span", {class:"rt-sub", text:`${spNm(S.sp)} · ${clNm(S.c)} · nível 1`})));
  g.append(card("Identidade", el("div", {class:"sugg-head"}, el("span", {class:"portrait-ph", text:"Retrato: adicionado pelo Mestre do Jogo"}), clsIcon(S.c, "cicon sm"), el("h3", {text:heroName()})), el("dl", {}, ...row("Espécie", spNm(S.sp)), ...row("Gênero", genreTxt() || "—"), ...row("Classe", clNm(S.c) + " 1"), ...row("Antecedente", state.bg ? bgNm(state.bg) : "—"), ...row("Altura", txt("taille") || "—"), ...row("Categoria", S.size), ...row("Deslocamento", S.speed), ...row("Caráter", trList().join(", ") || "—"))));
  g.append(card("Combate", el("dl", {}, ...row("CA", `${S.ac}  (${S.acN})`), ...row("PV", String(S.hp)), ...row("Iniciativa", sgn(S.init)), ...row("Proficiência", "+2"), ...row("Percepção passiva", String(10 + ((S.skills || []).find(k => k.n === "Percepção") || {m:0}).m)))));
  const fl = (k, ...kids) => el("div", {class:"fill"}, el("span", {class:"fk", text:k}), ...kids);
  const svv = t => el("span", {class:"startv", text:t});
  g.append(card("No começo da partida", el("p", {class:"empty", text:"Tudo foi preenchido a partir das suas escolhas. O caderno impresso tem um espaço ao lado de cada valor, para o lápis durante o jogo."}), el("div", {class:"fill-grid"},
    fl("Iniciativa", svv(sgn(S.init))),
    fl("Pontos de vida", svv(`${S.hp} de ${S.hp}`)),
    fl("PV temporários", svv("0")),
    fl("Inspiração heroica", svv(S.sp === "hum" ? "sim (Engenhoso)" : "não")),
    fl("Testes contra a morte", svv("0 sucesso, 0 falha")),
    ...(S.spell && S.spell.sl ? [fl("Espaços de nív. 1", svv(`${S.spell.sl} de ${S.spell.sl}`))] : []),
    fl("Ouro", el("span", {class:"fh", text:`resta depois das compras: ${S.purse != null ? S.purse : "—"} po`})))));
  const ab = el("ul", {class:"plain cols"}); S.abil.forEach((a, i) => ab.append(el("li", {class:"abl"}, v2(ABIL_IC[i], "v2i ab"), `${a.n} ${a.v} (${mod(a.v)})`)));
  g.append(card("Atributos", ab));
  const at = el("ul"); S.attacks.forEach(a => at.append(el("li", {text:a.b === "—" ? `${a.n}: ${a.d}` : `${a.n}: ${a.b} para acertar, ${a.d}${a.ma ? " (maestria de arma)" : ""}`})));
  g.append(card("Ataques", at));
  const sv = el("ul", {class:"plain cols"}); S.saves.forEach(x => sv.append(el("li", {text:`${x.p ? "● " : "○ "}${x.n} ${sgn(x.m)}`})));
  g.append(card("Testes de resistência", sv));
  const sk = el("ul", {class:"plain cols"}); S.skills.forEach(x => sk.append(el("li", {text:`${x.e ? "◆ " : x.p ? "● " : "○ "}${x.n} ${sgn(x.m)}`})));
  g.append(card("Perícias (● proficiência, ◆ especialização)", sk));
  if (S.spell) g.append(card("Magia", el("dl", {}, ...row("Atrib.", S.spell.a), ...row("CD das magias", String(S.spell.dd)), ...row("Ataque", S.spell.at), ...row("Truques", String(S.spell.ca)), ...row("Magias preparadas", String(S.spell.pr)), ...row("Espaços", S.spell.sl + " de nível 1" + (S.spell.note ? " (" + S.spell.note + ")" : ""))), ...(S.spells ? [el("dl", {}, ...(S.spell.ca ? row("Truques", S.spells.c.join(", ") || "a escolher (etapa 4)") : []), ...row(S.spells.book ? "Grimório" : "Nível 1", S.spells.l.join(", ") || "a escolher (etapa 4)"))] : []), ...((S.linSp && S.linSp.length) || S.mi || S.invoc ? [el("dl", {}, ...(S.linSp && S.linSp.length ? row("Linhagem", S.linSp.join(", ")) : []), ...(S.mi ? row(S.feat, S.mi.c.concat(S.mi.l).join(", ") || "a escolher (etapa 4)") : []), ...(S.invoc ? row("Invocação", S.invoc[0]) : []))] : [])));
  g.append(card("Equipamento e proficiências", el("dl", {}, ...row("Equipamento", S.eq), ...(S.unc ? row("Objeto incomum", S.unc) : []), ...row("Objeto pessoal", "entregue pelo Mestre do Jogo depois do envio"), ...row("Armaduras", S.arm), ...row("Ferramenta", S.tool), ...row("Idiomas", S.langs))));
  const ft = el("ul"); [...CLASSES[S.c].l1, "Talento de origem: " + S.feat, ...(S.sp === "hum" ? ["Humano: um talento de origem adicional (a escolher com o Mestre do Jogo)"] : []), ...SPECIES[S.sp].t].forEach(t => ft.append(el("li", {text:t})));
  g.append(card("Características e traços", ft));
  portrait().filter(([t]) => !t.startsWith("Quem é")).forEach(([t, lines]) => {
    const ul = el("ul", {class:"plain"}); lines.forEach(l => ul.append(el("li", {text:l}))); g.append(card(t, ul));
  });
  if (txt("secret")) g.append(card("Segredo (só para o Mestre do Jogo)", el("p", {text:txt("secret")})));
  box.append(g);
}

/* ---------- Fiche PDF ---------- */
const SAVES = {bar:["Força","Constituição"],brd:["Destreza","Carisma"],clr:["Sabedoria","Carisma"],dru:["Inteligência","Sabedoria"],ens:["Constituição","Carisma"],gue:["Força","Constituição"],mag:["Inteligência","Sabedoria"],moi:["Força","Destreza"],occ:["Sabedoria","Carisma"],pal:["Sabedoria","Carisma"],rod:["Força","Destreza"],rou:["Destreza","Inteligência"]};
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
  if (missingList().length) { renderCheck(); openSection("envoyer"); toast("Ainda falta preencher algumas coisas"); return; }
  const btn = $("#btnPdf"); btn.disabled = true; btn.textContent = "Gerando…";
  try {
    if (!window.jspdf) await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({unit:"mm", format:"a4"});
    /* Polices du site */
    const b64 = async f => { const r = await fetch(f); if (!r.ok) throw 0; const u = new Uint8Array(await r.arrayBuffer()); let s = ""; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
    let F = {body:"times", rub:"times", deco:"times"};
    try {
      const fl = [["garamond", "Codex", "normal"], ["garamond-italic", "Codex", "italic"], ["garamond-500", "Codex", "bold"], ["cinzel", "Rubric", "normal"], ["cinzel-700", "Rubric", "bold"], ["cinzel-deco", "Initial", "normal"]];
      const data = await Promise.all(fl.map(([f]) => b64(`../fonts/pdf/${f}.ttf`)));
      fl.forEach(([f, fam, st], i) => { doc.addFileToVFS(f + ".ttf", data[i]); doc.addFont(f + ".ttf", fam, st); });
      F = {body:"Codex", rub:"Rubric", deco:"Initial"};
    } catch (e) {}
    const W = 210, H = 297, M = 18, CW = W - 2 * M;
    const VIOD = [58,20,110], BG = [13,10,28], SURF = [24,18,46], GOLD = [233,196,106], GOLDS = [243,220,155], INK = [236,232,246], MUT = [165,159,192], RED = [224,89,111], AME = [201,163,255], LINE = [92,78,120];
    const deP = t => String(t || "").replace(/\bPierre\b/g, "o Mestre do Jogo");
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
    const liText = n => { const c = n.cloneNode(true), h = c.querySelector(".house"); let post = ""; if (h) { if (/definir/.test(h.textContent)) post = " (a definir)"; h.remove(); } return c.textContent.replace(/\s+/g, " ").trim() + post; };
    const cardsOf = (d, sel) => d ? [...d.querySelectorAll(sel + " .card")].map(c => ({h:(c.querySelector("h3") || {}).textContent || "", li:[...c.querySelectorAll("li")].map(liText)})) : [];
    const toJpeg = (src, q = .86) => new Promise(ok => { const im = new Image(); im.onload = () => { try { const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext("2d").drawImage(im, 0, 0); ok({d:c.toDataURL("image/jpeg", q), w:im.naturalWidth, h:im.naturalHeight}); } catch (e) { ok(null); } }; im.onerror = () => ok(null); im.src = src; });
    const grad = stops => { try { const c = document.createElement("canvas"); c.width = 8; c.height = 512; const x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 512); stops.forEach(([o, a]) => g.addColorStop(o, `rgba(${BG.join(",")},${a})`)); x.fillStyle = g; x.fillRect(0, 0, 8, 512); return c.toDataURL("image/png"); } catch (e) { return null; } };
    const FADE = grad([[0, 0], [1, 1]]);
    const fade = (y0, y1) => { if (FADE) try { doc.addImage(FADE, "PNG", 0, y0, W, y1 - y0); } catch (e) {} doc.setFillColor(...BG); doc.rect(0, y1 - .2, W, 2, "F"); };
    const sep = await imgData("../img/separateur.png");
    const sepAt = (yy, w = 80) => { if (sep) try { doc.addImage(sep, "PNG", (W - w) / 2, yy, w, w * .1122); } catch (e) {} };
    const [d1, d3, cov, logo] = await Promise.all([fetchDoc("volume-1.html"), fetchDoc("volume-3.html"), toJpeg("../img/chargement-2.webp"), imgData("../img/samaret.png")]);
    const T = knowTokens(), knows = k => k.split(" ").some(x => T.has(x));
    const S = computeSheet(), full = S.c && S.sp, bg0 = state.bg || (baseGuess() || {}).bg || "";
    const player = parseNom().player;
    const tr0 = Array.isArray(state.a.traits) ? state.a.traits : [];

    /* ---------- Couverture : image pleine page, quatre lignes ---------- */
    const covImg = (await toJpeg("../img/couverture.webp")) || cov;
    doc.setFillColor(...BG); doc.rect(0, 0, W, H, "F");
    if (covImg) { const r = covImg.w / covImg.h, A4 = W / H; if (Math.abs(r - A4) / A4 < .08) { try { doc.addImage(covImg.d, "JPEG", 0, 0, W, H); } catch (e) {} } else { const sc = Math.max(W / covImg.w, H / covImg.h), w = covImg.w * sc, h = covImg.h * sc; try { doc.addImage(covImg.d, "JPEG", (W - w) / 2, (H - h) / 2, w, h); } catch (e) {} } }
    { const g = grad([[0, 0], [.7, 0], [.8, .45], [1, .6]]); if (g) try { doc.addImage(g, "PNG", 0, 0, W, H); } catch (e) {} }
    const fadeFeet = src => new Promise(ok => { const im = new Image(); im.onload = () => { try { const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight; const x = c.getContext("2d"); x.drawImage(im, 0, 0); x.globalCompositeOperation = "destination-out"; const g = x.createLinearGradient(0, c.height * .82, 0, c.height); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.95)"); x.fillStyle = g; x.fillRect(0, c.height * .82, c.width, c.height * .18); ok({d:c.toDataURL("image/png"), w:c.width, h:c.height}); } catch (e) { ok(null); } }; im.onerror = () => ok(null); im.src = src; });
    {
      { const g = grad([[0, .55], [1, 0]]); if (g) try { doc.addImage(g, "PNG", 0, 0, W, 48); } catch (e) {} }
      font(F.rub, "bold", 13, BG); alpha(.7); ctext("CADERNO DO PERSONAGEM", W / 2 + .4, 26.4, 2); alpha(1);
      font(F.rub, "bold", 13, GOLDS); ctext("CADERNO DO PERSONAGEM", W / 2, 26, 2);
      const yName = H - 50, B0 = imgGet("body"), B = B0 ? await fadeFeet(B0) : null;
      if (B) try { const hB = 172, wB = hB * B.w / B.h; doc.addImage(B.d, "PNG", (W - wB) / 2, yName + 7 - hB, wB, hB); } catch (e) {}
      font(F.deco, "normal", 30, GOLDS); const nl = doc.splitTextToSize(C(heroName()), CW).slice(0, 2); nl.forEach((l, i) => doc.text(l, W / 2, yName - (nl.length - 1 - i) * 12, {align:"center"}));
      let yc = H - 30;
      if (player) { font(F.body, "italic", 13, AME); doc.text(C((isFem() ? "Jogada por " : "Jogado por ") + player), W / 2, yc, {align:"center"}); }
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
    page(); const RECAP = doc.getNumberOfPages(); SEC.push(["fiche", "Quem é " + heroName(), RECAP]);
    const toPng = src => new Promise(ok => { const im = new Image(); im.onload = () => { try { const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext("2d").drawImage(im, 0, 0); ok(c.toDataURL("image/png")); } catch (e) { ok(null); } }; im.onerror = () => ok(null); im.src = src; });
    const ICO = {}; await Promise.all([["regles", "../img/menu/regles.webp"], ["fiche", "../img/menu/fiche.webp"], ["monde", "../img/menu/monde.webp"], ["journal", "../img/menu/questionnaire.webp"], ["notes", "../img/menu/envoyer.webp"]].map(async ([k, f]) => { ICO[k] = await toPng(f); }));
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
    secHead("regles", "As regras do jogo", "Como se joga, e as regras da nossa mesa.");
    const SKIP = /criar seu personagem|um personagem em quatro escolhas/i;
    for (const sel of ["#bref", "#regles"]) for (const c of cardsOf(d1, sel)) { if (SKIP.test(c.h)) continue; sub(c.h); c.li.forEach(l => bullet(l)); y += 2.5; }
    if (!d1) para("Não foi possível carregar as regras: elas continuam disponíveis no Primeiro Volume do site.", 10.5, MUT, "italic");

    const bref = (withLibre = true) => {
      const H0 = heroName(), lw = (a, b) => a ? a.charAt(0).toLowerCase() + a.slice(1) : b, P = [];
      const who = [spNm(S.sp).toLowerCase(), clNm(S.c).toLowerCase()].filter(Boolean).join(" ");
      P.push(H0 + (who ? ", " + who : "") + (bg0 ? ", " + bgNm(bg0).toLowerCase() + " antes da aventura" : "") + ".");
      if (tr0.length) P.push("Dizem que ele é " + tr0.map(gw).join(", ") + ".");
      const src = pick("source"); if (src && src[2]) P.push(src[2]);
      const mi = pick("milieu"); if (mi) P.push("Ele cresceu " + lw(mi[0]).replace(/\.$/, "") + ".");
      const me = pick("metier"); if (me) P.push("Antes da aventura: " + lw(me[0]).replace(/\.$/, "") + ".");
      if (txt("perte")) P.push("Ele perdeu: " + lw(txt("perte")).replace(/\.$/, "") + ".");
      if (withLibre && txt("libre")) P.push(txt("libre"));
      if (txt("quete")) P.push("Ele busca: " + lw(txt("quete")).replace(/\.$/, "") + ".");
      if (txt("ideal")) P.push("Seu ideal: " + txt("ideal").replace(/\.$/, "") + ".");
      if (txt("defaut")) P.push("Seu defeito: " + txt("defaut").replace(/\.$/, "") + ".");
      const ao = pick("auberge"); if (ao) P.push("Esta noite, na Grade, ele " + ao[2] + ".");
      const de = pick("destination"), mo = pick("motif");
      if (de || mo) P.push("Ele" + (de ? " " + de[2] : "") + (mo ? (de ? ", para " : " parte para ") + mo[2] : "") + ".");
      const st = full ? `CA ${S.ac} · PV ${S.hp} · iniciativa ${sgn(S.init)} · melhor atributo: ${S.abil.slice().sort((a, b) => b.v - a.v)[0].n} ${S.abil.slice().sort((a, b) => b.v - a.v)[0].v}` : "";
      let t = P.join(" ");
      t = gtx(t);
      return {t, st};
    };
    /* ---------- Page « Qui est… » : le récapitulatif, juste après le sommaire ---------- */
    { const yKeep = y, B = bref(); doc.setPage(RECAP); y = M + 16;
      font(F.deco, "normal", 21, GOLDS); doc.splitTextToSize(C("Quem é " + heroName() + "?"), CW).forEach(l => { doc.text(l, W / 2, y, {align:"center"}); y += 9; });
      y -= 3; sepAt(y, 70); y += 14;
      const idl = [spNm(S.sp), genreTxt(), S.c ? clNm(S.c) + ", nível 1" : "", bgNm(state.bg), txt("taille")].filter(Boolean).join("  ·  ");
      if (idl) { font(F.rub, "normal", 10.5, GOLD); doc.splitTextToSize(C(idl), CW).forEach(l => { doc.text(l, W / 2, y, {align:"center"}); y += 6; }); y += 6; }
      const yMax = H - M - 16; let cur = RECAP;
      const more = () => { cur += 1; doc.insertPage(cur); doc.setPage(cur); frame(); y = M + 10; SEC.forEach(e => { if (e[2] >= cur) e[2] += 1; }); };
      const ln = (l, x, lh, opt) => { if (y > yMax) more(); doc.text(l, x, y, opt); y += lh; };
      font(F.body, "normal", 12.5, INK); doc.splitTextToSize(C(B.t), CW).forEach(l => { font(F.body, "normal", 12.5, INK); ln(l, M, 6.4); });
      if (B.st) { y += 6; doc.splitTextToSize(C(B.st), CW).forEach(l => { font(F.body, "italic", 10.5, MUT); ln(l, M, 5.2); }); }
      if (txt("secret")) { y += 8; if (y > yMax - 12) more(); font(F.rub, "normal", 7.6, RED); doc.text("SEGREDO, SÓ PARA O MESTRE DO JOGO", M, y, {charSpace:.5}); y += 5.5; font(F.body, "italic", 11, INK); doc.splitTextToSize(C(txt("secret")), CW).forEach(l => { font(F.body, "italic", 11, INK); ln(l, M, 5.6); }); }
      doc.setPage(doc.getNumberOfPages()); y = yKeep; }
    /* ---------- Troisième Volume ---------- */
    secHead("monde", "O mundo, tal como você o conhece", "O que todo mundo sabe, e o que só você sabe.");
    title("O que todo mundo sabe");
    REPERES.forEach(({t, l}) => { sub(t); l.forEach(({f, x}) => bullet(x ? f + " (a definir)" : f)); y += 2; });
    title("A terra e seu tempo");
    const lede = d3 && d3.querySelector("#samareth .city-lede");
    if (lede) { const parts = [...lede.childNodes].filter(n => n.nodeType === 3 || (n.dataset && (n.dataset.know ? knows(n.dataset.know) : n.dataset.nknow ? !knows(n.dataset.nknow) : true))); para(parts.map(n => n.textContent).join("").replace(/\s+/g, " ").trim()); }
    const MAPK = "bg:gui bg:voy bg:mch bg:mrn bg:nob bg:sag bg:scr c:rod ab:4 ab:6", hasMap = knows(MAPK);
    const map = hasMap ? await toJpeg("../img/carte-region.webp?v=2") : null;
    if (!hasMap) { need(120); font(F.body, "italic", 10.5, MUT); doc.text(C("Você não tem mapa da região. Desenhe-o aqui ao longo da viagem."), M, y); y += 4; doc.setFillColor(253,251,246); doc.setDrawColor(...GOLD); doc.setLineWidth(.4); doc.roundedRect(M, y, CW, 105, 2, 2, "FD"); y += 112; }
    if (map) { const h = CW * map.h / map.w; need(h + 6); try { doc.setDrawColor(...GOLD); doc.setLineWidth(.4); doc.addImage(map.d, "JPEG", M, y, CW, h); doc.rect(M, y, CW, h); y += h + 7; } catch (e) {} }
    if (d3) for (const c of d3.querySelectorAll("#samareth .chrono .card")) {
      sub((c.querySelector("h3") || {}).textContent || "");
      c.querySelectorAll("li").forEach(li => { if (li.dataset.know && !knows(li.dataset.know)) return; const yr = li.querySelector(".yr"), when = yr ? yr.textContent.replace(/\s+/g, " ").trim() : "", rest = li.textContent.replace(/\s+/g, " ").trim().slice(when.length).trim(); bullet(when + ": " + rest); });
      y += 2;
    }
    title("O que você sabe", 60);
    const mine = SAVOIR.filter(e => knows(e.k));
    if (!mine.length) para("Por enquanto, seu personagem não sabe mais que os outros. O que ele vai aprender vai se jogar na mesa.", 11, MUT, "italic");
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
    sheetPage(); const FP = doc.getNumberOfPages(); SEC.push(["fiche", "A ficha do personagem", FP]);
    // Portrait
    pan(X1 - 46, 14, 46, 56, "Retrato");
    { const Fc = imgGet("face"); if (Fc) try { const pr = doc.getImageProperties(Fc), bx = X1 - 44.5, by = 21.5, bw = 43, bh = 47, sc = Math.max(bw / pr.width, bh / pr.height), iw = pr.width * sc, ih = pr.height * sc;
      doc.saveGraphicsState(); doc.roundedRect(bx, by, bw, bh, 1.2, 1.2, null); doc.clip(); doc.discardPath(); doc.addImage(Fc, "JPEG", bx + (bw - iw) / 2, by + (bh - ih) * .25, iw, ih); doc.restoreGraphicsState(); } catch (e) {} }
    // Nom, joueur
    { const z = fit(heroName(), XW - 52, 22, F.deco); font(F.deco, "normal", z, VIO); doc.text(C(heroName()), X0, 23); }
    lab(X0, 29, "Nome do personagem"); if (player) { font(F.body, "italic", 10, MUTD); doc.text(C((isFem() ? "jogada por " : "jogado por ") + player), X0 + 40, 29); }
    const hw = XW - 50;
    cell(X0, 33, hw * .36 - 1.5, 15, "Espécie", spN + (S.lin ? " · " + S.lin : ""));
    cell(X0 + hw * .36, 33, hw * .34 - 1.5, 15, "Classe(s)", clsN ? clsN + " 1" : "");
    cell(X0 + hw * .70, 33, hw * .30, 15, "Antecedente", bgN);
    cell(X0, 50, 22, 18, "Nível", ""); lab(X0 + 20, 66, "base 1", 5.4, "right");
    cell(X0 + 24, 50, hw - 24 - 54, 18, "Pontos de experiência", "");
    cell(X0 + hw - 52, 50, 25, 18, "Categoria", full ? S.size : "");
    cell(X0 + hw - 25, 50, 25, 18, "Gênero, altura", [genreTxt(), txt("taille")].filter(Boolean).join(", "));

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
    const pPer = S.skills ? S.skills.find(k => k.n === "Percepção") : null;
    cell(xB, yA, 16, 14, "Proficiência", ""); lab(xB + 14, yA + 12, "base +2", 5.2, "right");
    cell(xB + 18, yA, 20, 14, "Inspiração", "");
    pan(xB + 40, yA, 20, 14); lab(xB + 42, yA + 3.6, "Percepção"); lab(xB + 42, yA + 6.4, "passiva"); if (full && pPer) lab(xB + 58, yA + 12, "base " + (10 + pPer.m), 5.2, "right");
    const ySv = yA + 17; pan(xB, ySv, wB, 45, "Testes de resistência");
    ABIL.forEach((n, i) => { const yy = ySv + 11 + i * 5.8, sv = S.saves ? S.saves[i] : null; csq(xB + 3, yy - 3, 3); if (sv && sv.p) { doc.setFillColor(...VIO); doc.rect(xB + 3.7, yy - 2.3, 1.6, 1.6, "F"); } val(xB + 8.5, yy, n, 9.2); if (sv) lab(xB + wB - 16, yy, "base " + sgn(sv.m), 5.4, "right"); doc.setDrawColor(...RUL); doc.line(xB + wB - 14, yy + .6, xB + wB - 3, yy + .6); });
    const ySk = ySv + 48, hSk = yA + 6 * (hA + 2) - 2 - ySk; pan(xB, ySk, wB, hSk, "Perícias");
    S.skills.forEach((k, i) => { const yy = ySk + 11 + i * 5.75; csq(xB + 3, yy - 3, 3); if (k.p) { doc.setFillColor(...VIO); doc.rect(xB + 3.7, yy - 2.3, 1.6, 1.6, "F"); } if (k.e) { csq(xB + 7, yy - 3, 3); doc.setFillColor(...VIO); doc.rect(xB + 7.7, yy - 2.3, 1.6, 1.6, "F"); } const room = wB - 41.5, zN = fit(k.n, room, 8.6); val(xB + 11.5, yy, `${k.n}`, zN); const nw = doc.getTextWidth(C(k.n)); if (nw + 6 <= room + 2) lab(xB + 11.5 + nw + 1.2, yy, k.a.slice(0, 3), 4.8); lab(xB + wB - 16, yy, "base " + sgn(k.m), 5.2, "right"); doc.setDrawColor(...RUL); doc.line(xB + wB - 14, yy + .6, xB + wB - 3, yy + .6); });
    lab(xB + 3, ySk + hSk - 1.8, "marcado: proficiência · dois: especialização", 4.8);

    // Colonne 3 : combat
    const xC = xB + wB + 3, wC = X1 - xC;
    const c3 = (wC - 4) / 3;
    [["Armadura (CA)", full ? "base " + S.ac : ""], ["Iniciativa", full ? "base " + sgn(S.init) : ""], ["Deslocamento", full ? "base " + S.speed : ""]].forEach(([l, b], i) => { const x = xC + i * (c3 + 2); pan(x, yA, c3, 20); lab(x + c3 / 2, yA + 4, l, 6, "center"); if (b) lab(x + c3 / 2, yA + 18, b, 5.4, "center"); });
    const yHP = yA + 23; pan(xC, yHP, wC, 34, "Pontos de vida");
    lab(xC + 3, yHP + 11, "Máximo"); if (full) lab(xC + 26, yHP + 11, "base " + S.hp, 5.4); doc.setDrawColor(...RUL); doc.line(xC + 40, yHP + 11.5, xC + wC - 3, yHP + 11.5);
    lab(xC + 3, yHP + 18, "Atuais"); doc.setDrawColor(...RUL); doc.roundedRect(xC + 3, yHP + 19.5, wC * .62 - 4, 12, 1.2, 1.2);
    lab(xC + wC * .62 + 1, yHP + 18, "Temporários"); doc.roundedRect(xC + wC * .62 + 1, yHP + 19.5, wC * .38 - 4, 12, 1.2, 1.2);
    const yHD = yHP + 37; pan(xC, yHD, wC / 2 - 1, 24, "Descanso"); lab(xC + 3, yHD + 11, "Curto: metade dos PV"); lab(xC + 3, yHD + 19, "Longo: todos os PV");
    pan(xC + wC / 2 + 1, yHD, wC / 2 - 1, 24, "Contra a morte"); lab(xC + wC / 2 + 3, yHD + 12, "Sucessos"); lab(xC + wC / 2 + 3, yHD + 19.5, "Falhas"); for (let j = 0; j < 3; j++) { cci(xC + wC - 17 + j * 5.5, yHD + 11); cci(xC + wC - 17 + j * 5.5, yHD + 18.5); }
    const yAt = yHD + 27, hAt = 56; pan(xC, yAt, wC, hAt, "Ataques e magias ofensivas");
    lab(xC + 3, yAt + 10.5, "Arma"); lab(xC + wC * .46, yAt + 10.5, "Acerto"); lab(xC + wC * .63, yAt + 10.5, "Dano, tipo");
    const atk = (S.attacks || []).slice(0, 6);
    for (let r = 0; r < 6; r++) { const yy = yAt + 17 + r * 6.4; doc.setDrawColor(...RUL); doc.line(xC + 2, yy + 1.2, xC + wC - 2, yy + 1.2); const a = atk[r]; if (a) { val(xC + 3, yy, a.n, fit(a.n, wC * .45 - 3, 8.6)); if (a.b !== "—") val(xC + wC * .47, yy, a.b, 8.6); const dd = a.b === "—" ? a.d : a.d + (a.ma ? " · maestria" : ""); val(xC + wC * .63, yy, dd, fit(dd, wC * .37 - 3, 8)); } }
    const yPr = yAt + hAt + 3, hPr = yA + 6 * (hA + 2) - 2 - yPr; pan(xC, yPr, wC, hPr, "Proficiências e idiomas");
    let ty = yPr + 11; const pl = (l, v) => { if (!v) return; lab(xC + 3, ty, l, 5.6); ty += 3.6; font(F.body, "normal", 8.4, INKD); doc.splitTextToSize(C(v), wC - 6).forEach(s0 => { doc.text(s0, xC + 3, ty); ty += 3.7; }); ty += 1; };
    if (full) { pl("Armaduras", S.arm); pl("Ferramentas", S.tool); pl("Idiomas", S.langs); }
    rules(xC, ty - 3, wC, yPr + hPr - ty + 2, 5.5);

    // Bandeau bas : états
    const yEt = yA + 6 * (hA + 2) + 1; pan(X0, yEt, XW, 281 - yEt, "Condições, exaustão, efeitos em curso"); rules(X0, yEt + 4, XW, 281 - yEt - 4, 6);

    /* ---------- Page 2 : capacités et équipement ---------- */
    sheetPage();
    const wL = XW * .5 - 1.5, xR = X0 + wL + 3, wR = X1 - xR;
    pan(X0, 14, wL, 269, "Características, traços e talentos");
    ty = 25; const fl = (l, v) => { if (!v) return; font(F.rub, "normal", 7.2, VIO); doc.text(C(l), X0 + 3, ty); ty += 4; font(F.body, "normal", 8.8, INKD); doc.splitTextToSize(C(v), wL - 6).forEach(s0 => { doc.text(s0, X0 + 3, ty); ty += 3.9; }); ty += 2; };
    if (full) { fl(`${clsN}, nível 1`, CLASSES[S.c].l1.join("; ")); fl("Talento de origem", S.feat + (S.sp === "hum" ? "; um talento de origem de humano, a escolher com o Mestre do Jogo" : "")); fl(spN + (S.lin ? " — " + S.lin : ""), SPECIES[S.sp].t.join("; ") + (S.linSp && S.linSp.length ? "; magias de linhagem: " + S.linSp.join(", ") : "")); if (S.mi) { const ML = SPELLS[miCls()]; fl("Magias do talento", (S.mi.c.length ? S.mi.c.join(", ") : "2 a escolher entre " + ML.c.join(", ")) + " (truques); " + (S.mi.l.length ? S.mi.l.join(", ") : "1 a escolher entre " + ML.l.join(", ")) + " (nível 1, uma vez por descanso longo sem espaço)"); } if (S.c === "occ") fl("Invocação mística", S.invoc ? S.invoc[0] + ": " + S.invoc[1] : "1 a escolher entre " + INVOC.map(x => x[0]).join(", ")); }
    lab(X0 + 3, ty + 2, "Ganhos em jogo"); rules(X0, ty + 1, wL, 283 - ty - 1, 6.2);
    // Équipement
    const hEq = 168; pan(xR, 14, wR, hEq, "Equipamento");
    lab(xR + 3, 24, "Objeto"); lab(xR + wR - 22, 24, "Qtd.", 6.4, "center"); lab(xR + wR - 9, 24, "Peso", 6.4, "center");
    const items = full && S.eq ? S.eq.split(/,\s*|;\s*| e (?=\d)/).map(s0 => s0.trim()).filter(Boolean).filter(t0 => !/^bolsa/.test(t0)) : [];
    if (full) items.push("Objeto pessoal (entregue pelo Mestre do Jogo):");
    const WT = [[/carquois de 20 fl|aljava com 20 fl/i,1],[/étui de 20 carreaux|estojo com 20 virotes/i,1.25],[/^dague|^adaga/i,.5],[/arc court|arco curto/i,1],[/arc long|arco longo/i,1],[/masse d'armes|^maça/i,2],[/maillet d'armes|malho/i,5],[/arbalète légère|besta leve/i,2.5],[/arbalète lourde|besta pesada/i,9],[/arbalète de poing|besta de mão/i,1.5],[/bâton|bordão/i,2],[/gourdin|clava/i,1],[/lance|lança/i,1.5],[/javeline|azagaia/i,1],[/hachette|machadinha/i,1],[/faucille|foice/i,1],[/épée courte|espada curta/i,1],[/rapière|rapieira/i,1],[/cimeterre|cimitarra/i,1.5],[/épée longue|espada longa/i,1.5],[/épée à deux mains|espada grande/i,3],[/hache d'armes|machado de batalha/i,2],[/hache à deux mains|machado grande/i,3.5],[/marteau de guerre|martelo de guerra/i,2.5],[/morgenstern/i,2],[/fléau|mangual/i,1],[/hallebarde|alabarda/i,3],[/chemise de mailles|camisão de malha/i,10],[/cotte de mailles|cota de malha/i,27.5],[/armure de cuir clouté|couro batido/i,6.5],[/armure de cuir|armadura de couro/i,5],[/cuirasse|peitoral/i,10],[/bouclier|escudo/i,3],[/^robe|^túnica/i,2],[/vêtements|roupas/i,2],[/sac à dos|mochila/i,2.5],[/besace|bolsa a tiracolo/i,.5],[/potions? de guérison|poç(ão|ões) de cura/i,.25]];
    const EST = [[/bottes|botas/i,1],[/gants|gantelets|mitaines|luvas|manoplas|mitenes/i,.5]];
    const kgf = x => String(Math.round(x * 100) / 100).replace(".", ",");
    let tot = 0, anyEst = false;
    const wOf = t => { const q = parseInt(t, 10) || 1; for (const [re, w] of WT) if (re.test(t)) return [q, w * q, false]; for (const [re, w] of EST) if (re.test(t)) return [q, w * q, true]; return [q, null, false]; };
    for (let r = 0, yy = 30.5; yy < 14 + hEq - (full ? 9 : 3); r++, yy += 6) { doc.setDrawColor(...RUL); doc.line(xR + 2, yy + 1.4, xR + wR - 2, yy + 1.4); if (items[r]) { val(xR + 3, yy, items[r], fit(items[r], wR - 32, 8.6)); if (full && !/^Objet personnel/.test(items[r])) { const [q, w, e] = wOf(items[r]); val(xR + wR - 22, yy, String(q), 8.6, "center"); if (w != null) { tot += w; anyEst = anyEst || e; val(xR + wR - 9, yy, (e ? "~" : "") + kgf(w), 8, "center"); } } } }
    if (full) { const fo = S.abil[0].v, kg = x => String(Math.round(x * 10) / 10).replace(".", ","); lab(xR + 3, 14 + hEq - 3.2, `Carregado: ${anyEst ? "aprox. " : ""}${kgf(tot)} kg · carga máx.: ${kg(fo * 7.5)} kg · levantar: ${kg(fo * 15)} kg`, 5.8); }
    doc.setDrawColor(...RUL); doc.line(xR + wR - 28, 26, xR + wR - 28, 14 + hEq - (full ? 8 : 2)); doc.line(xR + wR - 16, 26, xR + wR - 16, 14 + hEq - (full ? 8 : 2));
    const yBo = 14 + hEq + 3; pan(xR, yBo, wR, 34, "Bolsa"); lab(xR + 3, yBo + 10, full && S.purse != null ? `Resta depois das compras: ${S.purse} po (de 150)` : "Peças de ouro", 6.4); doc.setDrawColor(...RUL); doc.roundedRect(xR + 3, yBo + 12, wR - 6, 19.5, 1.2, 1.2);
    for (let k = 1; k < 4; k++) doc.line(xR + 5, yBo + 12 + k * 4.9, xR + wR - 5, yBo + 12 + k * 4.9);
    const yHa = yBo + 37; pan(xR, yHa, wR, 283 - yHa, "Objetos sintonizados (no máximo 3)");
    for (let j = 0; j < 3; j++) { const yy = yHa + 13 + j * ((283 - yHa - 14) / 3); cci(xR + 5, yy - 1.3, 1.6); doc.setDrawColor(...RUL); doc.line(xR + 9, yy, xR + wR - 3, yy); doc.line(xR + 9, yy + 6, xR + wR - 3, yy + 6); }

    /* ---------- Page 3 : magie ---------- */
    sheetPage();
    font(F.deco, "normal", 15, VIO); doc.text("Magia", X0, 22); font(F.body, "italic", 9, MUTD); doc.text(C(S.spell ? "Seu personagem lança magias desde o nível 1." : "Para o dia em que seu personagem aprender magia: multiclasse, talento, objeto."), X1, 22, {align:"right"});
    const c4 = (XW - 9) / 4;
    [["Classe conjuradora", S.spell ? clsN : ""], ["Atributo", S.spell ? S.spell.a : ""], ["CD dos testes de resistência", S.spell ? "base " + S.spell.dd : ""], ["Ataque de magia", S.spell ? "base " + S.spell.at : ""]].forEach(([l, v], i) => cell(X0 + i * (c4 + 3), 27, c4, 15, l, v));
    pan(X0, 45, XW, 40, "Espaços de magia");
    { const lw = 20, cw = (XW - 4 - lw) / 9, x0 = X0 + 2 + lw;
      lab(X0 + 4, 64.8, "Total"); lab(X0 + 4, 76.3, "Usados");
      doc.setDrawColor(...RUL); doc.setLineWidth(.2); doc.line(X0 + 2, 57, X1 - 2, 57);
      for (let lv = 1; lv <= 9; lv++) {
        const x = x0 + (lv - 1) * cw, cx = x + cw / 2;
        if (lv > 1) { doc.setDrawColor(...RUL); doc.line(x, 50, x, 83); }
        font(F.rub, "bold", 8.5, VIO); doc.text(`Nív. ${lv}`, cx, 55, {align:"center"});
        doc.setDrawColor(...RUL); doc.setLineWidth(.25); doc.roundedRect(cx - 6, 59.5, 12, 8, 1, 1);
        doc.roundedRect(cx - 6, 71, 12, 8, 1, 1);
      }
    }
    if (S.spell && S.spell.sl) lab(X0 + 4, 83.2, `nív. 1 no início: ${S.spell.sl}`, 5);
    lab(X1 - 4, 83.2, "Marca « Prep. » em cada feitiço preparado. Os truques estão sempre prontos.", 5, "right");
    const sp0 = (S.spells ? (S.spells.c || []).map(n => ["0", n]).concat((S.spells.l || []).map(n => ["1", n])) : []).concat((S.linSp || []).map(n => ["0", n + " (linhagem)"]), S.mi ? S.mi.c.map(n => ["0", n + " (talento)"]).concat(S.mi.l.map(n => ["1", n + " (talento, 1/descanso longo)"])) : []);
    const wS = XW / 2 - 1.5;
    [0, 1].forEach(k => {
      const x = X0 + k * (wS + 3); pan(x, 88, wS, 195, k ? "Magias (continuação)" : "Magias conhecidas e preparadas");
      lab(x + 3, 98, "Nív."); lab(x + 12, 98, "Magia"); lab(x + wS - 3, 98, "Prep.", 6.4, "right");
      for (let r = 0, yy = 104.5; yy < 280; r++, yy += 6) { doc.setDrawColor(...RUL); doc.line(x + 2, yy + 1.4, x + wS - 2, yy + 1.4); csq(x + wS - 7, yy - 2.6, 3); const sv = k === 0 ? sp0[r] : null; if (sv) { val(x + 4, yy, sv[0] === "0" ? "min." : sv[0], 8); val(x + 12, yy, sv[1], fit(sv[1], wS - 24, 8.8)); } }
    });

    /* ---------- Page 4 : progression ---------- */
    sheetPage();
    font(F.deco, "normal", 15, VIO); doc.text("Progressão", X0, 22); font(F.body, "italic", 9, MUTD); doc.text(C("Uma linha por nível: o que seu personagem ganha ao crescer."), X1, 22, {align:"right"});
    const XP = [0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000, 85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000];
    pan(X0, 27, XW, 256);
    const cols = [[X0 + 3, "Nív."], [X0 + 13, "XP necessário"], [X0 + 32.5, "Prof."], [X0 + 47.5, "PV máx."], [X0 + 63, "Características, talentos, magias ganhas"]];
    cols.forEach(([x, t]) => lab(x, 33.5, t));
    for (let lv = 1; lv <= 20; lv++) {
      const yy = 41 + (lv - 1) * 12.1; doc.setDrawColor(...RUL); doc.setLineWidth(.2); doc.line(X0 + 2, yy + 6.4, X1 - 2, yy + 6.4);
      font(F.rub, "bold", 10, VIO); doc.text(String(lv), X0 + 6, yy + 1.5, {align:"center"});
      val(X0 + 13, yy + 1.5, String(XP[lv - 1]).replace(/\B(?=(\d{3})+(?!\d))/g, " "), 8.6); val(X0 + 33, yy + 1.5, "+" + (2 + Math.floor((lv - 1) / 4)), 8.6);
      if (lv === 1 && full) { val(X0 + 48, yy + 1.5, String(S.hp), 8.6); const t1 = CLASSES[S.c].l1.join("; "); font(F.body, "normal", 7.6, INKD); doc.splitTextToSize(C(t1), X1 - X0 - 66).slice(0, 2).forEach((s0, i) => doc.text(s0, X0 + 63, yy + 1.5 + i * 3.3)); }
    }
    [X0 + 11, X0 + 31, X0 + 46, X0 + 61].forEach(x => { doc.setDrawColor(...RUL); doc.line(x, 30, x, 281); });

    /* ---------- Page 5 : portrait et histoire ---------- */
    sheetPage();
    font(F.deco, "normal", 15, VIO); doc.text("Retrato e história", X0, 22);
    ty = 28;
    { const B = bref(false); font(F.body, "normal", 10.2, INKD); const ls = doc.splitTextToSize(C(B.t), XW - 8), hb = 12 + ls.length * 4.6 + (B.st ? 6 : 0);
      pan(X0, ty, XW, hb, "Em resumo"); font(F.body, "normal", 10.2, INKD); ls.forEach((l, i) => doc.text(l, X0 + 4, ty + 11 + i * 4.6)); if (B.st) { font(F.rub, "normal", 7.5, GLD); doc.text(C(B.st), X0 + 4, ty + hb - 3); } ty += hb + 7; }
    const secs = portrait().filter(([t]) => !t.startsWith("Quem é"));
    const wP = XW;
    const brk = need0 => { if (ty + need0 > 280) { sheetPage(); font(F.deco, "normal", 15, VIO); doc.text("Retrato e história (continuação)", X0, 22); ty = 30; } };
    secs.forEach(([t, lines]) => {
      brk(12);
      font(F.rub, "normal", 7.6, VIO); doc.text(C(t.toUpperCase()), X0, ty, {charSpace:.5}); doc.setDrawColor(...GLD); doc.setLineWidth(.3); doc.line(X0, ty + 1.3, X1, ty + 1.3); ty += 5.5;
      lines.forEach(l => doc.splitTextToSize(C(l), wP).forEach(s0 => { brk(4.3); font(F.body, "normal", 9.6, INKD); doc.text(s0, X0, ty); ty += 4.3; })); ty += 3;
    });
    if (txt("secret")) { brk(12); font(F.rub, "normal", 7.6, RED); doc.text("SEGREDO, SÓ PARA O MESTRE DO JOGO", X0, ty, {charSpace:.5}); ty += 5; doc.splitTextToSize(C(txt("secret")), wP).forEach(s0 => { brk(4.3); font(F.body, "italic", 9.6, INKD); doc.text(s0, X0, ty); ty += 4.3; }); ty += 3; }
    brk(45); pan(X0, ty, XW, 283 - ty, "O que a aventura mudou"); rules(X0, ty + 4, XW, 283 - ty - 4, 6.5);

    /* ---------- Page 6 : relations et quêtes ---------- */
    sheetPage();
    font(F.deco, "normal", 15, VIO); doc.text("Relações e missões", X0, 22);
    const tbl = (yy, h, t, hd, ws) => { pan(X0, yy, XW, h, t); let x = X0 + 3; hd.forEach((c, i) => { lab(x, yy + 10.5, c); x += ws[i] * XW; }); x = X0; ws.slice(0, -1).forEach(w0 => { x += w0 * XW; doc.setDrawColor(...RUL); doc.line(x - 1, yy + 7, x - 1, yy + h - 2); }); rules(X0, yy + 12, XW, h - 12, 6.3); };
    tbl(27, 92, "Aliados e contatos", ["Nome", "Quem é", "Onde encontrá-lo", "O que se deve"], [.24, .26, .22, .28]);
    tbl(122, 56, "Rivais e inimigos", ["Nome", "Por quê", "Onde", "Perigo"], [.24, .36, .22, .18]);
    tbl(181, 102, "Missões e pistas em curso", ["Missão ou pista", "Dada por", "Em que pé está"], [.42, .22, .36]);


    /* ---------- Notes : deux pages au moins ---------- */
    const NP = doc.getNumberOfPages() + 1; SEC.push(["journal", "Diário", NP]);
    for (let p = 0; p < 2; p++) {
      doc.addPage(); doc.setFillColor(...PAPER); doc.rect(0, 0, W, H, "F");
      doc.setDrawColor(...GOLD); doc.setLineWidth(.6); doc.rect(7, 7, W - 14, H - 14); doc.setLineWidth(.2); doc.rect(9, 9, W - 18, H - 18);
      y = M + 8; font(F.deco, "normal", 18, VIOD); doc.text(C("Diário"), W / 2, y, {align:"center"}); y += 4; sepAt(y, 60); y += 16;
      doc.setDrawColor(...RULE); doc.setLineWidth(.25);
      while (y < H - M - 8) { doc.line(M, y, W - M, y); y += 8.5; }
    }

    /* ---------- Quatrième de couverture ---------- */
    bwOff(); doc.addPage(); doc.setFillColor(...BG); doc.rect(0, 0, W, H, "F");
    if (logo) try { doc.addImage(logo, "PNG", (W - 52) / 2, H - 34 - 35, 52, 35); } catch (e) {}

    bwOn();
    /* ---------- Index ---------- */
    doc.setPage(IDX); y = M + 18;
    font(F.deco, "normal", 22, GOLDS); doc.text("Sumário", W / 2, y, {align:"center"}); y += 5; sepAt(y, 70); y += 20;
    SEC.forEach(([k, t, pg]) => {
      icon(k, M + 6, y - 9, 13);
      font(F.rub, "normal", 13, GOLDS); doc.text(C(t), M + 23, y);
      const tw = doc.getTextWidth(C(t)); font(F.rub, "bold", 13, GOLD); doc.text(String(pg), W - M - 8, y, {align:"right"});
      doc.setDrawColor(...LINE); doc.setLineWidth(.25); doc.setLineDashPattern([.6, 1.6], 0); doc.line(M + 25 + tw, y - 1, W - M - 16, y - 1); doc.setLineDashPattern([], 0);
      y += 19;
    });
    y = H - M - (player ? 52 : 40); sepAt(y, 60); y += 18;
    font(F.body, "italic", 11.5, MUT); doc.text(C("Campanha do Meio do Inverno · Sam'Areth, 1370 CV"), W / 2, y, {align:"center"}); y += 7;
    doc.text(C("Campanha em família, Natal de 2026"), W / 2, y, {align:"center"});
    if (player) { y += 12; font(F.body, "italic", 13, GOLDS); doc.text(C(heroName() + (isFem() ? ", jogada por " : ", jogado por ") + player), W / 2, y, {align:"center"}); }

    const n = doc.getNumberOfPages();
    for (let i = 2; i <= n - 1; i++) {
      doc.setPage(i); const sc = SEC.filter(x => x[2] <= i).pop();
      const ft = C(`${sc ? sc[1] + "  ·  " : ""}${heroName()}  ·  ${i}/${n}`);
      font(F.body, "italic", 8.5, MUT); const fw = doc.getTextWidth(ft), tot = fw + (sc ? 7.5 : 0), x0 = W / 2 - tot / 2;
      if (sc) icon(sc[0], x0, H - 16, 6); doc.text(ft, x0 + (sc ? 7.5 : 0), H - 11.5);
    }
    const fn = clean(heroName()).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w-]+/g, "-").replace(/^-|-$/g, "") || "heros";
    doc.save(`caderno-${fn}.pdf`);
    toast("Caderno baixado");
  } catch (e) {
    console.error(e);
    toast("Falhou: verifique a conexão e tente de novo");
  } finally { btn.disabled = false; btn.textContent = "Baixar o caderno (PDF)"; }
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
    "index.html":{img:"../img/chargement-1.webp", vol:"D&D Samaret", t:"Ditos e não-ditos do jogador"},
    "volume-1.html":{img:"../img/chargement-3.webp", vol:"Primeiro Volume", t:"As Regras do jogo"},
    "volume-2.html":{img:"../img/chargement-1.webp", vol:"Segundo Volume", t:"O mundo, tal como você o conhece"},
    "volume-3.html":{img:"../img/chargement-2.webp", vol:"Terceiro Volume", t:"O Personagem: contextos e criação"}};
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
