(function () {
    "use strict";

    /* =========================================================
       JACKPOT DESKTOP + MOBILE
       GITHUB VERSION - PURE JAVASCRIPT
       ========================================================= */

    const STYLE_ID = "cb-jackpot-desktop-mobile-style";
    const RUNNING_ATTR = "data-cb-jackpot-running";

    /* =========================================================
       1. PASANG CSS DESKTOP + MOBILE
       ========================================================= */

    function installJackpotStyle() {

        if (document.getElementById(STYLE_ID)) {
            return;
        }

        const style = document.createElement("style");
        style.id = STYLE_ID;

        style.textContent = `

        /* =====================================================
           MOBILE
           ===================================================== */
        @media (max-width: 768px) {

            .home-updates__jackpot {
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;

                overflow: hidden !important;
                white-space: nowrap !important;

                padding: 8px 15px !important;
                min-height: 43px !important;

                border: 0 !important;
                border-radius: 0 !important;

                background-image:
                    url("http://plcl.me/images/dekYR.png") !important;

                background-position:
                    center center !important;

                background-size:
                    100% 100% !important;

                background-repeat:
                    no-repeat !important;

                background-color:
                    transparent !important;

                color: #FFD700 !important;

                font-size:
                    16px !important;

                font-weight:
                    700 !important;
            }


            .home-updates__jackpot b,
            .home-updates__jackpot span {

                color:
                    #FFFFFF !important;

                font-size:
                    18px !important;

                font-weight:
                    800 !important;

                margin-left:
                    8px !important;
            }

        }



        /* =====================================================
           DESKTOP
           ===================================================== */
        @media (min-width: 769px) {

            .home-updates__jackpot {

                display:
                    flex !important;

                align-items:
                    center !important;

                justify-content:
                    center !important;

                overflow:
                    hidden !important;

                white-space:
                    nowrap !important;

                padding:
                    0 20px !important;

                min-height:
                    83px !important;

                border:
                    0 !important;

                border-radius:
                    0 !important;

                background-image:
                    url("https://www.image2url.com/r2/default/files/1787882817561-92f651d2-a53c-4eb6-a6ab-cb751f3e3b21.png") !important;

                background-position:
                    center center !important;

                background-size:
                    cover !important;

                background-repeat:
                    no-repeat !important;

                background-color:
                    transparent !important;

                color:
                    #FFD700 !important;

                font-size:
                    18px !important;

                font-weight:
                    700 !important;
            }


            .home-updates__jackpot b,
            .home-updates__jackpot span {

                color:
                    #FFFFFF !important;

                font-size:
                    22px !important;

                font-weight:
                    800 !important;

                margin-left:
                    10px !important;
            }

        }

        `;

        document.head.appendChild(style);
    }



    /* =========================================================
       2. CARI ELEMENT ANGKA JACKPOT
       ========================================================= */

    function findJackpotNumber(container) {

        if (!container) {
            return null;
        }

        /*
         Prioritas pertama:
         cari angka di dalam tag B atau SPAN
        */

        const candidates = container.querySelectorAll("b, span");

        for (const element of candidates) {

            const text = element.textContent
                .replace(/,/g, "")
                .replace(/\s+/g, "")
                .trim();

            if (/\d/.test(text)) {
                return element;
            }
        }


        /*
         Jika tidak ditemukan di B / SPAN,
         cari element lain yang berisi angka
        */

        const allElements = container.querySelectorAll("*");

        for (const element of allElements) {

            if (element.children.length > 0) {
                continue;
            }

            const text = element.textContent
                .replace(/,/g, "")
                .replace(/\s+/g, "")
                .trim();

            if (/\d/.test(text)) {
                return element;
            }

        }

        return null;
    }



    /* =========================================================
       3. AMBIL NILAI AWAL
       ========================================================= */

    function getInitialValue(element) {

        if (!element) {
            return 799774069;
        }

        let text = element.textContent
            .replace(/,/g, "")
            .replace(/[^\d.]/g, "");

        let value = parseFloat(text);

        if (isNaN(value)) {
            value = 799774069;
        }

        return value;
    }



    /* =========================================================
       4. FORMAT ANGKA
       CONTOH:
       799,774,069.00
       ========================================================= */

    function formatJackpot(number) {

        return number.toLocaleString(
            "en-US",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        );
    }



    /* =========================================================
       5. JALANKAN ANIMASI ANGKA
       ========================================================= */

    function startJackpotAnimation(container) {

        if (!container) {
            return;
        }

        const jackpot = findJackpotNumber(container);

        if (!jackpot) {
            return;
        }


        /*
         Cegah interval dibuat berkali-kali
        */

        if (
            jackpot.getAttribute(RUNNING_ATTR) === "true"
        ) {
            return;
        }

        jackpot.setAttribute(
            RUNNING_ATTR,
            "true"
        );


        let value = getInitialValue(jackpot);


        /*
         Format angka pertama kali
        */

        jackpot.textContent =
            formatJackpot(value);


        /*
         Update angka setiap 80ms
        */

        const interval = setInterval(function () {

            /*
             Jika element sudah hilang dari halaman,
             hentikan interval agar tidak membebani browser
            */

            if (!document.body.contains(jackpot)) {

                clearInterval(interval);
                return;
            }


            /*
             Penambahan random 1 sampai 50
            */

            const increase =
                Math.floor(
                    Math.random() * 50
                ) + 1;


            value += increase;


            jackpot.textContent =
                formatJackpot(value);

        }, 80);

    }



    /* =========================================================
       6. CARI SEMUA JACKPOT
       ========================================================= */

    function scanJackpot() {

        const containers =
            document.querySelectorAll(
                ".home-updates__jackpot"
            );


        containers.forEach(function (container) {

            startJackpotAnimation(container);

        });

    }



    /* =========================================================
       7. OBSERVER
       BERGUNA JIKA JACKPOT DIMUNCULKAN TERLAMBAT
       OLEH SCRIPT WEBSITE
       ========================================================= */

    function installObserver() {

        if (!document.body) {
            return;
        }


        const observer =
            new MutationObserver(function () {

                scanJackpot();

            });


        observer.observe(
            document.body,
            {
                childList: true,
                subtree: true
            }
        );

    }



    /* =========================================================
       8. INITIALIZE
       ========================================================= */

    function init() {

        installJackpotStyle();

        scanJackpot();

        installObserver();

    }



    /* =========================================================
       9. JALANKAN SETELAH WEBSITE SIAP
       ========================================================= */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            init,
            {
                once: true
            }
        );

    } else {

        init();

    }

})();
