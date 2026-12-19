/* Recursos UCI HUVM · Decoración estacional de Navidad (20 dic – 6 ene, Europe/Madrid) */
(function(){
  'use strict';

  // Every year: 20 December 00:00 through 6 January 23:59, Europe/Madrid.
  // Turns off automatically at 00:00 on 7 January.
  // Supports optional preview override: ?navidad=1 (show) or ?navidad=0 (hide).
  const seasonalClock=new Intl.DateTimeFormat('en-GB',{
    timeZone:'Europe/Madrid',month:'numeric',day:'numeric',hour:'numeric',hourCycle:'h23'
  });
  let seasonalTimer;

  function getPreviewOverride(){
    try{
      const val=new URLSearchParams(window.location.search).get('navidad');
      if(val==='1')return true;
      if(val==='0')return false;
    }catch(e){}
    return null;
  }

  function isChristmasSeason(){
    const override=getPreviewOverride();
    if(override!==null)return override;
    const parts=Object.fromEntries(
      seasonalClock.formatToParts(new Date())
        .filter(part=>part.type!=='literal')
        .map(part=>[part.type,Number(part.value)])
    );
    return (parts.month===12&&parts.day>=20)||(parts.month===1&&parts.day<=6);
  }

  function syncChristmasSeason(){
    clearTimeout(seasonalTimer);
    const root=document.documentElement;
    const halloweenActive=root.classList.contains('uci-halloween');
    const visible=!halloweenActive&&isChristmasSeason();
    root.classList.toggle('uci-christmas',visible);
    // Recheck at the next minute boundary so an open app hides at 00:00 on 7 Jan.
    seasonalTimer=setTimeout(syncChristmasSeason,60000-(Date.now()%60000));
  }

  const cornerBranchSvg=`<svg class="uci-christmas-corner" viewBox="0 0 180 200" fill="none" focusable="false">
    <path d="M0 6C42 18 96 42 146 82" stroke="#5b4331" stroke-width="5" stroke-linecap="round"/>
    <path d="M0 30C28 48 54 78 76 118" stroke="#5b4331" stroke-width="4" stroke-linecap="round"/>
    <g stroke-linecap="round">
      <path d="M18 10 38-2M26 14 48 6M38 18 62 12M52 24 76 18M68 32 94 28M84 41 112 38M102 52 130 50M118 63 145 64M132 73 156 76" stroke="#2d6a4f" stroke-width="5"/>
      <path d="M14 14 10 38M28 20 26 46M44 26 42 54M60 34 58 62M78 44 76 72M96 54 94 82M114 66 112 92M130 76 128 100" stroke="#1f533c" stroke-width="4.5"/>
      <path d="M22 44 4 64M32 56 12 78M44 70 22 92M56 84 36 108M66 98 48 124" stroke="#2d6a4f" stroke-width="4.5"/>
      <path d="M24 44 48 52M38 60 62 66M50 76 74 80M62 92 84 96" stroke="#3c8262" stroke-width="4"/>
      <path d="M40 16 64 8M62 28 88 22M88 42 114 38M112 58 136 58M30 52 50 40M48 76 68 64" stroke="#52a07a" stroke-width="2.2" opacity=".75"/>
    </g>
    <g>
      <ellipse cx="48" cy="24" rx="11" ry="6" transform="rotate(-24 48 24)" fill="#245c43"/>
      <ellipse cx="64" cy="34" rx="11" ry="6" transform="rotate(30 64 34)" fill="#2d6a4f"/>
      <circle cx="52" cy="30" r="4.5" fill="#c93b44"/><circle cx="59" cy="34" r="4.2" fill="#b32d37"/><circle cx="51" cy="38" r="4" fill="#d94e56"/>
      <circle cx="50.5" cy="28.5" r="1.2" fill="#ffd9dc" opacity=".85"/>
    </g>
    <g class="uci-christmas-ornament">
      <path d="M112 46v36" stroke="#b9964a" stroke-width="1.5"/>
      <rect x="107" y="81" width="10" height="6" rx="1.5" fill="#c9a24c"/>
      <circle cx="112" cy="99" r="13.5" fill="#c83e47" stroke="#9e2a33" stroke-width="1.2"/>
      <path d="M104 95c2-4 5-6 9-6" stroke="#ffccd0" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
      <path d="M99 101c4 3 9 4 13 4s9-1 13-4" stroke="#e9c878" stroke-width="1.8" fill="none" opacity=".9"/>
    </g>
    <g class="uci-christmas-ornament-alt">
      <path d="M66 76v28" stroke="#b9964a" stroke-width="1.4"/>
      <rect x="62" y="103" width="8" height="5" rx="1.2" fill="#b9964a"/>
      <circle cx="66" cy="118" r="10.5" fill="#e0b557" stroke="#b58932" stroke-width="1.1"/>
      <path d="M60 115c1.5-3 4-4.5 7-4.5" stroke="#fff7df" stroke-width="2" stroke-linecap="round" opacity=".85"/>
    </g>
  </svg>`;

  const cornerBranchRightSvg=cornerBranchSvg.replace('class="uci-christmas-corner"','class="uci-christmas-corner uci-christmas-corner-right"');

  /* Estrella de Oriente con estela dorada */
  const starSvg=`<svg class="uci-christmas-star" viewBox="0 0 110 74" fill="none" focusable="false">
    <defs>
      <linearGradient id="uci-star-tail" x1="12" y1="62" x2="78" y2="26" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#f3d27a" stop-opacity="0"/>
        <stop offset="55%" stop-color="#f0c862" stop-opacity=".42"/>
        <stop offset="100%" stop-color="#e2ad42" stop-opacity=".86"/>
      </linearGradient>
    </defs>
    <path d="M6 62C28 50 50 38 78 24c-20 18-42 30-66 42l-6-4Z" fill="url(#uci-star-tail)"/>
    <path d="M18 54C36 45 55 36 76 26" stroke="#f6dfa0" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
    <path d="M27 59C44 50 61 40 78 30" stroke="#e2ad42" stroke-width="1" stroke-linecap="round" opacity=".5"/>
    <path d="m22 44 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="#e6bc5c" opacity=".8"/>
    <path d="m42 56 .9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9Z" fill="#f3d27a" opacity=".9"/>
    <path d="m52 24 1 2.8 2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1Z" fill="#e2ad42" opacity=".72"/>
    <path d="m34 33 .7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7Z" fill="#f6dfa0" opacity=".85"/>
    <g transform="translate(80 26)">
      <path d="M0-22 4.6-6.4 21-2 6.8 5.8 10 21 0 11.4-10 21-6.8 5.8-21-2-4.6-6.4 0-22Z" fill="#f2c95c" stroke="#c2902b" stroke-width="1.3" stroke-linejoin="round"/>
      <path d="M0-14 3.2-4.5 14-1.3 4.6 3.9 6.8 14 0 7.8-6.8 14-4.6 3.9-14-1.3-3.2-4.5 0-14Z" fill="#fae6a8" opacity=".78"/>
      <circle cx="0" cy="-1" r="3" fill="#fffaf0"/>
    </g>
  </svg>`;

  const flakeSvg=`<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" focusable="false">
    <path d="M18 3v30M5 10.5l26 15M31 10.5l-26 15"/>
    <path d="m14 7 4 4 4-4M14 29l4-4 4 4M8.5 16l3.5-2.5L10.5 9M25.5 27l-1.5-4.5 3.5-2.5M27.5 16 24 13.5 25.5 9M10.5 27 12 22.5 8.5 20"/>
    <circle cx="18" cy="18" r="2.2" fill="#fff" stroke="currentColor" stroke-width="1.2"/>
  </svg>`;

  const lightsSvg=`<svg class="uci-christmas-lights" viewBox="0 0 1100 32" preserveAspectRatio="xMidYMin slice" fill="none" focusable="false">
    <path d="M0 4Q110 24 220 5T440 5T660 5T880 5T1100 4" stroke="#2c5f4b" stroke-width="1.8" opacity=".82"/>
    <g>
      <circle class="uci-christmas-bulb" cx="55" cy="11" r="4" fill="#ffe18d"/>
      <circle class="uci-christmas-bulb b2" cx="110" cy="14" r="4.2" fill="#e86a6a"/>
      <circle class="uci-christmas-bulb b3" cx="165" cy="11" r="4" fill="#fff2c2"/>
      <circle class="uci-christmas-bulb b4" cx="275" cy="11" r="4" fill="#8fd0ba"/>
      <circle class="uci-christmas-bulb" cx="330" cy="14" r="4.2" fill="#ffe18d"/>
      <circle class="uci-christmas-bulb b2" cx="385" cy="11" r="4" fill="#e86a6a"/>
      <circle class="uci-christmas-bulb b3" cx="495" cy="11" r="4" fill="#fff2c2"/>
      <circle class="uci-christmas-bulb b4" cx="550" cy="14" r="4.2" fill="#ffe18d"/>
      <circle class="uci-christmas-bulb" cx="605" cy="11" r="4" fill="#8fd0ba"/>
      <circle class="uci-christmas-bulb b2" cx="715" cy="11" r="4" fill="#e86a6a"/>
      <circle class="uci-christmas-bulb b3" cx="770" cy="14" r="4.2" fill="#ffe18d"/>
      <circle class="uci-christmas-bulb b4" cx="825" cy="11" r="4" fill="#fff2c2"/>
      <circle class="uci-christmas-bulb" cx="935" cy="11" r="4" fill="#8fd0ba"/>
      <circle class="uci-christmas-bulb b2" cx="990" cy="14" r="4.2" fill="#e86a6a"/>
      <circle class="uci-christmas-bulb b3" cx="1045" cy="11" r="4" fill="#ffe18d"/>
    </g>
  </svg>`;

  const lightsLeftSvg=`<svg class="uci-christmas-lights-side uci-christmas-lights-left" viewBox="0 0 28 200" preserveAspectRatio="xMinYMid slice" fill="none" focusable="false">
    <path d="M4 0Q20 50 5 100T4 200" stroke="#2c5f4b" stroke-width="1.8" opacity=".82"/>
    <g>
      <circle class="uci-christmas-bulb b2" cx="10" cy="24" r="3.9" fill="#e86a6a"/>
      <circle class="uci-christmas-bulb" cx="12" cy="54" r="4.1" fill="#ffe18d"/>
      <circle class="uci-christmas-bulb b4" cx="8" cy="86" r="3.9" fill="#8fd0ba"/>
      <circle class="uci-christmas-bulb b3" cx="11" cy="126" r="4.1" fill="#fff2c2"/>
      <circle class="uci-christmas-bulb" cx="12" cy="164" r="4" fill="#ffe18d"/>
    </g>
  </svg>`;
  const lightsRightSvg=lightsLeftSvg.replace('uci-christmas-lights-left','uci-christmas-lights-right');

  /* Portal de Belén ilustrado para la cabecera */
  const belenSvg=`<svg class="uci-christmas-belen" viewBox="0 0 130 96" fill="none" focusable="false">
    <defs>
      <radialGradient id="uci-belen-halo" cx="50%" cy="58%" r="48%">
        <stop offset="0%" stop-color="#ffe79e" stop-opacity=".68"/>
        <stop offset="60%" stop-color="#f2cf78" stop-opacity=".22"/>
        <stop offset="100%" stop-color="#f2cf78" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <!-- Soft golden glow behind the portal -->
    <ellipse cx="65" cy="56" rx="58" ry="40" fill="url(#uci-belen-halo)"/>
    <!-- Ground shadow -->
    <ellipse cx="65" cy="87" rx="50" ry="6" fill="#163a4a" opacity=".2"/>
    <!-- Night sky interior arch for high figure contrast -->
    <path d="M22 86V46L65 24l43 22v40H22Z" fill="#193b4f"/>
    <circle cx="38" cy="48" r="1.1" fill="#fff5cc" opacity=".8"/>
    <circle cx="92" cy="45" r="1.2" fill="#fff5cc" opacity=".75"/>
    <circle cx="65" cy="36" r="1.3" fill="#ffe79e" opacity=".9"/>
    <path d="M65 38 48 80h34L65 38Z" fill="#f5d98a" opacity=".12"/>
    <!-- Timber side posts & base -->
    <rect x="20" y="45" width="6" height="41" rx="1.5" fill="#5c3b24"/>
    <rect x="104" y="45" width="6" height="41" rx="1.5" fill="#5c3b24"/>
    <rect x="16" y="83" width="98" height="5" rx="2.5" fill="#6b442a"/>
    <!-- Straw along the floor -->
    <path d="M24 83c14-4 28-2 41-3 14-1 28-2 41 3H24Z" fill="#ddb56c"/>
    <!-- Pitched stable roof with straw eaves -->
    <path d="M10 50 65 18l55 32-5 7L65 27 15 57l-5-7Z" fill="#7a5134" stroke="#4f321e" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M13 50 65 20l52 30" stroke="#ddb56c" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="6 4"/>
    <!-- Bright Star of Bethlehem over the gable -->
    <g transform="translate(65 13)">
      <path d="M0-11 2.4-3.3 10.5-1 3.3 2.5 5 10.5 0 5.5-5 10.5-3.3 2.5-10.5-1-2.4-3.3 0-11Z" fill="#f4cd63" stroke="#c2902b" stroke-width="1.1" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="2.2" fill="#fffaf0"/>
    </g>
    <!-- San José (left) -->
    <g>
      <path d="M35 83c0-17 3-27 10-27s10 10 10 27H35Z" fill="#8c6244"/>
      <path d="M39 59c3 2 9 2 12 0" stroke="#6a462e" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="45" cy="50" r="5.5" fill="#e8c3a3"/>
      <path d="M39.5 49c0-4 2.5-6 5.5-6s5.5 2 5.5 6c-2-1.5-9-1.5-11 0Z" fill="#5c3b24"/>
      <path d="M40.5 51.5c1 3.5 8 3.5 9 0-.8 3.8-2.5 5.3-4.5 5.3s-3.7-1.5-4.5-5.3Z" fill="#5c3b24"/>
      <!-- Wooden staff -->
      <path d="M33 44v39" stroke="#a67a53" stroke-width="2" stroke-linecap="round"/>
    </g>
    <!-- La Virgen María (right) -->
    <g>
      <path d="M75 83c0-16 3-26 10-26s10 10 10 26H75Z" fill="#2b6787"/>
      <path d="M77 62c2-7 5-10 8-10s6 3 8 10c-2-2-14-2-16 0Z" fill="#f7efe2"/>
      <circle cx="85" cy="51.5" r="5" fill="#f0cfb3"/>
      <path d="M80 51c0-5 2.5-8 5-8s5 3 5 8c0 2-1.5-3-5-3s-5 5-5 3Z" fill="#f7efe2"/>
      <path d="M80 63l-5 6" stroke="#f0cfb3" stroke-width="2.1" stroke-linecap="round"/>
    </g>
    <!-- El Niño Jesús en el pesebre (center front) -->
    <g>
      <!-- Delicate golden halo arc -->
      <circle cx="65" cy="70" r="6.8" stroke="#f6d57a" stroke-width="1.3" opacity=".85"/>
      <!-- Wooden manger (crossed legs + crib) -->
      <path d="M56 75l18 9M74 75l-18 9" stroke="#6b442a" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M53 73h24l-3 8H56l-3-8Z" fill="#855838" stroke="#5c3b24" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M54 73c4-3 18-3 22 0H54Z" fill="#e9c675"/>
      <!-- Swaddled infant -->
      <ellipse cx="66.5" cy="72.5" rx="6.5" ry="3.2" fill="#fffaf0"/>
      <circle cx="61" cy="70.5" r="3.4" fill="#f2d2b6"/>
    </g>
  </svg>`;

  /* Caravana de los Tres Reyes Magos en camello avanzando hacia la Estrella */
  const magiSvg=`<svg viewBox="0 0 760 108" fill="none" focusable="false">
    <defs>
      <radialGradient id="uci-magi-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#f7da84" stop-opacity=".75"/>
        <stop offset="100%" stop-color="#f7da84" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="uci-magi-trail" x1="560" y1="54" x2="664" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#e9c46a" stop-opacity="0"/>
        <stop offset="100%" stop-color="#e9c46a" stop-opacity=".6"/>
      </linearGradient>
    </defs>
    <!-- Soft desert horizon dunes -->
    <path d="M0 98Q130 74 285 90T595 85T760 95v13H0V98Z" fill="#e5eef3"/>
    <path d="M0 102Q190 88 380 99T760 96v12H0v-6Z" fill="#d8e6ee"/>

    <!-- Trail & Radiant Estrella de Oriente on the right -->
    <path d="M560 54Q612 42 664 28" stroke="url(#uci-magi-trail)" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="2 7"/>
    <g transform="translate(668 28)"><g class="uci-magi-star">
      <circle r="24" fill="url(#uci-magi-glow)"/>
      <path d="M0-20 3.6-5.2 19-1.4 5.4 4.4 8 19 0 9.6-8 19-5.4 4.4-19-1.4-3.6-5.2 0-20Z" fill="#e9bc4e" stroke="#b98924" stroke-width="1" stroke-linejoin="round"/>
      <path d="M0-12 2.4-3.5 11.5-1 3.6 3 5.2 12 0 6.2-5.2 12-3.6 3-11.5-1-2.4-3.5 0-12Z" fill="#fff0b8" opacity=".82"/>
      <circle r="2.2" fill="#fffcf2"/>
    </g></g>
    <!-- Tiny guiding stars -->
    <path d="m616 18 .9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9Z" fill="#e2b44b" opacity=".75"/>
    <path d="m718 46 .8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z" fill="#e2b44b" opacity=".68"/>
    <path d="m590 38 .7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7Z" fill="#d9a83c" opacity=".6"/>
    <path d="m158 26 .8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z" fill="#9fc2d6" opacity=".65"/>
    <path d="m366 19 .7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7Z" fill="#9fc2d6" opacity=".55"/>

    <!-- Rey Baltasar (left / rear) -->
    <g transform="translate(115 24)">
      <!-- Camel legs -->
      <path d="M22 46l-4 27M31 48l2 25M57 48l3 25M66 46l4 27" stroke="#2b4d60" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M18 73h-3M33 73h3M60 73h3M70 73h3" stroke="#234152" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Tail -->
      <path d="M17 40q-6 8-5 15" stroke="#2b4d60" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Camel body & hump -->
      <path d="M16 42c2-9 10-12 18-11 6-8 14-8 19 0 7 1 13 2 18-2 4-4 7-11 11-12 4-1 7 1 8 3 1 2-1 4-4 4-3 0-4 2-6 7-3 8-8 17-16 19-10 3-34 3-44-1-3-1-5-4-4-7Z" fill="#2b4d60"/>
      <!-- Saddlecloth -->
      <path d="M31 32c5-6 13-6 18 0l4 13H27l4-13Z" fill="#d9b45b" opacity=".9"/>
      <!-- Rider: Baltasar (petrol-teal cape + golden turban) -->
      <path d="M36 22c-3 5-5 12-5 18h14c0-6-2-13-4-18h-5Z" fill="#1f687d"/>
      <path d="M33 24c-6 5-10 12-10 18l9-3 4-15h-3Z" fill="#185163"/>
      <circle cx="40.5" cy="17.5" r="4.3" fill="#6f4a34"/>
      <path d="M36 16.5c1.5-4.5 7.5-4.5 9 0-2.5-.8-6.5-.8-9 0Z" fill="#f1d38a" stroke="#c5942e" stroke-width=".9"/>
      <circle cx="41" cy="13.5" r="1.4" fill="#c83e47"/>
      <path d="M44 25l8 2" stroke="#1f687d" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M52 27l18-5" stroke="#b9934f" stroke-width=".9" opacity=".6"/>
    </g>

    <!-- Rey Gaspar (middle) -->
    <g transform="translate(270 19)">
      <!-- Camel legs -->
      <path d="M23 48l-3 29M33 50l3 27M60 50l2 27M70 48l5 29" stroke="#385f75" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M20 77h-3M36 77h3M62 77h3M75 77h3" stroke="#244252" stroke-width="3.3" stroke-linecap="round"/>
      <!-- Tail -->
      <path d="M18 41q-6 8-5 16" stroke="#385f75" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Camel body & hump -->
      <path d="M17 44c2-10 11-13 19-12 6-8 15-8 20 0 8 1 14 2 19-2 5-4 8-12 12-13 4-1 8 1 9 3 1 2-1 4-5 4-3 0-4 2-6 8-3 8-8 17-17 19-11 3-36 3-46-1-4-1-6-4-5-6Z" fill="#385f75"/>
      <!-- Saddlecloth -->
      <path d="M32 33c6-6 14-6 20 0l4 14H28l4-14Z" fill="#b8424a" opacity=".88"/>
      <!-- Rider: Gaspar (warm ochre-gold cape + crown) -->
      <path d="M38 22c-3 5-5 13-5 19h15c0-6-2-14-4-19h-6Z" fill="#c99238"/>
      <path d="M35 24c-6 5-10 13-11 19l10-3 4-16h-3Z" fill="#ad7a28"/>
      <circle cx="42.5" cy="17.5" r="4.5" fill="#e8c3a3"/>
      <path d="M38.5 19.5c1 2.2 6.8 2.2 8 0-.8 2.6-2.4 3.5-4 3.5s-3.2-.9-4-3.5Z" fill="#6b442a"/>
      <path d="M38 14.5l1.4-4 3.1 2.3 3.1-2.3 1.4 4h-9Z" fill="#f2c95c" stroke="#b98924" stroke-width=".9" stroke-linejoin="round"/>
      <path d="M46 26l9 1.5" stroke="#c99238" stroke-width="2.7" stroke-linecap="round"/>
      <path d="M55 27.5l19-6" stroke="#b9934f" stroke-width=".9" opacity=".6"/>
    </g>

    <!-- Rey Melchor (front / right, leading) -->
    <g transform="translate(432 22)">
      <!-- Camel legs -->
      <path d="M23 47l-4 28M33 49l2 26M59 49l4 26M69 47l5 28" stroke="#234152" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M19 75h-3M35 75h3M63 75h3M74 75h3" stroke="#18303e" stroke-width="3.3" stroke-linecap="round"/>
      <!-- Tail -->
      <path d="M18 40q-6 8-5 15" stroke="#234152" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Camel body & hump -->
      <path d="M17 43c2-9 10-12 19-11 6-8 14-8 19 0 8 1 14 2 19-2 4-4 7-11 11-12 4-1 8 1 9 3 1 2-1 4-5 4-3 0-4 2-6 7-3 8-8 17-16 19-11 3-36 3-45-1-4-1-6-4-5-7Z" fill="#234152"/>
      <!-- Saddlecloth -->
      <path d="M32 32c5-6 13-6 19 0l4 13H28l4-13Z" fill="#e6bc5c" opacity=".92"/>
      <!-- Rider: Melchor (cranberry-red cape + white beard + pointing toward the star) -->
      <path d="M38 22c-3 5-5 12-5 18h15c0-6-2-13-4-18h-6Z" fill="#b8424a"/>
      <path d="M35 24c-6 5-10 12-11 18l10-3 4-15h-3Z" fill="#952e36"/>
      <circle cx="42.5" cy="17.2" r="4.4" fill="#efd0b4"/>
      <path d="M38.5 19c1 2.8 7 2.8 8 0-.8 3.2-2.4 4.3-4 4.3s-3.2-1.1-4-4.3Z" fill="#f2f4f7"/>
      <path d="M38 14.3l1.4-4 3.1 2.3 3.1-2.3 1.4 4h-9Z" fill="#f4cd63" stroke="#b98924" stroke-width=".9" stroke-linejoin="round"/>
      <!-- Arm raised gently toward the Estrella de Oriente -->
      <path d="M46 25l12-6" stroke="#b8424a" stroke-width="2.7" stroke-linecap="round"/>
      <circle cx="58.5" cy="18.6" r="1.8" fill="#efd0b4"/>
    </g>
  </svg>`;

  function mountDecoration(){
    const landing=document.getElementById('landing');
    if(!landing)return;

    if(!document.getElementById('uci-christmas-scene')){
      const flakes=Array.from({length:10},(_,i)=>{
        const alt=i%2===1?' alt':'';
        return `<div class="uci-christmas-flake uci-christmas-flake-${i+1}${alt}">${flakeSvg}</div>`;
      }).join('');
      const scene=document.createElement('div');
      scene.id='uci-christmas-scene';
      scene.className='uci-christmas-scene';
      scene.setAttribute('aria-hidden','true');
      scene.innerHTML=cornerBranchSvg+cornerBranchRightSvg+starSvg+flakes;
      landing.insertBefore(scene,landing.firstChild);
    }

    const hero=landing.querySelector('.v35-hero');
    if(hero&&!hero.querySelector('.uci-christmas-decoration')){
      const deco=document.createElement('div');
      deco.className='uci-christmas-decoration';
      deco.setAttribute('aria-hidden','true');
      deco.innerHTML=lightsSvg+lightsLeftSvg+lightsRightSvg+belenSvg;
      hero.insertBefore(deco,hero.firstChild);
    }

    if(!document.getElementById('uci-christmas-magi')){
      const magi=document.createElement('div');
      magi.id='uci-christmas-magi';
      magi.className='uci-christmas-magi';
      magi.setAttribute('aria-hidden','true');
      magi.innerHTML=magiSvg;
      landing.appendChild(magi);
    }

    const search=document.getElementById('uci-search-input');
    const clearBtn=document.getElementById('uci-search-clear');
    if(search){
      const syncSearch=()=>document.documentElement.classList.toggle(
        'uci-christmas-searching',
        document.activeElement===search||!!search.value.trim()
      );
      ['focus','blur','input'].forEach(ev=>search.addEventListener(ev,syncSearch));
      if(clearBtn)clearBtn.addEventListener('click',()=>requestAnimationFrame(syncSearch));
      syncSearch();
    }
  }

  syncChristmasSeason();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncChristmasSeason();});
  window.addEventListener('pageshow',syncChristmasSeason);
  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',mountDecoration,{once:true});
  }else{
    mountDecoration();
  }
})();
