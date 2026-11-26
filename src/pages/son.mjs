// Le son : rubrique 13 + deux pages dédiées aux QR codes déjà distribués :
//   /playlist       <- QR code de la carte « Square print » (visuel de Dean Dorat) -> playlist Spotify « Velvet Hour by l’oeil singulier »
//   /playlistparis  <- QR code de la carte « Paris – l’œil singulier »             -> playlist Spotify « Paris »
// Liens fournis par la cliente le 22 novembre 2026. Aucune lecture automatique, aucun enregistrement hébergé :
// le lecteur officiel de Spotify n'est chargé qu'à la demande du visiteur (il dépose ses propres cookies).
import { t, tb, paras, label, fig, pic, rsvpBand, nextPage, arrow } from '../site.mjs';

export const SPOTIFY = {
  velvet: { id: '5aeasif66fSaWfNABPdNcv', name: 'Velvet Hour by l’oeil singulier' },
  paris: { id: '0w5fDkNA8cugEcLrWGB8LN', name: 'Paris' }
};
const open = id => `https://open.spotify.com/playlist/${id}`;

/** lecteur Spotify chargé au clic (aucun appel à Spotify avant), avec lien direct en secours */
const player = (key, titleFr, titleEn) => { const p = SPOTIFY[key]; return `
<div class="listen" data-listen>
<p class="listen__k">${t('Écouter sur Spotify', 'Listen on Spotify')}</p>
<div class="spotify" data-spotify="${p.id}" data-title-fr="${titleFr}" data-title-en="${titleEn}">
<button type="button" class="btn btn--red" data-spotify-load>${t('Afficher le lecteur Spotify', 'Show the Spotify player')}</button>
<p class="small">${t('Le lecteur est fourni par Spotify, qui peut déposer des cookies. Rien ne se lance sans votre clic.', 'The player is provided by Spotify, which may set cookies. Nothing plays until you click.')}</p>
</div>
<a class="link-arrow" href="${open(p.id)}" target="_blank" rel="noopener">${t('Ouvrir dans Spotify', 'Open in Spotify')} ${arrow}<span class="sr-only">${t('(nouvel onglet)', '(new tab)')}</span></a>
</div>`; };

const son = {
  slug: 'son',
  title: { fr: 'Le son · l’œil singulier', en: 'Sound · l’œil singulier' },
  desc: { fr: 'La bande-son fait partie de l’histoire : des playlists qui créent une atmosphère et donnent à chaque événement sa propre identité musicale.', en: 'Every occasion deserves its own soundtrack: playlists that create an atmosphere and give each event its own musical identity.' },
  body: `
<section class="pgh s-ink son-head" aria-labelledby="son-t"><div class="wrap pgh__grid pgh__grid--media">
<div class="pgh__txt">
${label('Le son', 'Sound')}
<h1 class="h1" id="son-t" data-press>${t('La bande-son fait partie <em>de l’histoire.</em>', 'Every occasion deserves <em>its own soundtrack.</em>')}</h1>
${paras(['Il suffit parfois de quelques notes pour installer une atmosphère, réveiller un souvenir ou donner envie de danser.', 'Passionnés de musique et toujours à l’affût de nouvelles découvertes, nous aimons composer des playlists qui créent une atmosphère, éveillent les émotions et donnent à chaque événement sa propre identité musicale.'], ['Sometimes a few notes are all it takes to bring back a memory or tempt everyone onto the dance floor.', 'Passionate about music and always on the lookout for new discoveries, we love curating playlists that create an atmosphere, stir emotions and give each event its own musical identity.'], 'prose')}
</div>
<div class="pgh__media">
<div class="vinyl" aria-hidden="true">${fig('platine-vinyle', { ratio: '3 / 4', sizes: '(min-width: 900px) 36vw, 100vw', eager: true, reveal: false })}</div>
</div>
</div></section>

<section class="sec s-cream" aria-labelledby="pl-t"><div class="wrap">
<div class="pl-head">${label('Playlists', 'Playlists')}<h2 class="h2" id="pl-t" data-press>${t('Découvrez <em>notre playlist</em>', 'Explore <em>our playlist</em>')}</h2></div>
<div class="pl-cards">
<a class="pl-card pl-card--paris" href="/playlistparis">
<span class="pl-card__k">${t('À écouter', 'For your ears')} · Paris</span>
<span class="pl-card__t">${t('Une sélection musicale inspirée par <em>la Ville Lumière.</em>', 'A musical selection inspired by <em>the City of Light.</em>')}</span>
<span class="pl-card__m">Spotify ${arrow}</span>
</a>
<a class="pl-card pl-card--festive" href="/playlist">
<span class="pl-card__img">${pic('carte-festive', { sizes: '(min-width: 900px) 18vw, 40vw', alt: false })}</span>
<span class="pl-card__k">Playlist · by l’oeil singulier</span>
<span class="pl-card__t">Velvet Hour</span>
<span class="pl-card__m">Spotify ${arrow}</span>
</a>
</div>
</div></section>

<section class="sec s-ink ambience" aria-labelledby="amb-t"><div class="wrap ambience__grid">
<div>
${label('Ambiance', 'Ambience')}
<h2 class="h3" id="amb-t">${t('Une ambiance composée en direct par votre navigateur', 'An ambience composed live by your browser')}</h2>
${tb('p', 'Piano feutré, accords et carillons de verre, générés à la volée : aucun enregistrement n’est diffusé. Rien ne démarre sans votre clic.', 'Soft keys, chords and glass chimes generated on the fly: no recording is played. Nothing starts until you click.', 'small')}
</div>
<button class="play-btn js-sound" type="button" aria-pressed="false"><span class="play-btn__disc" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path class="i-play" d="M8 5l11 7-11 7z" fill="currentColor"/><path class="i-pause" d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg></span><span class="play-btn__l"><span class="ps-off">${t('Lancer l’ambiance', 'Start the ambience')}</span><span class="ps-on">${t('Couper l’ambiance', 'Stop the ambience')}</span></span></button>
</div></section>
${rsvpBand()}
${nextPage('journal', 'Journal', 'Journal', 'statuette-livres')}`
};

