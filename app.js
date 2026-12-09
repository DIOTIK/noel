/* ==========================================================================
   Moteur de la surprise. Tu n'as normalement rien à modifier ici :
   tout se règle dans amies.js
   ========================================================================== */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const R = typeof REGLAGES !== 'undefined' ? REGLAGES : {};
  const LISTE = typeof AMIES !== 'undefined' ? AMIES : [];
  const DEFAUT = typeof PAR_DEFAUT !== 'undefined' ? PAR_DEFAUT : {};

  // "Auri ", "AURI", "àuri" -> "auri"
  const norm = (s) =>
    String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '');

  /* ---------------------------------------------------------------
     DIMENSIONS DES CALQUES (écran net sur téléphone, sans saccade
     quand la barre d'adresse se cache)
     --------------------------------------------------------------- */
  const cf = $('fond');
  const xf = cf.getContext('2d');
  const cx = $('feux');
  const xx = cx.getContext('2d');
  let W = 0, H = 0, hMax = 0, dpr = 1;

  function mesurer() {
    const w = window.innerWidth;
    if (w !== W) hMax = 0;
    W = w;
    hMax = Math.max(hMax, window.innerHeight);
    H = hMax;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
  }
  function appliquer(canvas, ctx) {
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /* ---------------------------------------------------------------
     SON : petite boîte à musique (Jingle Bells, domaine public)
     générée par le navigateur, ou ton propre fichier mp3
     --------------------------------------------------------------- */
  const Son = (() => {
    let ctx = null, master = null, coupe = false, musiqueOn = false, boucle = null;
    let fichier = null, bruit = null, dernierBoum = 0;
    const N = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0 };
    const MELODIE = [
      ['E4', 1], ['E4', 1], ['E4', 2], ['E4', 1], ['E4', 1], ['E4', 2],
      ['E4', 1], ['G4', 1], ['C4', 1.5], ['D4', .5], ['E4', 4],
      ['F4', 1], ['F4', 1], ['F4', 1.5], ['F4', .5], ['F4', 1], ['E4', 1], ['E4', 1],
      ['E4', .5], ['E4', .5], ['E4', 1], ['D4', 1], ['D4', 1], ['E4', 1], ['D4', 2], ['G4', 2],
    ];
    const TEMPO = 0.42; // secondes par temps

    function init() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = coupe ? 0 : 0.55;
        master.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') ctx.resume();
      return true;
    }
    function cloche(freq, t, duree, vol) {
      const g = ctx.createGain();
      const g2 = ctx.createGain();
      const o = ctx.createOscillator();
      const o2 = ctx.createOscillator();
      o.type = 'sine'; o2.type = 'sine';
      o.frequency.value = freq; o2.frequency.value = freq * 2;
      g2.gain.value = 0.25;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0008, t + duree);
      o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
      o.start(t); o2.start(t); o.stop(t + duree + 0.05); o2.stop(t + duree + 0.05);
    }
    function carillon() {
      if (!ctx || coupe) return;
      const t = ctx.currentTime + 0.03;
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => cloche(f, t + i * 0.11, 1.3, 0.3));
    }
    function tour() {
      if (!ctx || !musiqueOn) return;
      let t = ctx.currentTime + 0.1;
      for (const [n, b] of MELODIE) {
        cloche(N[n], t, Math.max(0.55, b * TEMPO * 1.6), 0.26);
        t += b * TEMPO;
      }
      boucle = setTimeout(tour, (t - ctx.currentTime + 1.5) * 1000);
    }
    // ===== AJOUT : une musique par code =====
    let srcActuelle = '';
    function musique(on, src) {
      musiqueOn = on;
      clearTimeout(boucle);
      src = src || '';
      if (fichier) fichier.pause();
      if (on && src) {
        if (!fichier || srcActuelle !== src) {
          srcActuelle = src;
          fichier = new Audio(src);
          fichier.loop = true;
          fichier.volume = 0.6;
          // fichier introuvable ou illisible -> on joue la petite mélodie intégrée
          fichier.addEventListener('error', () => {
            fichier = null; srcActuelle = '';
            if (musiqueOn && init()) tour();
          }, { once: true });
        }
        fichier.muted = coupe;
        fichier.play().catch(() => {});
        return;
      }
      if (on && init()) tour();
    }
    // ===== FIN DE L'AJOUT =====
    function boum() {
      if (!ctx || coupe) return;
      const now = ctx.currentTime;
      if (now - dernierBoum < 0.12) return;
      dernierBoum = now;
      if (!bruit) {
        bruit = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.4), ctx.sampleRate);
        const d = bruit.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
      }
      const s = ctx.createBufferSource();
      const f = ctx.createBiquadFilter();
      const g = ctx.createGain();
      s.buffer = bruit; f.type = 'lowpass'; f.frequency.value = 700; g.gain.value = 0.3;
      s.connect(f); f.connect(g); g.connect(master);
      s.start(now);
    }
    function basculer() {
      coupe = !coupe;
      if (master) master.gain.value = coupe ? 0 : 0.55;
      if (fichier) fichier.muted = coupe;
      return coupe;
    }
    return { init, carillon, musique, boum, basculer };
  })();

  /* ---------------------------------------------------------------
     FOND : étoiles qui scintillent, neige, étoile filante
     --------------------------------------------------------------- */
  let etoiles = [], flocons = [], filante = null, prochaineFilante = 4000;

  function nouveauFlocon(partout) {
    const z = rnd(0.25, 1);
    return { x: rnd(0, W), y: partout ? rnd(0, H) : -10, z, r: 1 + z * 2.6, vy: 0.35 + z * 1.15, ph: rnd(0, 6.28), amp: rnd(0.2, 0.7) };
  }
  function initFond() {
    const nE = Math.round(Math.min(170, (W * H) / 7500));
    etoiles = Array.from({ length: nE }, () => ({ x: rnd(0, W), y: rnd(0, H * 0.85), r: rnd(0.4, 1.5), p: rnd(0, 6.28), v: rnd(0.015, 0.05) }));
    const nF = reduit ? 30 : Math.round(Math.min(170, (W * H) / 9000));
    flocons = Array.from({ length: nF }, () => nouveauFlocon(true));
  }
  function dessinerFond(t) {
    xf.clearRect(0, 0, W, H);
    xf.fillStyle = '#fff';
    for (const e of etoiles) {
      e.p += e.v;
      xf.globalAlpha = Math.max(0.05, 0.45 + Math.sin(e.p) * 0.45);
      xf.beginPath(); xf.arc(e.x, e.y, e.r, 0, 6.283); xf.fill();
    }
    if (!reduit) {
      if (!filante && t > prochaineFilante) {
        filante = { x: rnd(W * 0.4, W), y: rnd(0, H * 0.3), vx: -rnd(7, 10), vy: rnd(3, 5), vie: 1 };
      }
      if (filante) {
        const f = filante;
        f.x += f.vx; f.y += f.vy; f.vie -= 0.018;
        const qx = f.x - f.vx * 6, qy = f.y - f.vy * 6;
        const g = xf.createLinearGradient(f.x, f.y, qx, qy);
        g.addColorStop(0, `rgba(255,255,255,${Math.max(0, f.vie)})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        xf.globalAlpha = 1; xf.strokeStyle = g; xf.lineWidth = 2;
        xf.beginPath(); xf.moveTo(f.x, f.y); xf.lineTo(qx, qy); xf.stroke();
        if (f.vie <= 0) { filante = null; prochaineFilante = t + rnd(6000, 12000); }
      }
    }
    xf.fillStyle = '#fff';
    for (const f of flocons) {
      f.y += f.vy; f.ph += 0.012; f.x += Math.sin(f.ph) * f.amp;
      if (f.y > H + 10) Object.assign(f, nouveauFlocon(false));
      if (f.x < -10) f.x = W + 10;
      if (f.x > W + 10) f.x = -10;
      xf.globalAlpha = 0.35 + f.z * 0.6;
      xf.beginPath(); xf.arc(f.x, f.y, f.r, 0, 6.283); xf.fill();
    }
    xf.globalAlpha = 1;
    requestAnimationFrame(dessinerFond);
  }

  /* ---------------------------------------------------------------
     FEUX D'ARTIFICE : vraies fusées avec traînées, et des cœurs ❤
     --------------------------------------------------------------- */
  const COULEURS = ['#ffd36b', '#ff7a9c', '#6be7ff', '#8affc1', '#ffa94d', '#ffffff', '#c9a0ff'];
  let fusees = [], parts = [], feuxActif = false, ambiance = false;
  const couleurAuHasard = () => COULEURS[(Math.random() * COULEURS.length) | 0];

  function lancer(x, yCible, forme) {
    fusees.push({
      x, y: H + 10, vx: rnd(-0.4, 0.4), vy: -rnd(12, 14.5), yCible,
      forme: forme || (Math.random() < 0.28 ? 'coeur' : 'rond'), c: couleurAuHasard(),
    });
    demarrerFeux();
  }
  function lancerAuto() {
    const large = W > 820;
    const x = large ? (Math.random() < 0.5 ? rnd(W * 0.08, W * 0.28) : rnd(W * 0.72, W * 0.92)) : rnd(W * 0.15, W * 0.85);
    lancer(x, rnd(window.innerHeight * 0.12, window.innerHeight * 0.42));
  }
  function exploser(f) {
    Son.boum();
    const coeur = f.forme === 'coeur';
    const n = coeur ? 64 : (reduit ? 36 : 72);
    const c2 = couleurAuHasard();
    for (let i = 0; i < n; i++) {
      let vx, vy;
      if (coeur) {
        const t = (i / n) * 6.2832;
        vx = 16 * Math.pow(Math.sin(t), 3) * 0.17;
        vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.17;
      } else {
        const a = (i / n) * 6.2832 + rnd(-0.05, 0.05);
        const s = (i % 2 ? 1.6 : 2.9) * rnd(0.8, 1.15) * 1.15;
        vx = Math.cos(a) * s; vy = Math.sin(a) * s;
      }
      parts.push({ x: f.x, y: f.y, vx, vy, vie: 1, d: rnd(0.009, 0.016), c: coeur ? '#ff6f9c' : (i % 3 ? f.c : c2), t: rnd(1.2, 2.4) });
    }
  }
  function eclat(x, y) {
    exploser({ x, y, forme: Math.random() < 0.5 ? 'coeur' : 'rond', c: couleurAuHasard() });
    demarrerFeux();
  }
  function finale(n) {
    for (let i = 0; i < n; i++) setTimeout(() => { if (!document.hidden) lancerAuto(); }, i * (reduit ? 700 : 360));
  }
  function demarrerFeux() {
    if (!feuxActif) { feuxActif = true; requestAnimationFrame(boucleFeux); }
  }
  function boucleFeux() {
    xx.globalCompositeOperation = 'destination-out';
    xx.fillStyle = 'rgba(0,0,0,0.2)';
    xx.fillRect(0, 0, W, H);
    xx.globalCompositeOperation = 'lighter';

    for (let i = fusees.length - 1; i >= 0; i--) {
      const f = fusees[i];
      f.x += f.vx; f.y += f.vy; f.vy *= 0.985;
      xx.globalAlpha = 1; xx.strokeStyle = '#ffe9b0'; xx.lineWidth = 2; xx.lineCap = 'round';
      xx.beginPath(); xx.moveTo(f.x - f.vx * 2, f.y - f.vy * 2.2); xx.lineTo(f.x, f.y); xx.stroke();
      if (f.y <= f.yCible || f.vy > -2.4) { fusees.splice(i, 1); exploser(f); }
    }
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.x += p.vx; p.y += p.vy; p.vx *= 0.972; p.vy = p.vy * 0.972 + 0.035; p.vie -= p.d;
      if (p.vie <= 0) { parts.splice(i, 1); continue; }
      xx.globalAlpha = Math.min(1, p.vie * 1.4); xx.fillStyle = p.c;
      xx.beginPath(); xx.arc(p.x, p.y, p.t * (0.5 + p.vie * 0.5), 0, 6.283); xx.fill();
    }
    xx.globalAlpha = 1;

    if (fusees.length || parts.length) {
      requestAnimationFrame(boucleFeux);
    } else {
      xx.globalCompositeOperation = 'source-over';
      xx.clearRect(0, 0, W, H);
      feuxActif = false;
    }
  }
  setInterval(() => { if (ambiance && !document.hidden) lancerAuto(); }, 3600);

  /* ---------------------------------------------------------------
     OUTILS DE SCÈNE
     --------------------------------------------------------------- */
  const montrer = (el) => { el.hidden = false; };
  const aller = (el) => el.scrollIntoView({ behavior: reduit ? 'auto' : 'smooth', block: 'center' });

  function ecrire(el, texte) {
    return new Promise((fini) => {
      el.textContent = '';
      el.classList.add('ecrit');
      let i = 0, termine = false;
      const fin = () => {
        if (termine) return;
        termine = true;
        el.textContent = texte;
        el.classList.remove('ecrit');
        el.removeEventListener('click', fin);
        fini();
      };
      el.addEventListener('click', fin); // un clic affiche tout le texte
      const delai = reduit ? 0 : Math.max(14, Math.min(34, 3200 / Math.max(1, texte.length)));
      (function pas() {
        if (termine) return;
        if (i >= texte.length) { fin(); return; }
        i++;
        el.textContent = texte.slice(0, i);
        setTimeout(pas, delai);
      })();
    });
  }

  /* ---------------------------------------------------------------
     SCÉNARIO DE LA SURPRISE
     --------------------------------------------------------------- */
  async function jouerScene(ami, f) {
    montrer($('c-sapin')); await dormir(300);

    const titre = $('c-titre');
    titre.textContent = f(ami.titre);
    montrer(titre); await dormir(700);

    // Photo (avec une jolie initiale si la photo est introuvable)
    $('fleurs-haut').textContent = R.decorCadre || '';
    $('fleurs-bas').textContent = R.decorCadre || '';
    const img = $('c-photo');
    const polaroid = $('c-photo-zone').querySelector('.polaroid');
    if (polaroid) {
      polaroid.classList.toggle('photo-coeur', Boolean(ami.cadreCoeur));
    }
    img.alt = 'Photo de ' + (ami.prenom || '');
    const sansPhoto = () => {
      img.remove();
      const v = document.createElement('div');
      v.className = 'vide';
      v.textContent = (ami.prenom || '').trim().charAt(0).toUpperCase() || '🎁';
      $('cadre').appendChild(v);
    };
    img.onerror = sansPhoto;
    if (ami.photo) img.src = ami.photo; else sansPhoto();
    $('c-legende').textContent = ami.legende || ami.prenom || '';
    montrer($('c-photo-zone')); await dormir(1100);

    // Message écrit lettre par lettre
    const msg = $('c-message');
    montrer(msg);
    await ecrire(msg, f(ami.message));
    await dormir(500);

    // Poème, ligne après ligne
    const lignes = ami.poeme || [];
    if (lignes.length) {
      const pq = $('c-poeme');
      pq.innerHTML = '';
      lignes.forEach((l, i) => {
        const s = document.createElement('span');
        s.textContent = f(l);
        s.style.setProperty('--i', i);
        pq.appendChild(s);
      });
      montrer(pq); aller(pq);
      await dormir(lignes.length * (reduit ? 100 : 900) + 600);
    }

    // Petits cadeaux à ouvrir
    const voeux = (ami.voeux || []).slice(0, 3);
    if (voeux.length) {
      const boite = $('c-voeux');
      const texteVoeu = $('c-voeu-texte');
      boite.innerHTML = '';
      let ouverts = 0;
      const ouverts_emojis = ['💫', '🌟', '💖'];
      voeux.forEach((v, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'mini-cadeau';
        b.textContent = '🎁';
        b.style.setProperty('--i', i);
        b.setAttribute('aria-label', 'Ouvrir le cadeau ' + (i + 1));
        b.addEventListener('click', () => {
          if (b.classList.contains('ouvert')) { texteVoeu.textContent = f(v); return; }
          b.classList.add('ouvert');
          b.textContent = ouverts_emojis[i % ouverts_emojis.length];
          ouverts++;
          const r = b.getBoundingClientRect();
          eclat(r.left + r.width / 2, r.top);
          Son.carillon();
          texteVoeu.style.animation = 'none';
          void texteVoeu.offsetWidth;
          texteVoeu.style.animation = '';
          texteVoeu.textContent = f(v);
          if (ouverts === voeux.length) {
            setTimeout(() => { finale(reduit ? 2 : 6); Son.carillon(); montrer($('c-final')); aller($('c-final')); }, 700);
          }
        });
        boite.appendChild(b);
      });
      montrer($('c-voeux-zone'));
      await dormir(600);
    }

    // Fin
    const st = $('c-sous-titre');
    if (ami.sousTitre) { st.textContent = f(ami.sousTitre); montrer(st); }
    const sg = $('c-signature');
    if (ami.signature) { sg.textContent = f(ami.signature); montrer(sg); }
    montrer($('rejouer'));
    ambiance = true;
  }

  // ===== AJOUT (code 4444) : reprendre les textes d'un autre code (ex. modele: "1111") =====
  const CLES_TEXTES = ['titre', 'message', 'poeme', 'voeux', 'sousTitre', 'signature', 'legende', 'musique'];
  function textesDuModele(codeModele) {
    const m = LISTE.find((a) => norm(a.code) === norm(codeModele));
    const t = {};
    if (m) CLES_TEXTES.forEach((k) => { if (m[k] !== undefined) t[k] = m[k]; });
    return t;
  }
  // ===== FIN DE L'AJOUT =====

  async function ouvrir(brut, ecran) {
    const modele = brut.modele ? textesDuModele(brut.modele) : {};
    const ami = Object.assign({}, DEFAUT, modele, brut);
    const f = (s) => String(s == null ? '' : s).replace(/\{prenom\}/g, ami.prenom || '');

    Son.init();
    Son.musique(true, ami.musique || R.musique);   // AJOUT : musique propre au code (sinon réglage général, sinon mélodie intégrée)
    const depart = ecran || $('porte');
    depart.classList.add('sortie');
    await dormir(500);
    depart.hidden = true;

    const emb = $('emballage');
    emb.hidden = false;
    Son.carillon();
    await dormir(reduit ? 400 : 1700);
    emb.classList.add('explose');
    Son.carillon();
    finale(reduit ? 3 : 7);
    await dormir(reduit ? 200 : 700);
    emb.hidden = true;

    $('scene').hidden = false;
    $('son').hidden = false;
    window.scrollTo(0, 0);
    await jouerScene(ami, f);
  }

  /* ---------------------------------------------------------------
     CODE SECRET
     --------------------------------------------------------------- */
  let essais = 0, verrou = false;
  $('formulaire').addEventListener('submit', (e) => {
    e.preventDefault();
    if (verrou) return;
    const saisie = norm($('code').value);
    const ami = saisie ? LISTE.find((a) => norm(a.code) === saisie) : null;
    if (ami) {
      $('erreur').textContent = '';
      if (ami.libre) { afficherPerso(ami); return; }   // AJOUT (code 4444)
      verrou = true;
      ouvrir(ami);
      return;
    }
    essais++;
    $('erreur').textContent = '❌ Ce n’est pas le bon code, réessaie…';
    const champ = $('code');
    champ.value = '';
    champ.classList.remove('secoue');
    void champ.offsetWidth;
    champ.classList.add('secoue');
    champ.focus();
    if (essais >= 2 && R.indice) {
      $('indice').textContent = R.indice;
      $('indice').hidden = false;
    }
  });

  /* ---------------------------------------------------------------
     AJOUT (code 4444) : la personne saisit son prénom et choisit
     sa photo (la photo reste dans son navigateur, rien n'est envoyé)
     --------------------------------------------------------------- */
  let amiLibre = null, urlPhoto = '';

  function afficherPerso(ami) {
    amiLibre = ami;
    $('porte').classList.add('sortie');
    setTimeout(() => {
      $('porte').hidden = true;
      $('perso').classList.remove('sortie');
      $('perso').hidden = false;
      $('perso-nom').focus();
    }, 400);
  }

  $('perso-photo').addEventListener('change', (e) => {
    const fichier = e.target.files && e.target.files[0];
    $('perso-erreur').textContent = '';
    if (!fichier) return;
    if (!fichier.type || !fichier.type.startsWith('image/')) {
      $('perso-erreur').textContent = '❌ Ce fichier n’est pas une image.';
      e.target.value = '';
      return;
    }
    if (urlPhoto) URL.revokeObjectURL(urlPhoto);
    urlPhoto = URL.createObjectURL(fichier);
    const apercu = $('perso-apercu-img');
    apercu.onerror = () => {
      $('perso-erreur').textContent = '❌ Cette photo ne peut pas être affichée, essaie une photo JPG ou PNG.';
      $('perso-apercu').hidden = true;
      urlPhoto = '';
    };
    apercu.src = urlPhoto;
    $('perso-apercu').hidden = false;
    $('perso-bouton').textContent = '📸 Changer de photo';
  });

  $('perso-retour').addEventListener('click', () => {
    $('perso').hidden = true;
    $('porte').hidden = false;
    $('porte').classList.remove('sortie');
    $('code').value = '';
    $('code').focus();
  });

  $('perso-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (verrou) return;
    let nom = $('perso-nom').value.replace(/\s+/g, ' ').trim();
    if (!nom) {
      $('perso-erreur').textContent = '✏️ Écris ton prénom pour continuer.';
      $('perso-nom').focus();
      return;
    }
    nom = nom.toLowerCase().replace(/(^|[\s-])\p{L}/gu, (m) => m.toUpperCase());   // « mariam koné » -> « Mariam Koné »
    verrou = true;
    $('perso-erreur').textContent = '';
    ouvrir(Object.assign({}, amiLibre, { prenom: nom, photo: urlPhoto }), $('perso'));
  });
  /* ===== FIN DE L'AJOUT ===== */

  $('son').addEventListener('click', () => {
    const coupe = Son.basculer();
    $('son').textContent = coupe ? '🔇' : '🔊';
    $('son').setAttribute('aria-pressed', String(!coupe));
  });
  $('rejouer').addEventListener('click', () => { finale(reduit ? 3 : 8); Son.carillon(); });

  /* ---------------------------------------------------------------
     DÉMARRAGE
     --------------------------------------------------------------- */
  function toutInitialiser() {
    mesurer();
    appliquer(cf, xf);
    appliquer(cx, xx);
    initFond();
  }
  if (R.titreOnglet) document.title = R.titreOnglet;
  $('accueil-titre').textContent = R.accueilTitre || 'Joyeux Noël';
  $('accueil-texte').textContent = R.accueilTexte || '';
  toutInitialiser();
  requestAnimationFrame(dessinerFond);

  let minuteur;
  window.addEventListener('resize', () => {
    clearTimeout(minuteur);
    minuteur = setTimeout(() => {
      const avant = W + 'x' + H;
      mesurer();
      if (W + 'x' + H !== avant) toutInitialiser();
    }, 200);
  });
})();
