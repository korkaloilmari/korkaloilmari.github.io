(() => {
  const projects = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
  const grid = document.getElementById('catalog-grid');
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Yksityiskohtaiset 96x54 fantasiapikselikansikuvat
  const ARTWORK = {
    forge: `
      <svg viewBox="0 0 96 54" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="Sepän pajan ahjo, alasin ja hehkuva miekka">
        <!-- Kiviseinä -->
        <rect width="96" height="54" fill="#18100c"/>
        <g fill="#261a14">
          <rect x="2" y="2" width="12" height="5"/>
          <rect x="16" y="2" width="10" height="5"/>
          <rect x="70" y="2" width="11" height="5"/>
          <rect x="83" y="2" width="11" height="5"/>
          <rect x="6" y="9" width="14" height="5"/>
          <rect x="74" y="9" width="14" height="5"/>
          <rect x="2" y="16" width="11" height="5"/>
          <rect x="15" y="16" width="11" height="5"/>
          <rect x="71" y="16" width="12" height="5"/>
          <rect x="85" y="16" width="9" height="5"/>
          <rect x="5" y="23" width="13" height="5"/>
          <rect x="76" y="23" width="13" height="5"/>
        </g>

        <!-- Vasen työkaluteline: hylly, hevosenkengät ja pihdit -->
        <rect x="4" y="11" width="20" height="2" fill="#5e3a20"/>
        <rect x="4" y="13" width="20" height="1" fill="#2c1a0e"/>
        <!-- Hevosenkenkä -->
        <rect x="7" y="14" width="1" height="4" fill="#8b92a1"/>
        <rect x="11" y="14" width="1" height="4" fill="#8b92a1"/>
        <rect x="8" y="18" width="3" height="1" fill="#686e7a"/>
        <!-- Pihdit -->
        <rect x="16" y="14" width="1" height="4" fill="#686e7a"/>
        <rect x="18" y="14" width="1" height="4" fill="#686e7a"/>
        <rect x="17" y="17" width="1" height="2" fill="#adb5c4"/>
        <rect x="16" y="19" width="1" height="5" fill="#525763"/>
        <rect x="18" y="19" width="1" height="5" fill="#525763"/>

        <!-- Oikea seinä: ritarin kilpi -->
        <rect x="77" y="11" width="10" height="9" fill="#4f3624"/>
        <rect x="78" y="20" width="8" height="2" fill="#4f3624"/>
        <rect x="80" y="22" width="4" height="2" fill="#4f3624"/>
        <rect x="78" y="12" width="8" height="7" fill="#6b4a31"/>
        <rect x="79" y="19" width="6" height="2" fill="#6b4a31"/>
        <rect x="81" y="12" width="2" height="10" fill="#d9a441"/>
        <rect x="78" y="15" width="8" height="2" fill="#d9a441"/>
        <rect x="81" y="15" width="2" height="2" fill="#ffe28a"/>

        <!-- Ahjon piippu ja kivikehys -->
        <rect x="30" y="0" width="36" height="8" fill="#30241d"/>
        <rect x="28" y="8" width="40" height="2" fill="#4a392e"/>
        <rect x="29" y="10" width="38" height="25" fill="#2c211b"/>
        <rect x="32" y="13" width="32" height="21" fill="#170d09"/>
        <rect x="34" y="11" width="28" height="2" fill="#423228"/>
        <rect x="31" y="13" width="1" height="21" fill="#423228"/>
        <rect x="64" y="13" width="1" height="21" fill="#423228"/>

        <!-- Ahjon hiillos ja liekit -->
        <rect x="33" y="26" width="30" height="8" fill="#6b1a07"/>
        <rect x="35" y="24" width="26" height="9" fill="#a82c0c"/>
        <rect x="37" y="23" width="22" height="8" fill="#e05614"/>
        <rect x="40" y="22" width="16" height="7" fill="#ff9424"/>
        <rect x="43" y="24" width="10" height="4" fill="#ffe16e"/>
        <rect x="45" y="25" width="6" height="2" fill="#fff7cc"/>
        <!-- Liekkien kärjet -->
        <rect x="41" y="19" width="2" height="3" fill="#ff781c"/>
        <rect x="46" y="17" width="3" height="5" fill="#ff9e2e"/>
        <rect x="47" y="15" width="1" height="2" fill="#ffd966"/>
        <rect x="52" y="18" width="2" height="4" fill="#ff8420"/>
        <!-- Tummat hiilet -->
        <rect x="36" y="30" width="4" height="2" fill="#2e0c05"/>
        <rect x="44" y="31" width="5" height="2" fill="#2e0c05"/>
        <rect x="54" y="30" width="4" height="2" fill="#2e0c05"/>

        <!-- Puulattia -->
        <rect x="0" y="42" width="96" height="12" fill="#21140d"/>
        <rect x="0" y="42" width="96" height="1" fill="#472d1c"/>
        <rect x="0" y="47" width="96" height="1" fill="#170d08"/>
        <rect x="0" y="51" width="96" height="1" fill="#170d08"/>

        <!-- Karkaisutynnyri vasemmalla -->
        <rect x="7" y="32" width="14" height="15" fill="#4f321d"/>
        <rect x="8" y="32" width="3" height="15" fill="#633f25"/>
        <rect x="17" y="32" width="3" height="15" fill="#3a2314"/>
        <rect x="8" y="31" width="12" height="2" fill="#235773"/>
        <rect x="10" y="31" width="5" height="1" fill="#5da6c9"/>
        <rect x="7" y="35" width="14" height="2" fill="#464b56"/>
        <rect x="7" y="43" width="14" height="2" fill="#464b56"/>
        <rect x="8" y="35" width="12" height="1" fill="#707787"/>

        <!-- Alasimen tamminen pölkky -->
        <rect x="33" y="38" width="30" height="12" fill="#52331e"/>
        <rect x="36" y="38" width="4" height="12" fill="#664126"/>
        <rect x="55" y="38" width="5" height="12" fill="#382112"/>
        <rect x="33" y="38" width="30" height="1" fill="#7a5131"/>
        <rect x="33" y="41" width="30" height="2" fill="#3f444f"/>
        <rect x="33" y="47" width="30" height="2" fill="#3f444f"/>

        <!-- Alasin -->
        <rect x="30" y="31" width="36" height="3" fill="#6e7585"/>
        <rect x="31" y="31" width="34" height="1" fill="#a8b0bf"/>
        <rect x="24" y="31" width="6" height="2" fill="#828a9c"/>
        <rect x="26" y="33" width="6" height="1" fill="#525866"/>
        <rect x="35" y="34" width="26" height="3" fill="#484e5c"/>
        <rect x="38" y="37" width="20" height="1" fill="#2d313b"/>

        <!-- Hehkuva miekka alasimella -->
        <rect x="30" y="29" width="4" height="2" fill="#7a4c2a"/>
        <rect x="34" y="28" width="2" height="4" fill="#6b7280"/>
        <rect x="36" y="29" width="26" height="2" fill="#ff841f"/>
        <rect x="38" y="29" width="21" height="1" fill="#fff2a6"/>
        <rect x="62" y="29" width="2" height="1" fill="#ff5e14"/>

        <!-- Sepän vasara -->
        <rect x="67" y="16" width="3" height="15" fill="#8c5832"/>
        <rect x="69" y="16" width="1" height="15" fill="#5c361b"/>
        <rect x="62" y="13" width="12" height="5" fill="#6b7280"/>
        <rect x="62" y="13" width="12" height="1" fill="#b4bcc9"/>
        <rect x="62" y="17" width="12" height="1" fill="#363b45"/>

        <!-- Kipinät -->
        <rect x="46" y="20" width="1" height="1" fill="#fff5ba"/>
        <rect x="42" y="22" width="1" height="1" fill="#ffd25a"/>
        <rect x="52" y="21" width="1" height="1" fill="#fff5ba"/>
        <rect x="38" y="24" width="1" height="1" fill="#ff942e"/>
        <rect x="56" y="23" width="1" height="1" fill="#ffad3b"/>
        <rect x="49" y="14" width="1" height="1" fill="#ff8c24"/>
        <rect x="44" y="16" width="1" height="1" fill="#ffe278"/>
        <rect x="58" y="19" width="1" height="1" fill="#ff9e36"/>
        <rect x="34" y="26" width="1" height="1" fill="#ffd25a"/>
        <rect x="60" y="26" width="1" height="1" fill="#ff781c"/>
      </svg>
    `,
    pond: `
      <svg viewBox="0 0 96 54" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="Sateinen kuutamolampi, lumpeenkukka ja sammakko">
        <!-- Yötaivas -->
        <rect width="96" height="32" fill="#0d1729"/>
        <rect x="0" y="14" width="96" height="18" fill="#122238"/>
        <rect x="0" y="24" width="96" height="8" fill="#142b3c"/>

        <!-- Pilvet -->
        <rect x="10" y="7" width="18" height="3" fill="#1a314d"/>
        <rect x="14" y="5" width="10" height="2" fill="#1a314d"/>
        <rect x="56" y="11" width="20" height="3" fill="#1a314d"/>

        <!-- Tähdet ja sirppikuu -->
        <rect x="8" y="4" width="1" height="1" fill="#e2f2ff"/>
        <rect x="28" y="8" width="1" height="1" fill="#94a3b8"/>
        <rect x="44" y="4" width="1" height="1" fill="#e2f2ff"/>
        <rect x="66" y="5" width="1" height="1" fill="#cbd5e1"/>
        <rect x="88" y="7" width="1" height="1" fill="#e2f2ff"/>

        <rect x="76" y="5" width="7" height="7" fill="#fef08a"/>
        <rect x="77" y="4" width="5" height="9" fill="#fef08a"/>
        <rect x="79" y="5" width="6" height="6" fill="#0d1729"/>

        <!-- Kuusimetsän siluetti -->
        <g fill="#0c201d">
          <rect x="0" y="25" width="96" height="7"/>
          <rect x="5" y="21" width="5" height="5"/>
          <rect x="6" y="18" width="3" height="3"/>
          <rect x="7" y="16" width="1" height="2"/>
          <rect x="15" y="22" width="7" height="4"/>
          <rect x="17" y="19" width="3" height="3"/>
          <rect x="27" y="23" width="6" height="3"/>
          <rect x="64" y="22" width="7" height="4"/>
          <rect x="66" y="19" width="3" height="3"/>
          <rect x="76" y="20" width="6" height="6"/>
          <rect x="78" y="17" width="2" height="3"/>
          <rect x="86" y="22" width="8" height="4"/>
          <rect x="89" y="19" width="2" height="3"/>
        </g>

        <!-- Lampi -->
        <rect x="0" y="32" width="96" height="22" fill="#0c2c33"/>
        <rect x="0" y="32" width="96" height="1" fill="#1e5461"/>
        <!-- Kuun heijastus vedessä -->
        <rect x="75" y="35" width="8" height="1" fill="#bae6fd" opacity="0.35"/>
        <rect x="77" y="38" width="5" height="1" fill="#bae6fd" opacity="0.28"/>
        <rect x="78" y="41" width="3" height="1" fill="#bae6fd" opacity="0.22"/>

        <!-- Veden renkaat -->
        <rect x="13" y="41" width="12" height="1" fill="#7dd3fc" opacity="0.45"/>
        <rect x="16" y="43" width="6" height="1" fill="#7dd3fc" opacity="0.32"/>
        <rect x="71" y="44" width="10" height="1" fill="#7dd3fc" opacity="0.4"/>

        <!-- Kukkiva lumme oikealla -->
        <rect x="60" y="38" width="12" height="4" fill="#14532d"/>
        <rect x="62" y="37" width="8" height="1" fill="#228647"/>
        <rect x="64" y="35" width="4" height="2" fill="#f9a8d4"/>
        <rect x="63" y="36" width="6" height="1" fill="#fbcfe8"/>
        <rect x="65" y="34" width="2" height="2" fill="#fff1f2"/>
        <rect x="65" y="35" width="2" height="1" fill="#facc15"/>

        <!-- Päälumpeenlehti -->
        <rect x="32" y="39" width="30" height="7" fill="#186636"/>
        <rect x="35" y="38" width="24" height="1" fill="#2c914b"/>
        <rect x="35" y="46" width="24" height="1" fill="#0f4222"/>
        <rect x="56" y="42" width="6" height="2" fill="#0c2c33"/>
        <rect x="37" y="41" width="7" height="1" fill="#3eb362" opacity="0.5"/>
        <rect x="46" y="43" width="6" height="1" fill="#3eb362" opacity="0.45"/>

        <!-- Yksityiskohtainen pikselisammakko -->
        <rect x="39" y="33" width="16" height="7" fill="#3eb858"/>
        <rect x="41" y="32" width="12" height="1" fill="#6ee37d"/>
        <rect x="37" y="37" width="4" height="4" fill="#28803c"/>
        <rect x="53" y="37" width="4" height="4" fill="#28803c"/>
        <rect x="35" y="40" width="3" height="1" fill="#4fd166"/>
        <rect x="56" y="40" width="3" height="1" fill="#4fd166"/>
        <rect x="42" y="36" width="10" height="3" fill="#a8eb94"/>
        <!-- Silmät kultaisella iiriksellä -->
        <rect x="40" y="29" width="4" height="4" fill="#52cf68"/>
        <rect x="50" y="29" width="4" height="4" fill="#52cf68"/>
        <rect x="41" y="30" width="2" height="2" fill="#facc15"/>
        <rect x="51" y="30" width="2" height="2" fill="#facc15"/>
        <rect x="41" y="30" width="1" height="2" fill="#090d16"/>
        <rect x="51" y="30" width="1" height="2" fill="#090d16"/>
        <rect x="42" y="30" width="1" height="1" fill="#ffffff"/>
        <rect x="52" y="30" width="1" height="1" fill="#ffffff"/>

        <!-- Etualan kaislat ja osmankäämit -->
        <g fill="#0e3326">
          <rect x="4" y="30" width="2" height="24"/>
          <rect x="8" y="34" width="2" height="20"/>
          <rect x="12" y="38" width="1" height="16"/>
          <rect x="89" y="31" width="2" height="23"/>
          <rect x="85" y="35" width="2" height="19"/>
        </g>
        <rect x="7" y="28" width="3" height="7" fill="#5c3621"/>
        <rect x="84" y="29" width="3" height="7" fill="#5c3621"/>

        <!-- Sadepisarat -->
        <g fill="#93c5fd" opacity="0.62">
          <rect x="14" y="13" width="1" height="4"/>
          <rect x="26" y="21" width="1" height="4"/>
          <rect x="34" y="10" width="1" height="4"/>
          <rect x="49" y="16" width="1" height="4"/>
          <rect x="61" y="9" width="1" height="4"/>
          <rect x="73" y="19" width="1" height="4"/>
          <rect x="84" y="14" width="1" height="4"/>
          <rect x="21" y="35" width="1" height="3"/>
          <rect x="76" y="37" width="1" height="3"/>
        </g>

        <!-- Tulikärpäset hehkuineen -->
        <rect x="24" y="25" width="3" height="3" fill="#facc15" opacity="0.35"/>
        <rect x="25" y="26" width="1" height="1" fill="#fef9c3"/>
        <rect x="66" y="23" width="3" height="3" fill="#facc15" opacity="0.35"/>
        <rect x="67" y="24" width="1" height="1" fill="#fef9c3"/>
        <rect x="45" y="21" width="1" height="1" fill="#fef08a"/>
        <rect x="78" y="28" width="1" height="1" fill="#fde047"/>
      </svg>
    `,
    radar: `
      <svg viewBox="0 0 96 54" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="Kylmän sodan CRT-komentokonsoli, taktinen kartta ja oskilloskooppi">
        <!-- Konsolin metallirunko -->
        <rect width="96" height="54" fill="#0b120e"/>
        <rect x="1" y="1" width="94" height="52" fill="#15211b"/>
        <rect x="2" y="2" width="92" height="50" fill="#101a15"/>
        <!-- Niitit -->
        <g fill="#354d40">
          <rect x="2" y="2" width="1" height="1"/>
          <rect x="93" y="2" width="1" height="1"/>
          <rect x="2" y="51" width="1" height="1"/>
          <rect x="93" y="51" width="1" height="1"/>
        </g>

        <!-- Vasen CRT-karttanäyttö -->
        <rect x="4" y="4" width="55" height="46" fill="#060f0a"/>
        <rect x="5" y="5" width="53" height="44" fill="#07170e"/>
        <!-- Karttaruudukko -->
        <g fill="#0e2c1c">
          <rect x="15" y="5" width="1" height="44"/>
          <rect x="26" y="5" width="1" height="44"/>
          <rect x="37" y="5" width="1" height="44"/>
          <rect x="48" y="5" width="1" height="44"/>
          <rect x="5" y="15" width="53" height="1"/>
          <rect x="5" y="26" width="53" height="1"/>
          <rect x="5" y="37" width="53" height="1"/>
        </g>

        <!-- Joki ja silta -->
        <g fill="#0c343d">
          <rect x="31" y="5" width="5" height="12"/>
          <rect x="29" y="17" width="5" height="11"/>
          <rect x="27" y="28" width="5" height="10"/>
          <rect x="25" y="38" width="5" height="11"/>
        </g>
        <g fill="#16515e" opacity="0.7">
          <rect x="33" y="6" width="1" height="10"/>
          <rect x="31" y="18" width="1" height="9"/>
          <rect x="29" y="29" width="1" height="8"/>
          <rect x="27" y="39" width="1" height="9"/>
        </g>
        <!-- Tie ja silta -->
        <g fill="#2b573b">
          <rect x="5" y="24" width="23" height="2"/>
          <rect x="35" y="24" width="23" height="2"/>
        </g>
        <rect x="28" y="23" width="7" height="4" fill="#3f6e4f"/>
        <rect x="28" y="24" width="7" height="2" fill="#59916b"/>

        <!-- TDOA-kolmiomittauslinjat -->
        <g fill="#1f6b41">
          <rect x="14" y="12" width="1" height="1"/>
          <rect x="16" y="13" width="1" height="1"/>
          <rect x="18" y="13" width="1" height="1"/>
          <rect x="20" y="14" width="1" height="1"/>
          <rect x="22" y="14" width="1" height="1"/>
          <rect x="24" y="15" width="1" height="1"/>
          <rect x="44" y="39" width="1" height="1"/>
          <rect x="45" y="36" width="1" height="1"/>
          <rect x="46" y="33" width="1" height="1"/>
          <rect x="46" y="30" width="1" height="1"/>
          <rect x="47" y="27" width="1" height="1"/>
          <rect x="47" y="24" width="1" height="1"/>
          <rect x="47" y="21" width="1" height="1"/>
          <rect x="47" y="18" width="1" height="1"/>
        </g>
        <!-- Tutkakaari kohteen ympärillä -->
        <g fill="#ef4444" opacity="0.45">
          <rect x="43" y="9" width="7" height="1"/>
          <rect x="43" y="19" width="7" height="1"/>
          <rect x="41" y="11" width="1" height="7"/>
          <rect x="51" y="11" width="1" height="7"/>
          <rect x="42" y="10" width="1" height="1"/>
          <rect x="50" y="10" width="1" height="1"/>
          <rect x="42" y="18" width="1" height="1"/>
          <rect x="50" y="18" width="1" height="1"/>
        </g>
        <!-- Vihollisen tykistökohde (punainen X) -->
        <rect x="44" y="12" width="1" height="1" fill="#ff5c5c"/>
        <rect x="48" y="12" width="1" height="1" fill="#ff5c5c"/>
        <rect x="45" y="13" width="3" height="3" fill="#dc2626"/>
        <rect x="46" y="14" width="1" height="1" fill="#fecaca"/>
        <rect x="44" y="16" width="1" height="1" fill="#ff5c5c"/>
        <rect x="48" y="16" width="1" height="1" fill="#ff5c5c"/>

        <!-- Seismiset anturit tiellä (keltainen) -->
        <rect x="17" y="23" width="3" height="3" fill="#facc15" opacity="0.3"/>
        <rect x="18" y="24" width="1" height="1" fill="#fef08a"/>
        <rect x="38" y="23" width="3" height="3" fill="#facc15" opacity="0.3"/>
        <rect x="39" y="24" width="1" height="1" fill="#fef08a"/>

        <!-- Akustiset mikrofonit (syaani kolmio) -->
        <rect x="11" y="10" width="3" height="3" fill="#22d3ee" opacity="0.35"/>
        <rect x="12" y="11" width="1" height="1" fill="#a5f3fc"/>
        <rect x="13" y="39" width="3" height="3" fill="#22d3ee" opacity="0.35"/>
        <rect x="14" y="40" width="1" height="1" fill="#a5f3fc"/>
        <rect x="42" y="39" width="3" height="3" fill="#22d3ee" opacity="0.35"/>
        <rect x="43" y="40" width="1" height="1" fill="#a5f3fc"/>

        <!-- Oikea oskilloskooppinäyttö -->
        <rect x="62" y="4" width="30" height="31" fill="#040b07"/>
        <rect x="63" y="5" width="28" height="29" fill="#06140c"/>
        <!-- Oskilloskoopin apuviivat -->
        <g fill="#0d291a">
          <rect x="63" y="11" width="28" height="1"/>
          <rect x="63" y="20" width="28" height="1"/>
          <rect x="63" y="28" width="28" height="1"/>
          <rect x="72" y="5" width="1" height="29"/>
          <rect x="82" y="5" width="1" height="29"/>
        </g>

        <!-- Kanava 1: Seisminen aalto (keltainen) -->
        <g fill="#facc15">
          <rect x="64" y="11" width="7" height="1"/>
          <rect x="71" y="9" width="1" height="3"/>
          <rect x="72" y="7" width="1" height="6"/>
          <rect x="73" y="10" width="1" height="4"/>
          <rect x="74" y="9" width="1" height="3"/>
          <rect x="75" y="11" width="15" height="1"/>
        </g>
        <rect x="72" y="8" width="1" height="2" fill="#fef9c3"/>

        <!-- Kanava 2: Mikrofoni A (vihreä) -->
        <g fill="#4ade80">
          <rect x="64" y="20" width="11" height="1"/>
          <rect x="75" y="18" width="1" height="4"/>
          <rect x="76" y="15" width="1" height="8"/>
          <rect x="77" y="17" width="1" height="6"/>
          <rect x="78" y="19" width="1" height="3"/>
          <rect x="79" y="20" width="11" height="1"/>
        </g>
        <rect x="76" y="16" width="1" height="3" fill="#dcfce7"/>

        <!-- Kanava 3: Mikrofoni B (syaani, viivästynyt piikki) -->
        <g fill="#22d3ee">
          <rect x="64" y="28" width="17" height="1"/>
          <rect x="81" y="26" width="1" height="4"/>
          <rect x="82" y="24" width="1" height="7"/>
          <rect x="83" y="26" width="1" height="4"/>
          <rect x="84" y="28" width="6" height="1"/>
        </g>
        <rect x="82" y="25" width="1" height="2" fill="#cffafe"/>

        <!-- Alaoikean komentopaneeli -->
        <rect x="62" y="38" width="30" height="12" fill="#0d1712"/>
        <rect x="63" y="39" width="28" height="10" fill="#17261f"/>
        <!-- Säätimet -->
        <rect x="65" y="41" width="5" height="5" fill="#0c1410"/>
        <rect x="66" y="42" width="3" height="3" fill="#2c4237"/>
        <rect x="67" y="42" width="1" height="1" fill="#86efac"/>
        <rect x="72" y="41" width="5" height="5" fill="#0c1410"/>
        <rect x="73" y="42" width="3" height="3" fill="#2c4237"/>
        <rect x="74" y="43" width="1" height="1" fill="#fde047"/>
        <!-- Tilaledit -->
        <rect x="65" y="47" width="2" height="1" fill="#4ade80"/>
        <rect x="69" y="47" width="2" height="1" fill="#facc15"/>
        <rect x="73" y="47" width="2" height="1" fill="#ef4444"/>
        <!-- Tykistön laukaisupainike -->
        <rect x="80" y="41" width="9" height="6" fill="#450a0a"/>
        <rect x="81" y="41" width="7" height="5" fill="#dc2626"/>
        <rect x="81" y="41" width="7" height="1" fill="#fca5a5"/>
      </svg>
    `,
    default: `
      <svg viewBox="0 0 96 54" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" role="img" aria-label="Peli">
        <rect width="96" height="54" fill="#211610"/>
        <rect x="42" y="21" width="12" height="12" fill="#d9a13b"/>
      </svg>
    `,
  };

  function updateCounts() {
    const allEl = document.getElementById('count-all');
    const peliEl = document.getElementById('count-peli');
    const kokeiluEl = document.getElementById('count-kokeilu');
    if (allEl) allEl.textContent = String(projects.length);
    if (peliEl) peliEl.textContent = String(projects.filter((p) => p.category === 'peli').length);
    if (kokeiluEl) kokeiluEl.textContent = String(projects.filter((p) => p.category === 'kokeilu').length);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';

  function resolvePlayUrl(p) {
    return (isLocal && p.localUrl) ? p.localUrl : p.playUrl;
  }

  function render(filter) {
    if (!grid) return;
    const list = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
    grid.innerHTML = list
      .map((p) => {
        const art = ARTWORK[p.art] || ARTWORK.default;
        const tags = (p.tags || []).map((t) => `<li>${escapeHtml(t)}</li>`).join('');
        const playUrl = escapeHtml(resolvePlayUrl(p));
        const playLabel = escapeHtml(p.playLabel || 'Pelaa');
        const repoBtn = p.repoUrl
          ? `<a class="btn-repo" href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(p.title)} GitHubissa">Koodi</a>`
          : '';
        const vars = [
          `--card-btn-top:${escapeHtml(p.btnTop || '#ffe08a')}`,
          `--card-btn-mid:${escapeHtml(p.btnMid || '#df9d30')}`,
          `--card-btn-bot:${escapeHtml(p.btnBot || '#8b5412')}`,
        ].join(';');

        return `
          <article class="card" style="${vars}">
            <span class="rivet tl" aria-hidden="true"></span>
            <span class="rivet tr" aria-hidden="true"></span>
            <span class="rivet bl" aria-hidden="true"></span>
            <span class="rivet br" aria-hidden="true"></span>
            <a class="card-art" href="${playUrl}" tabindex="-1" aria-hidden="true">
              ${art}
              <span class="card-badge">${escapeHtml(p.badge || p.category)}</span>
            </a>
            <div class="card-body">
              <h2 class="card-title">${escapeHtml(p.title)}</h2>
              <p class="card-subtitle">${escapeHtml(p.subtitle || '')}</p>
              <p class="card-desc">${escapeHtml(p.description || '')}</p>
              <ul class="card-tags">${tags}</ul>
              <div class="card-actions">
                <a class="btn-play" href="${playUrl}">
                  <svg viewBox="0 0 8 8" width="10" height="10" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true">
                    <rect x="1" y="1" width="2" height="6"/>
                    <rect x="3" y="2" width="2" height="4"/>
                    <rect x="5" y="3" width="2" height="2"/>
                  </svg>
                  <span>${playLabel}</span>
                </a>
                ${repoBtn}
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      render(f);
    });
  });

  updateCounts();
  render('all');
})();
