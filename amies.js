/* ==========================================================================
   CONFIGURATION : c'est le SEUL fichier que tu as besoin de modifier.
   (Sauvegarde, puis ouvre index.html dans ton navigateur pour tester.)

   
/* ---------- 1. RÉGLAGES GÉNÉRAUX ---------- */
const REGLAGES = {
  // Titre dans l'onglet du navigateur
  titreOnglet: "🎄 Une surprise t'attend",

  // Écran d'accueil (avant le code)
  accueilTitre: "Joyeux Noël",   // évite les émojis dans ce titre (ils s'affichent mal)
  accueilTexte: "Entre ton code secret pour ouvrir ton cadeau",

  // Apparaît après 2 mauvais essais (laisse "" pour ne rien afficher)
  indice: "Indice : ton code se trouve dans le message que je t'ai envoyé 😉",

  // Décor autour de la photo (tes fleurs ! remplace par "❄️ ⭐ ❄️" si tu préfères)
  decorCadre: "🌸 🌷 🌹 🌷 🌸",

  // Musique : laisse "" pour la petite mélodie de boîte à musique intégrée,
  // ou écris "musique.mp3" (fichier à mettre dans le dossier) pour ta musique.
  musique: "",
};

/* ---------- 2. TEXTES COMMUNS (utilisés si une amie n'a pas les siens) ---------- */
const PAR_DEFAUT = {
  titre: "Joyeux Noël, {prenom} !",

  message:
    "Chère {prenom},  " +
    "Que cette fêtede  Noël t'apporte la paix, la joie et tout ce que ton cœur désire. " +
    "Quelle chance de t'avoir dans ma vie.",

  // Chaque ligne apparaît l'une après l'autre
  poeme: [
    "Sous la neige qui danse et les étoiles qui brillent,",
    "Je pense à toi, ma douce amie.",
    "Que ce Noël t'offre mille lumières,",
    "Et que la joie dans ton cœur ne s'éteigne jamais.",
  ],

  // Les 3 petits cadeaux à ouvrir (mets 0 à 3 messages, pas plus)
  voeux: [
      "Que 2026 se termine de la merveilleuse des manière possible .",
      "Que tes plus beaux rêves trouvent enfin leur chemin.",
      "N'oublie que tu comptes énormément pour moi. ",
      "bonne fête de Noël et aie une merveilleuse fin d'année 2026 !",
  ],

  sousTitre: "✨ Que ce jour te soit béni ✨",
  signature: "Avec toute mon affection "+
                "KEVIN",
};

/* ---------- 3. TES CODES ---------- */
/* Pour chaque code : ce que la personne reçoit.
   - Un code "normal" a un prénom et une photo déjà prêts (prenom, photo).
   - Un code "libre" (libre: true) demande à la personne d'écrire son prénom
     et de choisir sa photo avant d'ouvrir son cadeau.
   - message / poeme / voeux / titre / sousTitre / signature : texte rien que pour
     ce code. Ce que tu n'écris pas est repris dans PAR_DEFAUT (section 2).
   - modele: "1111" = reprend tous les textes du code 1111.
   Le code peut s'écrire en majuscules ou minuscules, avec ou sans accents.   */
