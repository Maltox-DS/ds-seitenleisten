/*
 * DS – Angriffs-Alarm (by Maltox)
 * Eigentlicher Code. Wird vom Loader ds-angriffsalarm.user.js immer in der
 * neuesten Version von GitHub geladen – nicht direkt in Tampermonkey installieren.
 * Zeigt bei eingehenden Angriffen unten einen roten Balken; mit ✕ wegklickbar,
 * taucht wieder auf, sobald neue Angriffe dazukommen. Liest nur den Angriffszähler,
 * den das Spiel ohnehin im Kopf anzeigt – keine zusätzlichen Serveranfragen.
 * Stand: 1.0
 */

(function () {
    'use strict';

    // ===================== EINSTELLUNGEN =====================
    const CONFIG = {
        alarmBlinkTitle: true // Tab-Titel blinkt bei Angriffen (solange nicht weggeklickt)
    };
    // =========================================================

    if (window.__dsAngriffsAlarm) return;
    window.__dsAngriffsAlarm = true;
    if (document.getElementById('dsAttackBar')) return; // alte Kombi-Version läuft noch

    const gd = window.game_data || (window.TribalWars && TribalWars.getGameData && TribalWars.getGameData());
    if (!gd) return;

    const KEY_DISMISS = `dsAlarmDismissed_${gd.world}_${gd.player.id}`;
    const store = {
        get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
        set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
    };

    // ---------- Angriffs-Alarm ----------
    function incomingCount() {
        const el = document.querySelector('#incomings_amount');
        if (el) {
            const n = parseInt(el.textContent.replace(/\D/g, ''), 10);
            if (!isNaN(n)) return n;
        }
        return parseInt(gd.player.incomings, 10) || 0;
    }

    function setupAlarm() {
        const link = document.querySelector('#incomings_cell a, a[href*="mode=incomings"]');
        const href = link ? link.href
            : `/game.php?village=${gd.village.id}&screen=overview_villages&mode=incomings&type=unignored&subtype=attacks`;

        const bar = document.createElement('div');
        bar.id = 'dsAttackBar';
        bar.innerHTML = `
            <a class="dsAttackLink" href="${href}">
                <span class="dsAttackIcon">⚔</span>
                <span class="dsAttackText"></span>
                <span class="dsAttackHint">zur Übersicht →</span>
            </a>
            <button type="button" class="dsAttackClose" title="Ausblenden – kommt wieder, wenn neue Angriffe dazukommen">✕</button>`;
        document.body.appendChild(bar);

        const textEl = bar.querySelector('.dsAttackText');
        const origTitle = document.title;
        let blink = false;

        // "dismissed" = Anzahl Angriffe zum Zeitpunkt des Wegklickens
        const isHidden = n => n <= store.get(KEY_DISMISS, -1);

        bar.querySelector('.dsAttackClose').addEventListener('click', e => {
            e.preventDefault();
            e.stopPropagation();
            store.set(KEY_DISMISS, incomingCount());
            update();
        });

        function update() {
            const n = incomingCount();
            // Werden es weniger, Schwelle mitziehen – damit jeder neue Angriff wieder auslöst
            const d = store.get(KEY_DISMISS, -1);
            if (d > n) store.set(KEY_DISMISS, n === 0 ? -1 : n);

            if (n > 0 && !isHidden(n)) {
                textEl.textContent = n === 1 ? '1 EINGEHENDER ANGRIFF' : `${n} EINGEHENDE ANGRIFFE`;
                bar.classList.add('dsShow');
                document.body.style.paddingBottom = '64px';
            } else {
                bar.classList.remove('dsShow');
                document.body.style.paddingBottom = '';
                document.title = origTitle;
            }
        }
        update();

        const target = document.querySelector('#incomings_amount');
        if (target) new MutationObserver(update).observe(target, { childList: true, characterData: true, subtree: true });
        setInterval(update, 3000);
        window.addEventListener('storage', e => { if (e.key === KEY_DISMISS) update(); }); // andere Tabs

        if (CONFIG.alarmBlinkTitle) setInterval(() => {
            const n = incomingCount();
            if (!n || isHidden(n)) return;
            blink = !blink;
            document.title = blink ? `⚔ ${n} ANGRIFF${n === 1 ? '' : 'E'}! ⚔` : origTitle;
        }, 1000);
    }

    // ---------- Styles ----------
    const css = document.createElement('style');
    css.textContent = `
        #dsAttackBar {
            display: none; position: fixed; left: 0; right: 0; bottom: 0; z-index: 99999;
            height: 64px; align-items: stretch;
            background: repeating-linear-gradient(45deg, #b00000 0 30px, #860000 30px 60px);
            border-top: 3px solid #ffcc00; box-shadow: 0 -6px 22px rgba(200, 0, 0, .65);
            animation: dsPulse 1s infinite alternate;
        }
        #dsAttackBar.dsShow { display: flex; }
        .dsAttackLink {
            flex: 1; display: flex; align-items: center; justify-content: center; gap: 18px;
            color: #fff !important; text-decoration: none !important;
            font: bold 26px Verdana, sans-serif; letter-spacing: 1.5px; text-shadow: 0 2px 4px #000;
        }
        .dsAttackIcon { font-size: 32px; }
        .dsAttackHint { font-size: 13px; font-weight: normal; letter-spacing: 0; opacity: .85;
                        border: 1px solid rgba(255,255,255,.6); padding: 4px 10px; border-radius: 4px; }
        .dsAttackLink:hover .dsAttackHint { background: rgba(255,255,255,.15); opacity: 1; }
        .dsAttackClose {
            all: unset; cursor: pointer; width: 64px; display: flex; align-items: center; justify-content: center;
            color: #fff; font: bold 24px Verdana, sans-serif;
            background: rgba(0, 0, 0, .28); border-left: 2px solid rgba(255, 204, 0, .6);
        }
        .dsAttackClose:hover { background: rgba(0, 0, 0, .5); }
        .dsAttackClose:focus-visible { outline: 3px solid #ffcc00; outline-offset: -3px; }
        @keyframes dsPulse { from { filter: brightness(1); } to { filter: brightness(1.4); } }
        @media (prefers-reduced-motion: reduce) { #dsAttackBar { animation: none; } }
    `;
    document.head.appendChild(css);

    setupAlarm();
})();