const paris = {
  slug: 'playlistparis',
  title: { fr: 'Playlist Paris · l’œil singulier', en: 'Paris playlist · l’œil singulier' },
  desc: { fr: 'À écouter : une sélection musicale inspirée par la Ville Lumière, par l’œil singulier.', en: 'For your ears: a musical selection inspired by the City of Light, by l’œil singulier.' },
  body: `
<section class="pgh s-ink pl-page" aria-labelledby="pp-t"><div class="wrap pl-page__grid">
<div class="pl-page__txt">
<a class="link small" href="/son">← ${t('Le son', 'Sound')}</a>
<span class="label">${t('À écouter', 'For your ears')}</span>
<h1 class="h1" id="pp-t" data-press>Paris <em>– ${'l’œil singulier'}</em></h1>
${tb('p', 'Une sélection musicale inspirée par la Ville Lumière.', 'A musical selection inspired by the City of Light.', 'lead')}
${paras(['Entre héritage et modernité, chaque titre évoque un quartier, une humeur, une époque : la rive gauche et ses amours bohèmes, les néons du Marais, les nuits électro du canal, les voix éternelles de la chanson française. Des sons d’hier et d’aujourd’hui qui dessinent le portrait d’une capitale multiple, romantique, audacieuse, vibrante. Un Paris intime et universel, à écouter comme on tourne les pages d’un carnet de voyage.'], ['Between heritage and modernity, each track evokes a neighbourhood, a mood, an era: the Left Bank and its bohemian loves, the neon of the Marais, electro nights on the canal, the timeless voices of French chanson. Sounds of yesterday and today that paint a city of many faces: romantic, daring, vibrant. An intimate, universal Paris, to be listened to like the pages of a travel journal.'], 'prose small-prose')}
</div>
<div class="pl-page__list">
${player('paris', 'Playlist Paris, lecteur Spotify', 'Paris playlist, Spotify player')}
</div>
</div></section>
${nextPage('son', 'Le son', 'Sound', 'platine-vinyle')}`
};

const festive = {
  slug: 'playlist',
  title: { fr: 'Velvet Hour · Playlist · l’œil singulier', en: 'Velvet Hour · Playlist · l’œil singulier' },
  desc: { fr: 'Velvet Hour by l’oeil singulier : une sélection musicale faite avec amour. Illustration de Dean Dorat.', en: 'Velvet Hour by l’oeil singulier: a lovingly made selection. Artwork by Dean Dorat.' },
  body: `
<section class="pgh s-ink pl-page" aria-labelledby="pf-t"><div class="wrap pl-page__grid">
<div class="pl-page__txt">
<a class="link small" href="/son">← ${t('Le son', 'Sound')}</a>
<span class="label">Playlist · by l’oeil singulier</span>
<h1 class="h1" id="pf-t" data-press>Velvet Hour</h1>
<figure class="festive-art">${pic('carte-festive', { sizes: '(min-width: 900px) 34vw, 86vw', eager: true })}<figcaption>${t('Illustration : Dean Dorat', 'Artwork: Dean Dorat')} · <a href="https://deandorat.co.uk" target="_blank" rel="noopener">deandorat.co.uk</a></figcaption></figure>
${paras(['Une sélection musicale faite avec amour pour égayer vos moments festifs : une expérience sonore conçue spécialement pour enchanter vos soirées.'], ['A lovingly made selection to brighten your festive moments: a sound experience designed to enchant your evenings.'], 'prose small-prose')}
${tb('p', 'Merci à Patrick Clark pour son aide précieuse pour le mix des morceaux, et à Dean Dorat pour la réalisation du visuel.', 'Thanks to Patrick Clark for his invaluable help mixing the tracks, and to Dean Dorat for the artwork.', 'small credits')}
</div>
<div class="pl-page__list">
${player('velvet', 'Playlist Velvet Hour, lecteur Spotify', 'Velvet Hour playlist, Spotify player')}
</div>
</div></section>
${nextPage('son', 'Le son', 'Sound', 'platine-vinyle')}`
};

export default [son, paris, festive];