const AMIES = [
  {
    code: "cherie",           // 👈 change-le pour quelque chose de personnel
    prenom: "Auriane",         // 👈 corrige le prénom si besoin
    photo: "photo.png",
    musique: "musique-auri.mp3",
    cadreCoeur: true,

    // 👇 TEXTE DU CODE 1111 : remplace-le par le tien
    message:
      "Très Chère {prenom}, merci pour ta bonne humeur  " +
      "qui illuminent mes journées  " +
      "Je te souhaite une journée remplie de joie, de rires et de sourires. " +
      "Que cette fête soit un moment de bonheur partagé avec ceux que tu aimes. " +
      "je t'aime❤️❤️❤️",
    poeme: [
      
    ],
    voeux: [
      "Que 2026 se termine de la merveilleuse des manière possible pour toi.",
      "Que ton sourire reste aussi lumineux que toujours.",
      "Merci d'être mon amie, ma dulciné, mon amour pour la vie ❤️❤️❤️",
    ],
  },
// pour nelly
  {
    code: "nelly",
    prenom: "Nelly",
    photo: "photo1.jpeg",
    musique: "musique-noel.mp3",
    // (pas de texte ici : elle reçoit les textes de PAR_DEFAUT)
     message:[
    "Très Chère {prenom}, cette année encore, tu as rendu mes jours plus lumineux. " +
    "Merci pour ta présence et ta fidélité. " +
    "Que ce jour de Noël t'apporte la paix, la joie et tout ce que ton cœur désire. " +
    "merci pour tout "+
    " Quelle chance de t'avoir sur mon chemin" +
    " Une amie précieuse " +
    " Merci pour ta présence et pour tout ce que tu fais" +
    " Que le Seigneur te le rende au-delà de tes souhaits" 
    ],
  // Chaque ligne apparaît l'une après l'autre
  poeme: [
  "Sous les étoiles qui illuminent cette nuit sacrée",
  " NOUS célébrons la naissance de Jésus, notre Sauveur .",
  " Que sa lumière éclaire tes sentiers",
  " Et que sa grâce t'accompagne pour l'éternité.",

  "Que le Seigneur remplisse ton cœur de paix",
  "Qu'il te donne la force d'avancer sans jamais faiblir",
  "Qu'il bénisse tes projets et chacun de tes souhaits",
  "Et que son amour ne cesse jamais de t'épanouir",

  "Joyeux Noël, que Jésus soit ta lumière et ta joie !"
  ],
  },
  // pour anaïs
  {
    code: "anaïs",
    prenom: "anaïs",
    photo: "photo1.jpg",
    musique: "musique-noel.mp3",
    // (pas de texte ici : elle reçoit les textes de PAR_DEFAUT)
     message:[
    "Très Chère {prenom}, cette année encore, tu as rendu mes jours plus lumineux. " +
    "Merci pour ta présence et ta fidélité. " +
    "Que ce jour de Noël t'apporte la paix, la joie et tout ce que ton cœur désire. " +
    "merci pour tout "+
    " Quelle chance de t'avoir connu" +
    " Une amie précieuse " +
    " Merci pour ta présence et pour tout ce que tu fais" +
    " Que le Seigneur te le rende au-delà de tes souhaits" 
    ],
  // Chaque ligne apparaît l'une après l'autre
  poeme: [
  "Sous les étoiles qui illuminent cette nuit sacrée",
  " NOUS célébrons la naissance de Jésus, notre Sauveur .",
  " Que sa lumière éclaire tes sentiers",
  " Et que sa grâce t'accompagne pour l'éternité.",

  "Que le Seigneur remplisse ton cœur de paix",
  "Qu'il te donne la force d'avancer sans jamais faiblir",
  "Qu'il bénisse tes projets et chacun de tes souhaits",
  "Et que son amour ne cesse jamais de t'épanouir",

  "Joyeux Noël, que Jésus soit ta lumière et ta joie !"
  ],
  },
// pour les amis
  {
    // 👇 CODE LIBRE : la personne écrit son prénom et choisit sa photo
    code: "ami",
    libre: true,
    musique: "musique-nelly.mp3",

    // 👇 TEXTE DU CODE 3333 : remplace-le par le tien
    titre: "Bonne fête de Noël, {prenom} !",
    message:[
      "Très joyeux Noël, cher(e) {prenom} ! "+
      "Que ce jour soit rempli de bonheur, "+
      "Et que la nouvelle année réalise "+
      "tous tes plus beaux projets."
    ],   
    poeme: [
      "Passe un très beau Noël, {prenom} !",
      "Que cette fêtes remplisse ta maison",
      "De paix, de santé et de réussite",
      "Pour chaque jour de la nouvelle année.",
      "Que chaque jour de l'année qui vient",
      "Soit un cadeau pour ton cœur.",
    ],
    voeux: [
      "Que la nouvelle année t'apporte la santé,",
      "Que chaque jour soit rempli de bonheur et de lumière.",
      "Que tes rêves les plus chers se réalisent.",
    ],
  },
// pour noel
  {
    // 👇 CODE LIBRE : même fonctionnement que 3333, mais avec les textes du code 1111
    code: "noel2026",
    musique: "musique-noel.mp3",
    libre: true,
         
     titre: "Bonne fête de Noël, {prenom} !",
    message:[
      'Très chère {prenom}, en ce jour béni de Noël, '+
      "  Je remercie le Seigneur de t'avoir accordé sa grâce.\n "+
     "  Et je prie que Dieu veille toujours sur toi.           "+
     "   Que Jésus remplisse ton cœur de paix                   " +
      "  Qu'il t'accorde la joie et l'amour à jamais" +
      "  Qu'il guide tes pas et bénisse tes projets" +
      "  Et que sa grâce t'accompagne chaque jour " +
      "  Joyeux Noël ! Que Dieu te bénisse abondamment. ❤️"
         ],
  poeme: [
      "Que cette fête t'apporte beaucoup de joie,",
      "De doux moments auprès des tiens",
      "Et une merveilleuse année à venir.",
      "travaillons pour l'oeuvre de Dieu",
      " et soyons des témoins de sa lumière dans le monde.",
    ],
    voeux: [
      "Que cette nouvelle année te réserve de belles victoires.",
      "Que la paix et la joie remplissent ta maison.",
      "travaillons pour l'oeuvre de Dieu",
    ],
  },
  //pour pasta
  {
    code: "noel",
    prenom: "pasteur ASSAMOA",
    photo: "pasta.jpg",
    musique: "musique-noel.mp3",
    // (pas de texte ici : elle reçoit les textes de PAR_DEFAUT)
     message:[
    "Très Chère {prenom}, En cette merveilleuse fête de Noël, je voudrais vous exprimer toute ma reconnaissance et vous témoigner mon profond respect."+
     " Votre engagement au service de Dieu, vos enseignements et vos prières sont des semences précieuses dont les fruits dépassent parfois ce que les yeux peuvent voir." +
    " Que le Seigneur, dont nous célébrons la naissance, renouvelle vos forces,"+
     " élargisse votre vision et vous accorde une grâce particulière dans chaque domaine de votre vie."+ 
     " Qu'Il bénisse votre famille, affermisse votre ministère et fasse de la nouvelle année une saison d'élévation,"+
      " de victoire et d'accomplissement."
    ],
  // Chaque ligne apparaît l'une après l'autre
  poeme: [
  "Sous les étoiles qui illuminent cette nuit sacrée",
  " NOUS célébrons la naissance de Jésus, notre Sauveur .",
  " Que sa lumière éclaire vos sentiers",
  " Et que sa grâce vous accompagne pour l'éternité.",

  "Que le Seigneur remplisse votre cœur de paix",
  "Qu'il vous donne la force d'avancer sans jamais faiblir",
  "Qu'il bénisse vos projets et chacun de vos souhaits",
  "Et que son amour ne cesse jamais de s'épanouir",

  "Joyeux Noël, que Jésus soit votre lumière et votre joie !"
  ],
  },
  // pour mariama
  {
    code: "mariama",
    prenom: "Mariama",
    photo: "pco.jpeg",
    musique: "musique-auri.mp3",
    // (pas de texte ici : elle reçoit les textes de PAR_DEFAUT)
     message:[
    "Très Chère {prenom}, " +
    "Que ce jour de Noël t'apporte la paix, la joie et tout ce que ton cœur désire. " +
    "merci pour tout "+
    " Quelle chance de t'avoir sur mon chemin" +
    " Une amie précieuse " +
    " Merci pour ta présence et pour tout ce que tu fais" +
    " Que le Seigneur te le rende au-delà de tes souhaits" 
    ],
  // Chaque ligne apparaît l'une après l'autre
  poeme: [
  "Que cette fête t'apporte beaucoup de joie,",
      "De doux moments auprès des tiens",
      "Et une merveilleuse année à venir.",
      "travaillons pour l'oeuvre de Dieu",
      " et soyons des témoins de sa lumière dans le monde.",
  ],
  },
  // hkcly
  {
    // 👇 CODE LIBRE : la personne écrit son prénom et choisit sa photo
    code: "hkcly2026",
    prenom: "hkcly",
    photo: "HK.jpeg",
     musique: "musique-nelly.mp3",

    // 👇 TEXTE DU CODE 3333 : remplace-le par le tien
    titre: "Bonne fête de Noël, {prenom} !",
    message:[
      "salut HANGUIYO  " +
      "Très joyeux Noël à toi ! "+
      "Que ce jour soit rempli de bonheur, "+
      "Et que la nouvelle année réalise "+
      "tous tes plus beaux projets."
    ],   
    poeme: [
      "Passe un très beau Noël, {prenom} !",
      "Que cette fêtes remplisse ta maison",
      "De paix, de santé et de réussite",
      "Pour chaque jour de la nouvelle année.",
      "Que chaque jour de l'année qui vient",
      "Soit un cadeau pour ton cœur.",
    ],
    voeux: [
      "Que la nouvelle année t'apporte la santé,",
      "Que chaque jour soit rempli de bonheur et de lumière.",
      "Que tes rêves les plus chers se réalisent.",
    ],
  },
  // pour lois
  {
    // 👇 CODE LIBRE : la personne écrit son prénom et choisit sa photo
    code: "lois2026",
    prenom: "Loïs",
    photo: "lois.jpeg",
     musique: "musique-nelly.mp3",

    // 👇 TEXTE DU CODE 3333 : remplace-le par le tien
    titre: "Bonne fête de Noël, {prenom} !",
    message:[
      "salut très chère LOÏS  " +
      "Très joyeux Noël à toi ! "+
      "Que ce jour soit rempli de bonheur, "+
      "Et que la nouvelle année réalise "+
      "tous tes plus beaux projets."
    ],   
    poeme: [
      "Passe un très beau Noël, {prenom} !",
      "Que cette fêtes remplisse ta maison",
      "De paix, de santé et de réussite",
      "Pour chaque jour de la nouvelle année.",
      "Que chaque jour de l'année qui vient",
      "Soit un cadeau pour ton cœur.",
    ],
    voeux: [
      "Que la nouvelle année t'apporte la santé,",
      "Que chaque jour soit rempli de bonheur et de lumière.",
      "Que tes rêves les plus chers se réalisent.",
    ],
  },
  // tra lou
  {
    code: "lou",
    prenom: "lou",
    photo: "tra.jpeg",
     musique: "musique-noel.mp3",

    // 👇 TEXTE DU CODE 3333 : remplace-le par le tien
    titre: "Bonne fête de Noël, {prenom} !",
    message:[
      "salut ELODIE  " +
      "Très joyeux Noël à toi ! "+
      "Que ce jour soit rempli de bonheur, "+
      "Et que la nouvelle année réalise "+
      "tous tes plus beaux projets."
    ],   
    poeme: [
      "Passe un très beau Noël, {prenom} !",
      "Que cette fêtes remplisse ta maison",
      "De paix, de santé et de réussite",
      "Pour chaque jour de la nouvelle année.",
      "Que chaque jour de l'année qui vient",
      "Soit un cadeau pour ton cœur.",
    ],
    voeux: [
      "Que la nouvelle année t'apporte la santé,",
      "Que chaque jour soit rempli de bonheur et de lumière.",
      "Que tes rêves les plus chers se réalisent.",
    ],
  },
  // for allico
  {
    // 👇 CODE LIBRE : la personne écrit son prénom et choisit sa photo
    code: "alli2026",
    prenom: "ALLICO",
    photo: "alli.jpeg",
     musique: "musique-nelly.mp3",

    // 👇 TEXTE DU CODE 3333 : remplace-le par le tien
    titre: "Bonne fête de Noël, {prenom} !",
    message:[
      "salut ALLICO  " +
      "Très joyeux Noël à toi ! "+
      "Que ce jour soit rempli de bonheur, "+
      "Et que la nouvelle année réalise "+
      "tous tes plus beaux projets."
    ],   
    poeme: [
      "Passe un très beau Noël, {prenom} !",
      "Que cette fêtes remplisse ta maison",
      "De paix, de santé et de réussite",
      "Pour chaque jour de la nouvelle année.",
      "Que chaque jour de l'année qui vient",
      "Soit un cadeau pour ton cœur.",
    ],
    voeux: [
      "Que la nouvelle année t'apporte la santé,",
      "Que chaque jour soit rempli de bonheur et de lumière.",
      "Que tes rêves les plus chers se réalisent.",
    ],
  },
  // babara
  {
    // 👇 CODE LIBRE : même fonctionnement que 3333, mais avec les textes du code 1111
    code: "babara",
    musique: "musique-noel.mp3",
    prenom: "babara",
    photo: "babara.jpg",
         
     titre: "Bonne fête de Noël, {prenom} !",
    message:[
      'Très chère {prenom}, en ce jour béni de Noël, '+
      "  Je remercie le Seigneur de t'avoir accordé sa grâce.\n "+
     "  Et je prie que Dieu veille toujours sur toi.           "+
     "   Que Jésus remplisse ton cœur de paix                   " +
      "  Qu'il t'accorde la joie et l'amour à jamais" +
      "  Qu'il guide tes pas et bénisse tes projets" +
      "  Et que sa grâce t'accompagne chaque jour " +
      "merci pour tous tes service"+
      "  Joyeux Noël ! Que Dieu te bénisse abondamment. ❤️"
         ],
  poeme: [
      "Sous les étoiles qui illuminent cette nuit sacrée",
      " NOUS célébrons la naissance de Jésus, notre Sauveur .",
      " Que sa lumière éclaire tes sentiers",
      " Et que sa grâce t'accompagne pour l'éternité.",
      "Que le Seigneur remplisse ton cœur de paix",
      "Qu'il te donne la force d'avancer sans jamais faiblir",
      "Qu'il bénisse tes projets et chacun de tes souhaits",
      "Et que son amour ne cesse jamais de s'épanouir",
      "Que cette fête t'apporte beaucoup de joie,",
      "De doux moments auprès des tiens",
      "Et une merveilleuse année à venir.",
      "travaillons pour l'oeuvre de Dieu",
      " et soyons des témoins de sa lumière dans le monde.",
      "Joyeux Noël, que Jésus soit ta lumière et ta joie !"
    ],
    voeux: [
      "Que cette nouvelle année te réserve de belles victoires.",
      "Que la paix et la joie remplissent ta maison.",
      "travaillons pour l'oeuvre de Dieu",
    ],
  },

];
// les codes: alli2026, lou, lois2026, hkcly2026,mariama,
// noel, noel2026, ami, anais, nelly, babara