
/* GPF — Animated Paragliding Landscape */

(() => {

    "use strict";

    if (document.querySelector(".gpf-world")) return;

    const world = document.createElement("div");

    world.className = "gpf-world";
    world.setAttribute("aria-hidden", "true");

    const pilots = [
        [180,190,.30,"OZONE","#f6b648","flight-dive",11,-3,false,true],
        [975,470,.49,"NIVIUK","#ed775e","gpf-thermal",26,-9,true,false],
        [1180,520,.31,"NOVA","#f1eee5","gpf-thermal-alt",33,-12,false,false],
        [820,320,.60,"GIN","#f5b83f","flight-pass",10,-5,true,true],
        [1080,195,.40,"ADVANCE","#78cbdc","gpf-drift-c",23,-7,false,false],
        [1360,300,.68,"SKYWALK","#ef8067","flight-glide",23,-16,true,false],
        [260,460,.28,"BGD","#b6d677","flight-dive",17,-11,false,false],
        [570,450,.33,"DUDEK","#c4a3df","flight-circle",21,-15,false,false],
        [940,535,.46,"OZONE","#f0eee6","flight-eight",14,-6,true,false],
        [1230,490,.90,"NIVIUK","#f7bc42","gpf-thermal",23,-13,false,true],
        [1480,170,.24,"GIN","#f1eee5","flight-zigzag",22,-18,false,false],
        [1450,640,.52,"ADVANCE","#6ac7d9","gpf-drift-c",29,-8,false,false]
    ];

    const flyingPilots = pilots.map((pilot, index) => {

        const [
            x, y, scale, brand, color,
            flight, duration, delay, tandem, vario
        ] = pilot;

        return `
            <g transform="translate(${x} ${y}) scale(${scale})">

                <g
                    class="flying-wing"
                    ${vario ? 'data-vario="true"' : ""}
                    style="
                        --flight:${flight};
                        --duration:${duration}s;
                        --delay:${delay}s;
                        --direction:${index % 3 === 0 ? "reverse" : "normal"};
                        color:${color};
                    "
                >

                    <use href="#${tandem ? "flight-tandem" : "flight-paraglider"}"/>

                    <text class="gpf-wing-brand" x="0" y="-20">
                        ${brand}
                    </text>

                </g>

            </g>
        `;

    }).join("");

    world.innerHTML = `

        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1600 1000"
            preserveAspectRatio="xMidYMid slice"
            focusable="false"
        >

            <defs>

                <linearGradient id="flight-sky" x2="0" y2="1">

                    <stop offset="0%" stop-color="#527fae"/>
                    <stop offset="55%" stop-color="#a9cce4"/>
                    <stop offset="100%" stop-color="#f1dfcd"/>

                </linearGradient>

                <!-- Paraglider canopy -->

                <g id="flight-canopy">

                    <path
                        d="M-85 5 C-76-62 76-62 85 5 L62 17 C38-18-38-18-62 17 Z"
                        fill="currentColor"
                        stroke="#17354e"
                        stroke-width="1.5"
                    />

                    <path
                        d="M-76-7 Q0-66 76-7 L62 17 Q0-18-62 17 Z"
                        fill="#ffffff"
                        opacity=".12"
                    />

                    <path
                        d="M-62-23 L-62 17 M-40-38 L-38 0 M-14-45 L-13-10 M14-45 L13-10 M40-38 L38 0 M62-23 L62 17"
                        fill="none"
                        stroke="#ffffff"
                        stroke-opacity=".65"
                        stroke-width="1.6"
                    />

                </g>

                <!-- Pilot silhouette -->

                <g id="flight-seat">

                    <circle
                        cx="0"
                        cy="102"
                        r="7.1"
                        fill="#eeb67b"
                        stroke="#17344b"
                        stroke-width="1.3"
                    />

                    <path
                        d="M-6 111 Q-15 128 0 137 L17 133 L12 123 L5 111 Z"
                        fill="#19334b"
                    />

                    <path
                        d="M-3 115 L-16 99 M4 115 L17 99 M5 134 L21 145 L33 143"
                        fill="none"
                        stroke="#19334b"
                        stroke-width="5"
                        stroke-linecap="round"
                    />

                </g>

                <!-- Solo paraglider -->

                <g id="flight-paraglider">

                    <use href="#flight-canopy"/>

                    <path
                        d="M-82 6 L-5 103 M-60 15 L-4 103 M-36-1 L-3 103 M36-1 L3 103 M60 15 L4 103 M82 6 L5 103"
                        fill="none"
                        stroke="#243e53"
                        stroke-width="1"
                    />

                    <use href="#flight-seat"/>

                </g>

                <!-- Tandem paraglider -->

                <g id="flight-tandem">

                    <use
                        href="#flight-canopy"
                        transform="scale(1.19 1.08)"
                    />

                    <path
                        d="M-99 5 L-10 105 M-76 15 L-10 105 M-45-1 L-7 100 M45-1 L9 100 M76 15 L10 105 M99 5 L13 105"
                        fill="none"
                        stroke="#243e53"
                        stroke-width="1.2"
                    />

                    <use
                        href="#flight-seat"
                        transform="translate(-9 2)"
                    />

                    <use
                        href="#flight-seat"
                        transform="translate(9 10)"
                    />

                    <path
                        d="M-8 124 Q7 130 21 137"
                        fill="none"
                        stroke="#263e54"
                        stroke-width="5"
                        stroke-linecap="round"
                    />

                </g>

                <!-- Running pilot -->

                <g id="flight-runner">

                    <circle
                        cy="-26"
                        r="6.5"
                        fill="#eeb67b"
                        stroke="#17344b"
                        stroke-width="1.3"
                    />

                    <path
                        d="M-5-17 Q-11-6 -4 7 L7 5 4-18 Z"
                        fill="#19334b"
                    />

                    <path
                        d="M-3-13 L-13-23 M4-13 L13-21"
                        fill="none"
                        stroke="#19334b"
                        stroke-width="4"
                        stroke-linecap="round"
                    />

                    <g class="gpf-run-leg">

                        <path
                            d="M-3 5 L-8 19 L-15 27"
                            fill="none"
                            stroke="#19334b"
                            stroke-width="4"
                            stroke-linecap="round"
                        />

                    </g>

                    <g class="gpf-run-leg gpf-run-leg-alt">

                        <path
                            d="M4 5 L10 19 L17 25"
                            fill="none"
                            stroke="#19334b"
                            stroke-width="4"
                            stroke-linecap="round"
                        />

                    </g>

                </g>

            </defs>

            <!-- Mountain background -->

            <rect
                width="1600"
                height="1000"
                fill="url(#flight-sky)"
            />

            <image
                href="/images/gpf-mountains.jpg"
                x="0"
                y="0"
                width="1600"
                height="1000"
                preserveAspectRatio="xMidYMid slice"
            />

            <!-- Flying solo and tandem pilots -->

            ${flyingPilots}

            <!-- Tandem takeoff -->

            <g class="gpf-launch" style="color:#efad3b">

                <g class="gpf-launch-running">

                    <use
                        href="#flight-canopy"
                        transform="translate(0 -128) scale(1.19 1.08)"
                    />

                    <text class="gpf-wing-brand" x="0" y="-148">
                        OZONE
                    </text>

                    <path
                        d="M-98-123 L-11-22 M-72-114 L-9-20 M72-114 L14-20 M98-123 L15-22"
                        fill="none"
                        stroke="#243e53"
                        stroke-width="1.2"
                    />

                    <use
                        href="#flight-runner"
                        transform="translate(-10 0)"
                    />

                    <use
                        href="#flight-runner"
                        transform="translate(12 4)"
                    />

                </g>

                <g class="gpf-launch-airborne">

                    <use
                        href="#flight-tandem"
                        transform="translate(0 -128)"
                    />

                    <text class="gpf-wing-brand" x="0" y="-148">
                        OZONE
                    </text>

                </g>

            </g>

            <!-- Landing pilot -->

            <g class="gpf-landing" style="color:#e57258">

                <g class="gpf-land-air">

                    <use
                        href="#flight-paraglider"
                        transform="translate(0 -128)"
                    />

                    <text class="gpf-wing-brand" x="0" y="-148">
                        GIN
                    </text>

                </g>

                <g class="gpf-land-ground">

                    <use
                        href="#flight-canopy"
                        transform="translate(-32 -72) rotate(-30) scale(.82)"
                    />

                    <text class="gpf-wing-brand" x="-35" y="-92">
                        GIN
                    </text>

                    <path
                        d="M-100-65 L-10-22 M37-55 L10-22"
                        fill="none"
                        stroke="#243e53"
                        stroke-width="1.1"
                    />

                    <use href="#flight-runner"/>

                </g>

            </g>

        </svg>

    `;

    document.body.classList.add("gpf-world-enabled");

    document.body.prepend(world);

})();
