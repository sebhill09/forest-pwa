/* Original 2.5D scenery for Forest PWA — grass plot, meadow field, base tuft.
   Original artwork, CC0. No external assets. */
window.SCENERY = (() => {
  const tuft = `<svg viewBox="0 0 100 40" aria-hidden="true" focusable="false">
    <g fill="none" stroke-linecap="round">
      <path d="M50 40C51 28 55 18 63 9" stroke="#4F8B4B" stroke-width="3.2"/>
      <path d="M50 40C46 28 39 19 31 11" stroke="#5E9B55" stroke-width="3.2"/>
      <path d="M52 40C56 30 64 23 74 19" stroke="#6BA860" stroke-width="2.8"/>
      <path d="M48 40C43 32 34 27 23 25" stroke="#4A8447" stroke-width="2.6"/>
      <path d="M51 40C49 32 48 25 44 17" stroke="#79B56B" stroke-width="2.2"/>
      <path d="M55 40C61 34 69 31 79 31" stroke="#3F7A42" stroke-width="2"/>
    </g>
  </svg>`;

  const plot = `<svg class="plot-svg" viewBox="0 0 400 260" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="plotGrass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#AFD686"/>
        <stop offset=".45" stop-color="#84BA6B"/>
        <stop offset="1" stop-color="#619F58"/>
      </linearGradient>
      <linearGradient id="plotRim" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#CDE9A4"/>
        <stop offset="1" stop-color="#9DCE7C"/>
      </linearGradient>
      <linearGradient id="plotEarth" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8C6847"/>
        <stop offset=".45" stop-color="#65472E"/>
        <stop offset="1" stop-color="#402A1B"/>
      </linearGradient>
      <clipPath id="plotTopClip">
        <path d="M18 116C108 94 292 94 382 116L393 188C293 216 107 216 7 188Z"/>
      </clipPath>
      <filter id="plotBlur" x="-20%" y="-60%" width="140%" height="220%">
        <feGaussianBlur stdDeviation="6"/>
      </filter>
    </defs>

    <!-- grounded shadow under the island -->
    <ellipse cx="200" cy="232" rx="178" ry="16" fill="#1F3D2B" opacity=".30" filter="url(#plotBlur)"/>

    <!-- earth bank -->
    <path d="M18 116C108 94 292 94 382 116L400 212C300 244 100 244 0 212Z" fill="url(#plotEarth)"/>
    <g fill="none" stroke="#3B281A" stroke-width="2" opacity=".34">
      <path d="M6 188C110 214 290 214 396 188"/>
      <path d="M2 202C104 228 296 228 400 202"/>
      <path d="M16 168C116 190 286 190 386 168" opacity=".55"/>
    </g>
    <g fill="#C09A70" opacity=".28">
      <ellipse cx="58" cy="204" rx="7" ry="3"/>
      <ellipse cx="334" cy="211" rx="8" ry="3.4"/>
      <ellipse cx="284" cy="228" rx="5" ry="2.4"/>
      <ellipse cx="120" cy="232" rx="4" ry="2"/>
    </g>
    <g fill="none" stroke="#3A2719" stroke-width="2" stroke-linecap="round" opacity=".36">
      <path d="M108 194c-9 9-19 13-30 15"/>
      <path d="M284 197c9 9 19 12 29 14"/>
    </g>

    <!-- grass top -->
    <path d="M18 116C108 94 292 94 382 116L393 188C293 216 107 216 7 188Z" fill="url(#plotGrass)"/>
    <path d="M18 116C108 94 292 94 382 116C292 107 108 107 18 116Z" fill="url(#plotRim)"/>

    <!-- mown bands -->
    <g clip-path="url(#plotTopClip)" opacity=".12">
      <path d="M42 124C102 112 138 110 170 110L140 210C106 214 76 209 45 198Z" fill="#F7F4E9"/>
      <path d="M214 108C260 108 308 113 352 123L380 191C348 205 312 211 280 211Z" fill="#F7F4E9"/>
      <path d="M120 108C151 104 187 104 216 106L204 213C172 215 143 211 116 205Z" fill="#3C7A45" opacity=".28"/>
    </g>

    <!-- grass blades and clover -->
    <g clip-path="url(#plotTopClip)" stroke="#4D8A49" stroke-width="1.7" stroke-linecap="round" opacity=".36" fill="none">
      <path d="M46 152l-3-7m3 7l4-8"/>
      <path d="M72 142l-2-6m2 6l4-7"/>
      <path d="M104 132l-3-6m3 6l3-7"/>
      <path d="M138 124l-2-6m2 6l4-6"/>
      <path d="M176 120l-2-6m2 6l3-6"/>
      <path d="M226 119l-2-6m2 6l4-6"/>
      <path d="M266 122l-2-6m2 6l3-6"/>
      <path d="M310 130l-2-6m2 6l4-7"/>
      <path d="M348 142l-2-6m2 6l4-7"/>
      <path d="M72 184l-2-7m2 7l4-7"/>
      <path d="M122 194l-3-7m3 7l4-7"/>
      <path d="M188 198l-2-7m2 7l4-7"/>
      <path d="M252 196l-3-7m3 7l4-7"/>
      <path d="M316 186l-2-7m2 7l4-7"/>
      <path d="M360 168l-2-7m2 7l4-7"/>
    </g>
    <g clip-path="url(#plotTopClip)" fill="#5B9A50" opacity=".65">
      <g transform="translate(58 164)"><circle cx="-4" cy="0" r="3"/><circle cx="3" cy="-2" r="3"/><circle cx="1" cy="4" r="3"/></g>
      <g transform="translate(336 158)"><circle cx="-4" cy="0" r="3"/><circle cx="3" cy="-2" r="3"/><circle cx="1" cy="4" r="3"/></g>
      <g transform="translate(284 190)"><circle cx="-3" cy="0" r="2.4"/><circle cx="2" cy="-2" r="2.4"/><circle cx="1" cy="3" r="2.4"/></g>
    </g>

    <!-- daisies -->
    <g clip-path="url(#plotTopClip)">
      <g transform="translate(94 174)">
        <g fill="#FFFDF2"><circle cx="0" cy="-4.5" r="2.6"/><circle cx="4.2" cy="-1.4" r="2.6"/><circle cx="2.6" cy="3.7" r="2.6"/><circle cx="-2.6" cy="3.7" r="2.6"/><circle cx="-4.2" cy="-1.4" r="2.6"/></g>
        <circle r="2.4" fill="#F2C75C"/>
      </g>
      <g transform="translate(306 176) scale(.9)">
        <g fill="#FFFDF2"><circle cx="0" cy="-4.5" r="2.4"/><circle cx="4.2" cy="-1.4" r="2.4"/><circle cx="2.6" cy="3.7" r="2.4"/><circle cx="-2.6" cy="3.7" r="2.4"/><circle cx="-4.2" cy="-1.4" r="2.4"/></g>
        <circle r="2.2" fill="#F2C75C"/>
      </g>
      <g transform="translate(196 158) scale(.75)">
        <g fill="#FFF9E8"><circle cx="0" cy="-4.5" r="2.2"/><circle cx="4.2" cy="-1.4" r="2.2"/><circle cx="2.6" cy="3.7" r="2.2"/><circle cx="-2.6" cy="3.7" r="2.2"/><circle cx="-4.2" cy="-1.4" r="2.2"/></g>
        <circle r="2" fill="#F2C75C"/>
      </g>
    </g>

    <!-- pebbles -->
    <g clip-path="url(#plotTopClip)">
      <ellipse cx="238" cy="178" rx="6" ry="3" fill="#B7B29A" opacity=".7"/>
      <ellipse cx="244" cy="180" rx="3" ry="1.6" fill="#948F7A" opacity=".5"/>
      <ellipse cx="146" cy="188" rx="4.5" ry="2.2" fill="#B7B29A" opacity=".55"/>
    </g>

    <!-- front fringe hanging over the bank -->
    <path d="M7 188C107 216 293 216 393 188L393 197C293 226 107 226 7 197Z" fill="#5A9652"/>
    <g stroke="#4B8748" stroke-width="2" stroke-linecap="round" fill="none" opacity=".66">
      <path d="M40 195l-2 7m8-6l-1 8m8-7l-2 7m9-8l-1 8m9-8l-2 8m9-8l-1 8m10-9l-2 8m10-8l-1 8m10-9l-2 8m11-8l-1 8m11-9l-2 8m11-8l-1 8m12-9l-2 8m12-8l-1 8m12-9l-2 8m13-8l-1 8"/>
    </g>

    <!-- tiny mushrooms at the edge -->
    <g transform="translate(334 198)">
      <path d="M0 0v-7" stroke="#E9DFC9" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M-6 -6C-6 -11 6 -11 6 -6Z" fill="#C96F51"/>
      <circle cx="-2" cy="-8" r="1" fill="#F5E7D4" opacity=".8"/>
      <path d="M10 2v-5" stroke="#E9DFC9" stroke-width="2" stroke-linecap="round"/>
      <path d="M6 -3C6 -7 14 -7 14 -3Z" fill="#D88263"/>
    </g>
  </svg>`;

  const meadow = `<svg class="meadow-field" viewBox="0 0 400 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="meadowSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#CFE9E0"/>
        <stop offset="1" stop-color="#EFF2DF"/>
      </linearGradient>
      <linearGradient id="meadowGrass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#BCDCA4"/>
        <stop offset=".45" stop-color="#94C47C"/>
        <stop offset="1" stop-color="#6BA65E"/>
      </linearGradient>
      <linearGradient id="meadowHaze" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#F8F5E4" stop-opacity=".7"/>
        <stop offset="1" stop-color="#F8F5E4" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="meadowSun" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#FBE9B8" stop-opacity=".95"/>
        <stop offset="1" stop-color="#FBE9B8" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="meadowLight" cx=".72" cy=".06" r=".85">
        <stop offset="0" stop-color="#FFF8DC" stop-opacity=".34"/>
        <stop offset=".5" stop-color="#FFF8DC" stop-opacity=".08"/>
        <stop offset="1" stop-color="#FFF8DC" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <rect width="400" height="600" fill="url(#meadowSky)"/>
    <circle cx="318" cy="78" r="88" fill="url(#meadowSun)"/>
    <circle cx="318" cy="78" r="26" fill="#F8E6B5" opacity=".8"/>

    <!-- distant hills -->
    <path d="M0 160C64 132 118 148 178 138C246 126 304 142 400 122L400 236L0 236Z" fill="#C6DFAC" opacity=".9"/>
    <path d="M0 184C76 162 140 176 208 168C280 160 336 174 400 160L400 252L0 252Z" fill="#AFD094" opacity=".9"/>
    <path d="M0 170C90 150 170 166 250 158C318 151 362 158 400 150" stroke="#F7F3DE" stroke-width="10" opacity=".22" fill="none"/>

    <!-- distant tree line -->
    <g fill="#7FAE72" opacity=".38">
      <path d="M18 174l7-16 7 16Z"/><path d="M48 178l6-13 6 13Z"/><path d="M84 170l8-18 8 18Z"/>
      <path d="M122 180l6-13 6 13Z"/><path d="M158 172l7-16 7 16Z"/><path d="M206 178l6-12 6 12Z"/>
      <path d="M246 172l8-17 8 17Z"/><path d="M292 180l6-13 6 13Z"/><path d="M340 174l7-15 7 15Z"/>
      <path d="M372 181l6-12 6 12Z"/>
    </g>

    <!-- grass field -->
    <path d="M0 190C120 170 280 170 400 190L400 600L0 600Z" fill="url(#meadowGrass)"/>
    <path d="M0 190C120 170 280 170 400 190L400 222C280 200 120 200 0 222Z" fill="url(#meadowHaze)"/>
    <path d="M0 190C120 170 280 170 400 190L400 600L0 600Z" fill="url(#meadowLight)"/>

    <!-- mown perspective bands, curving with the ground -->
    <g fill="#FFFDF0" opacity=".13">
      <path d="M0 238Q200 212 400 238L400 296Q200 268 0 296Z"/>
      <path d="M0 366Q200 326 400 366L400 446Q200 406 0 446Z"/>
      <path d="M0 520Q200 470 400 520L400 600L0 600Z"/>
    </g>
    <g fill="#3D7D48" opacity=".08">
      <path d="M0 296Q200 268 400 296L400 366Q200 326 0 366Z"/>
      <path d="M0 446Q200 406 400 446L400 520Q200 470 0 520Z"/>
    </g>

    <!-- converging rays from the horizon -->
    <g stroke="#4C884C" stroke-width="1.6" opacity=".11" fill="none">
      <path d="M200 178L-90 600"/>
      <path d="M200 178L10 600"/>
      <path d="M200 178L92 600"/>
      <path d="M200 178L160 600"/>
      <path d="M200 178L242 600"/>
      <path d="M200 178L310 600"/>
      <path d="M200 178L392 600"/>
      <path d="M200 178L492 600"/>
    </g>

    <!-- converging texture lines -->
    <g stroke="#5E9A55" stroke-width="2" opacity=".14" fill="none">
      <path d="M38 600C58 470 78 330 116 196"/>
      <path d="M118 600C130 470 142 330 158 196"/>
      <path d="M222 600C218 470 210 330 202 196"/>
      <path d="M306 600C294 470 278 330 252 196"/>
      <path d="M382 600C360 470 336 330 300 196"/>
    </g>

    <!-- scattered tufts and flowers -->
    <g fill="none" stroke="#4E8C4C" stroke-width="2" stroke-linecap="round" opacity=".4">
      <path d="M44 300l-3-8m3 8l4-9"/>
      <path d="M126 258l-2-7m2 7l4-8"/>
      <path d="M282 244l-2-7m2 7l4-8"/>
      <path d="M352 336l-3-8m3 8l4-9"/>
      <path d="M72 458l-3-9m3 9l5-10"/>
      <path d="M208 420l-2-8m2 8l4-9"/>
      <path d="M330 512l-3-9m3 9l5-10"/>
      <path d="M162 552l-2-8m2 8l4-9"/>
    </g>
    <g fill="#FFF9E8" opacity=".7">
      <circle cx="68" cy="326" r="2.4"/><circle cx="148" cy="290" r="2"/>
      <circle cx="262" cy="272" r="2.2"/><circle cx="318" cy="392" r="2.4"/>
      <circle cx="96" cy="500" r="2.2"/><circle cx="238" cy="466" r="2"/>
      <circle cx="286" cy="548" r="2.4"/>
    </g>

    <!-- foreground grass fringe -->
    <path d="M0 584C96 570 180 590 268 580C330 573 368 578 400 570L400 600L0 600Z" fill="#4F8B4B" opacity=".65"/>
    <g stroke="#3F7A42" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".55">
      <path d="M18 600l-3-18m10 18l-1-22m9 22l-3-17m11 17l-1-21m11 21l-3-18m11 18l-2-22m12 22l-3-18m12 18l-1-21m12 21l-3-17m12 17l-2-20m12 20l-3-18m12 18l-1-21m12 21l-3-18m12 18l-2-20m12 20l-3-17m12 17l-2-21m12 21l-3-19m12 19l-1-22m12 22l-3-18m12 18l-2-20"/>
    </g>

    <!-- soft edge shade -->
    <path d="M0 190C120 170 280 170 400 190L400 600L0 600Z" fill="none" stroke="#4A8349" stroke-width="8" opacity=".08"/>
  </svg>`;

  const isoIsland = `<svg class="iso-svg" viewBox="0 0 400 340" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="isoGrass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#A5D95F"/>
        <stop offset=".48" stop-color="#79C243"/>
        <stop offset="1" stop-color="#55A532"/>
      </linearGradient>
      <linearGradient id="isoGrassLight" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#C0E979"/>
        <stop offset="1" stop-color="#7DC947"/>
      </linearGradient>
      <linearGradient id="isoEarth" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#9B6A3E"/>
        <stop offset=".42" stop-color="#704727"/>
        <stop offset="1" stop-color="#452817"/>
      </linearGradient>
      <linearGradient id="isoEarthDark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#86582F"/>
        <stop offset="1" stop-color="#3A2113"/>
      </linearGradient>
      <clipPath id="isoTopClip">
        <path d="M200 26C262 54 346 112 384 148C346 184 262 242 200 270C138 242 54 184 16 148C54 112 138 54 200 26Z"/>
      </clipPath>
      <filter id="isoShadow" x="-30%" y="-60%" width="160%" height="220%">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
      <g id="isoTuft">
        <path d="M0 0c-1-7-4-12-8-16m8 16c0-8 2-14 6-19m-6 19c-5-4-9-9-11-14" fill="none" stroke="#438E33" stroke-width="2" stroke-linecap="round"/>
      </g>
      <g id="isoDaisy">
        <g fill="#FFFDF1">
          <circle cx="0" cy="-5" r="3"/><circle cx="4.8" cy="-1.6" r="3"/><circle cx="3" cy="4.2" r="3"/>
          <circle cx="-3" cy="4.2" r="3"/><circle cx="-4.8" cy="-1.6" r="3"/>
        </g>
        <circle r="2.6" fill="#F2C74F"/>
      </g>
      <g id="isoPink">
        <g fill="#F3A7B9">
          <circle cx="0" cy="-3.8" r="2.5"/><circle cx="3.8" cy="0" r="2.5"/><circle cx="0" cy="3.8" r="2.5"/><circle cx="-3.8" cy="0" r="2.5"/>
        </g>
        <circle r="1.8" fill="#FFE7A8"/>
      </g>
      <g id="isoCrystal">
        <path d="M0-16 13-4 8 14 0 20-8 14-13-4Z" fill="#54C7AE"/>
        <path d="M0-16 0 20-8 14-13-4Z" fill="#8CE4CF" opacity=".7"/>
        <path d="M0-16 13-4 8 14 0 20Z" fill="#31A68F" opacity=".65"/>
        <path d="M-6 2 0-7 6 2 0 8Z" fill="#DFFAEB" opacity=".5"/>
      </g>
    </defs>

    <ellipse cx="200" cy="306" rx="174" ry="18" fill="#03140D" opacity=".55" filter="url(#isoShadow)"/>

    <!-- extruded soil bank -->
    <path d="M16 148C54 184 138 242 200 270L200 298C138 270 54 212 16 176Z" fill="url(#isoEarth)"/>
    <path d="M384 148C346 184 262 242 200 270L200 298C262 270 346 212 384 176Z" fill="url(#isoEarthDark)"/>
    <path d="M16 148C54 184 138 242 200 270C262 242 346 184 384 148L384 158C346 196 262 252 200 280C138 252 54 196 16 158Z" fill="#5B3820" opacity=".85"/>
    <g fill="none" stroke="#3B2314" stroke-width="2.2" opacity=".38">
      <path d="M36 166C76 200 142 248 200 276"/>
      <path d="M364 166C324 200 258 248 200 276"/>
      <path d="M48 184C92 216 150 256 200 286"/>
      <path d="M352 184C308 216 250 256 200 286"/>
    </g>
    <g fill="#C08F5D" opacity=".28">
      <ellipse cx="92" cy="232" rx="7" ry="3.5" transform="rotate(18 92 232)"/>
      <ellipse cx="308" cy="228" rx="6" ry="3" transform="rotate(-16 308 228)"/>
      <ellipse cx="248" cy="282" rx="7" ry="3" transform="rotate(-10 248 282)"/>
      <ellipse cx="142" cy="272" rx="5" ry="2.4" transform="rotate(12 142 272)"/>
    </g>
    <g fill="none" stroke="#322013" stroke-width="2" stroke-linecap="round" opacity=".4">
      <path d="M78 246c-8 7-14 11-23 13"/>
      <path d="M318 244c8 7 15 10 24 12"/>
    </g>

    <!-- grass top -->
    <path d="M200 26C262 54 346 112 384 148C346 184 262 242 200 270C138 242 54 184 16 148C54 112 138 54 200 26Z" fill="url(#isoGrass)"/>
    <path d="M16 148C54 112 138 54 200 26C262 54 346 112 384 148C346 120 262 68 200 42C138 68 54 120 16 148Z" fill="url(#isoGrassLight)" opacity=".55"/>

    <!-- mown bands and fine grass grain -->
    <g clip-path="url(#isoTopClip)">
      <path d="M38 132L200 44L244 66L82 154Z" fill="#FFF9D8" opacity=".10"/>
      <path d="M76 178L238 74L282 96L120 206Z" fill="#FFF9D8" opacity=".08"/>
      <path d="M122 226L284 108L328 130L166 254Z" fill="#FFF9D8" opacity=".07"/>
      <path d="M200 270L384 148L384 160L200 282Z" fill="#2E7829" opacity=".12"/>
      <g stroke="#4C9B38" stroke-width="1" opacity=".20">
        <path d="M44 148L188 60"/><path d="M74 170L218 82"/><path d="M104 192L248 104"/>
        <path d="M134 214L278 126"/><path d="M164 236L308 148"/><path d="M194 258L338 170"/>
      </g>
    </g>

    <!-- scattered grass, flowers and crystals -->
    <g clip-path="url(#isoTopClip)">
      <g stroke="#438E33" stroke-width="1.8" stroke-linecap="round" fill="none" opacity=".55">
        <use href="#isoTuft" x="64" y="164"/>
        <use href="#isoTuft" x="112" y="128"/>
        <use href="#isoTuft" x="158" y="92"/>
        <use href="#isoTuft" x="214" y="84"/>
        <use href="#isoTuft" x="270" y="116"/>
        <use href="#isoTuft" x="316" y="156"/>
        <use href="#isoTuft" x="92" y="206"/>
        <use href="#isoTuft" x="148" y="232"/>
        <use href="#isoTuft" x="210" y="238"/>
        <use href="#isoTuft" x="264" y="208"/>
        <use href="#isoTuft" x="300" y="188"/>
        <use href="#isoTuft" x="182" y="166"/>
        <use href="#isoTuft" x="236" y="154"/>
        <use href="#isoTuft" x="132" y="178"/>
        <use href="#isoTuft" x="72" y="144"/>
        <use href="#isoTuft" x="328" y="142"/>
      </g>

      <!-- leafy bushes -->
      <g fill="#4B9E35">
        <circle cx="86" cy="152" r="15"/><circle cx="96" cy="145" r="13"/><circle cx="78" cy="143" r="11"/>
        <circle cx="288" cy="120" r="14"/><circle cx="300" cy="128" r="12"/><circle cx="278" cy="132" r="10"/>
        <circle cx="144" cy="214" r="13"/><circle cx="154" cy="207" r="11"/>
        <circle cx="246" cy="226" r="12"/><circle cx="236" cy="218" r="10"/>
      </g>
      <g fill="#6BBE46">
        <circle cx="82" cy="147" r="9"/><circle cx="94" cy="140" r="7"/>
        <circle cx="292" cy="115" r="8"/><circle cx="282" cy="126" r="6"/>
        <circle cx="146" cy="208" r="7"/><circle cx="242" cy="220" r="6"/>
      </g>
      <g fill="#FFFDF1" opacity=".95">
        <circle cx="76" cy="149" r="2.2"/><circle cx="88" cy="141" r="2.2"/><circle cx="98" cy="150" r="2"/>
        <circle cx="284" cy="116" r="2.2"/><circle cx="296" cy="124" r="2"/><circle cx="274" cy="130" r="2"/>
        <circle cx="140" cy="210" r="2"/><circle cx="152" cy="204" r="1.8"/>
        <circle cx="240" cy="222" r="2"/><circle cx="250" cy="218" r="1.8"/>
      </g>

      <use href="#isoDaisy" x="118" y="150"/>
      <use href="#isoDaisy" x="166" y="114"/>
      <use href="#isoDaisy" x="230" y="112"/>
      <use href="#isoDaisy" x="316" y="166"/>
      <use href="#isoDaisy" x="186" y="218"/>
      <use href="#isoDaisy" x="110" y="196"/>
      <use href="#isoPink" x="142" y="138"/>
      <use href="#isoPink" x="208" y="140"/>
      <use href="#isoPink" x="266" y="182"/>
      <use href="#isoPink" x="162" y="244"/>
      <use href="#isoPink" x="84" y="178"/>

      <use href="#isoCrystal" transform="translate(74 186) scale(.85)" opacity=".95"/>
      <use href="#isoCrystal" transform="translate(318 142) scale(.7)" opacity=".9"/>
      <use href="#isoCrystal" transform="translate(274 228) scale(.55)" opacity=".85"/>

      <g fill="#C9C3A7" opacity=".7">
        <ellipse cx="196" cy="196" rx="8" ry="4" transform="rotate(-14 196 196)"/>
        <ellipse cx="204" cy="199" rx="4" ry="2" fill="#9A9278" opacity=".7"/>
        <ellipse cx="126" cy="142" rx="5" ry="2.6" transform="rotate(20 126 142)"/>
        <ellipse cx="298" cy="196" rx="5" ry="2.4"/>
      </g>

      <!-- tiny blue flowers -->
      <g fill="#86B9E8">
        <circle cx="104" cy="130" r="2.4"/><circle cx="156" cy="172" r="2.2"/><circle cx="222" cy="188" r="2.3"/>
        <circle cx="282" cy="160" r="2.2"/><circle cx="196" cy="126" r="2"/>
      </g>
    </g>

    <!-- grass overhang on the two front edges -->
    <path d="M16 148C54 184 138 242 200 270L200 279C136 251 50 192 12 156Z" fill="#4C9A34"/>
    <path d="M384 148C346 184 262 242 200 270L200 279C264 251 350 192 388 156Z" fill="#438E30"/>
    <g stroke="#357B29" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".8">
      <path d="M26 155l-4 9m14-5l-2 10m14-7l-3 9m14-7l-2 10m14-7l-3 9m14-6l-2 10m14-7l-3 9m14-6l-2 9m14-6l-3 9m14-6l-2 9m14-5l-3 8m14-5l-2 9m14-5l-3 8"/>
      <path d="M374 155l4 9m-14-5l2 10m-14-7l3 9m-14-7l2 10m-14-7l3 9m-14-6l2 10m-14-7l3 9m-14-6l2 9m-14-6l3 9m-14-6l2 9m-14-5l3 8m-14-5l2 9"/>
    </g>
  </svg>`;

  return { plot, meadow, tuft, isoIsland };
})();
