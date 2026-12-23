(() => {
    "use strict";

    const W = 1200;
    const H = 757;
    const GOLD = "#f0ce79";

    const CONTACT =
        "https://paraglidingfederation.ge/contact.html";

    let busy = false;

    // ფოტოების ჩატვირთვა

    function loadImage(src) {
        return new Promise((resolve, reject) => {
            const img = new Image();

            img.onload = () => resolve(img);
            img.onerror = () => reject(
                new Error("Cannot load " + src)
            );

            img.src = src;
        });
    }

    // მომრგვალებული ჩარჩო

    function rounded(c, x, y, w, h, r) {
        c.beginPath();
        c.moveTo(x + r, y);
        c.arcTo(x + w, y, x + w, y + h, r);
        c.arcTo(x + w, y + h, x, y + h, r);
        c.arcTo(x, y + h, x, y, r);
        c.arcTo(x, y, x + w, y, r);
        c.closePath();
    }

    // ტექსტი ავტომატური ზომით

    function label(
        c, value, x, y, size,
        color, max, weight = 600
    ) {
        c.fillStyle = color;

        c.font =
            weight + " " + size +
            "px Arial, sans-serif";

        while (
            c.measureText(String(value)).width > max &&
            size > 12
        ) {
            size--;

            c.font =
                weight + " " + size +
                "px Arial, sans-serif";
        }

        c.fillText(String(value), x, y, max);
    }

    // ძირითადი ფონი

    function createBase(mountains) {

        const canvas = document.createElement("canvas");

        canvas.width = W;
        canvas.height = H;

        const c = canvas.getContext("2d");

        const sky = c.createLinearGradient(0, 0, W, H);

        sky.addColorStop(0, "#041322");
        sky.addColorStop(1, "#153e60");

        c.fillStyle = sky;
        c.fillRect(0, 0, W, H);

        // კავკასიონის მთები

        c.save();

        c.beginPath();
        c.rect(0, 370, W, 387);
        c.clip();

        const scale = Math.max(
            W / mountains.width,
            387 / mountains.height
        );

        c.drawImage(
            mountains,
            (W - mountains.width * scale) / 2,
            H - mountains.height * scale,
            mountains.width * scale,
            mountains.height * scale
        );

        c.restore();

        // მთებისა და ფონის შერწყმა

        const fade =
            c.createLinearGradient(0, 340, 0, H);

        fade.addColorStop(0, "#071d30");
        fade.addColorStop(0.4, "rgba(7,29,48,.08)");
        fade.addColorStop(1, "rgba(3,15,27,.66)");

        c.fillStyle = fade;

        c.fillRect(0, 340, W, H - 340);

        // ტოპოგრაფიული ხაზები

        c.strokeStyle = "rgba(53,191,232,.35)";
        c.lineWidth = 1.5;

        for (let i = 0; i < 9; i++) {

            c.beginPath();

            for (let x = 750; x <= W; x += 5) {

                const y =
                    i * 20 +
                    30 * Math.sin(x / 74 + i * .31) +
                    .20 * (x - 900);

                if (x === 750) {
                    c.moveTo(x, y);
                } else {
                    c.lineTo(x, y);
                }
            }

            c.stroke();
        }

        // ოქროსფერი ჩარჩო

        c.strokeStyle = GOLD;
        c.lineWidth = 3;

        rounded(c, 13, 13, W - 26, H - 26, 32);

        c.stroke();

        return { canvas, c };
    }

    // ფედერაციის ორიგინალი ლოგო

    function drawLogo(c, img, x, y, w, h) {

        rounded(c, x, y, w, h, 16);

        c.fillStyle = "#ffffff";
        c.fill();

        c.drawImage(
            img,
            img.width * .21,
            img.height * .26,
            img.width * .58,
            img.height * .40,
            x + 10,
            y + 12,
            w - 20,
            h - 24
        );
    }

    // ოქროსფერი პარაპლანი

    function drawParaglider(c) {

        c.save();
        c.translate(818, 207);

        const gold =
            c.createLinearGradient(0, 0, 0, 120);

        gold.addColorStop(0, "#fff1b9");
        gold.addColorStop(.55, "#d3a13b");
        gold.addColorStop(1, "#93631b");

        c.beginPath();

        c.moveTo(0, 95);

        c.bezierCurveTo(
            30, -40,
            250, -40,
            310, 36
        );

        c.quadraticCurveTo(
            326, 67,
            303, 86
        );

        c.quadraticCurveTo(
            157, 17,
            0, 95
        );

        c.fillStyle = gold;
        c.fill();

        c.strokeStyle = GOLD;
        c.lineWidth = 2;
        c.stroke();

        // სტროპები

        c.strokeStyle = "rgba(255,235,174,.72)";

        for (let i = 0; i <= 8; i++) {

            const x = i * 38;

            const y =
                95 - 69 * Math.sin(Math.PI * i / 9);

            c.beginPath();

            c.moveTo(x, y);
            c.lineTo(150, 245);

            c.stroke();
        }

        // პილოტი

        c.fillStyle = GOLD;

        c.beginPath();
        c.arc(150, 245, 8, 0, Math.PI * 2);
        c.fill();

        c.beginPath();

        c.ellipse(
            156, 264,
            10, 19,
            -.6, 0, Math.PI * 2
        );

        c.fill();

        c.restore();
    }

    // მონაცემების ველები

    function drawRow(c, title, value, y) {

        label(
            c, title,
            56, y, 22,
            GOLD, 250
        );

        label(
            c, value || "—",
            330, y, 29,
            "#ffffff", 435, 700
        );

        c.strokeStyle = "rgba(240,206,121,.6)";
        c.lineWidth = 1;

        c.beginPath();

        c.moveTo(56, y + 15);
        c.lineTo(765, y + 15);

        c.stroke();
    }

    // QR კოდის გენერაცია

    async function createQR() {

        const host = document.createElement("div");

        host.style.cssText =
            "position:fixed;left:-10000px;top:0";

        document.body.appendChild(host);

        try {

            new QRCode(host, {
                text: CONTACT,
                width: 216,
                height: 216,
                correctLevel: QRCode.CorrectLevel.M
            });

            const qr = host.querySelector("canvas");

            if (!qr) {
                throw new Error("QR unavailable");
            }

            const copy =
                document.createElement("canvas");

            copy.width = 216;
            copy.height = 216;

            copy.getContext("2d").drawImage(qr, 0, 0);

            return copy;

        } finally {
            host.remove();
        }
    }

    // =====================================
    // ბარათის წინა მხარე
    // =====================================

    function createFront(pilot, mountains, emblem) {

        const { canvas, c } = createBase(mountains);

        drawLogo(c, emblem, 48, 48, 192, 144);

        label(
            c, "PARAGLIDING",
            270, 92, 43,
            GOLD, 860, 700
        );

        label(
            c, "PILOT LICENCE",
            270, 146, 43,
            GOLD, 860, 700
        );

        drawParaglider(c);

        drawRow(
            c,
            "NAME / SURNAME",
            getPilotName(pilot),
            245
        );

        drawRow(
            c,
            "LICENCE NO.",
            getLicense(pilot),
            305
        );

        drawRow(
            c,
            "RATING",
            getCategory(pilot),
            365
        );

        const issued =
            pilot.issueDate ||
            pilot.issue_date ||
            pilot.issuedAt ||
            "";

        drawRow(
            c,
            "ISSUED",
            issued ? formatDate(issued) : "—",
            425
        );

        drawRow(
            c,
            "VALID UNTIL",
            formatDate(getExpirationDate(pilot)),
            485
        );

        label(
            c,
            "GEORGIAN PARAGLIDING FEDERATION",
            56, 700, 24,
            GOLD, 1080
        );

        return canvas;
    }

    // =====================================
    // ბარათის უკანა მხარე
    // =====================================

    function createBack(mountains, emblem, qr) {

        const { canvas, c } = createBase(mountains);

        label(
            c,
            "GEORGIAN PARAGLIDING FEDERATION",
            55, 92, 40,
            GOLD, 1090, 700
        );

        c.strokeStyle = GOLD;
        c.lineWidth = 3;

        c.beginPath();

        c.moveTo(55, 123);
        c.lineTo(1145, 123);

        c.stroke();

        drawLogo(
            c, emblem,
            55, 180,
            218, 165
        );

        label(
            c,
            "Pilot licence registry",
            310, 218, 33,
            "#ffffff", 510, 700
        );

        label(
            c,
            "For licence information, contact",
            310, 264, 22,
            "#ffffff", 510
        );

        label(
            c,
            "the federation using the QR code.",
            310, 301, 22,
            "#ffffff", 510
        );

        label(
            c,
            "paraglidingfederation.ge",
            310, 352, 24,
            GOLD, 510
        );

        // QR კოდის თეთრი ჩარჩო

        c.fillStyle = "#ffffff";

        rounded(c, 853, 166, 282, 282, 14);

        c.fill();

        c.imageSmoothingEnabled = false;

        c.drawImage(
            qr,
            886, 199,
            216, 216
        );

        c.imageSmoothingEnabled = true;

        label(
            c,
            "SCAN FOR CONTACTS",
            850, 482, 21,
            GOLD, 290, 700
        );

        label(
            c,
            "GEORGIAN PARAGLIDING FEDERATION",
            56, 700, 24,
            GOLD, 1080
        );

        return canvas;
    }

    // =====================================
    // ორმხრივი PDF-ის ჩამოტვირთვა
    // =====================================

    downloadLicenseCard = async function(pilot) {

        if (busy) return;

        // მხოლოდ მოქმედი ლიცენზიებისთვის

        if (
            getStatus(pilot).className !== "active" ||
            !getLicense(pilot) ||
            !getPilotName(pilot)
        ) {

            alert(
                "ბარათის ჩამოტვირთვა შესაძლებელია " +
                "მხოლოდ მოქმედი ლიცენზიის " +
                "სრული ჩანაწერისთვის."
            );

            return;
        }

        busy = true;

        try {

            if (!window.jspdf || !window.QRCode) {

                throw new Error("PDF/QR library missing");
            }

            const [mountains, emblem, qr] =
                await Promise.all([

                    loadImage(
                        "./images/gpf-mountains.jpg"
                    ),

                    loadImage(
                        "./images/logo.jpg"
                    ),

                    createQR()
                ]);

            if (document.fonts) {
                await document.fonts.ready;
            }

            const front =
                createFront(
                    pilot, mountains, emblem
                );

            const back =
                createBack(
                    mountains, emblem, qr
                );

            // პირადობის მოწმობის ზომა

            const pdf = new window.jspdf.jsPDF({

                orientation: "landscape",

                unit: "mm",

                format: [85.60, 53.98],

                compress: true
            });

            // წინა მხარე

            pdf.addImage(
                front.toDataURL("image/png"),
                "PNG",
                0, 0,
                85.60, 53.98
            );

            // უკანა მხარე

            pdf.addPage(
                [85.60, 53.98],
                "landscape"
            );

            pdf.addImage(
                back.toDataURL("image/png"),
                "PNG",
                0, 0,
                85.60, 53.98
            );

            pdf.link(60, 10, 22, 25, {
                url: CONTACT
            });

            const licenceNumber =
                String(getLicense(pilot))
                    .replace(/[^\p{L}\p{N}-]/gu, "_");

            pdf.save(
                "GPF_Licence_" +
                licenceNumber +
                ".pdf"
            );

        } catch (error) {

            console.error(error);

            alert(
                "PDF ვერ შეიქმნა. " +
                "შეამოწმეთ ფოტოები და ინტერნეტკავშირი."
            );

        } finally {

            busy = false;
        }
    };

})();
