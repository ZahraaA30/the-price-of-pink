
// ==========================================
// THE PRICE OF PINK
// PRODUCT DATA
// Prices are listed as [Pink, Other Color]
// null means comparison unavailable
// ==========================================

const products = [
    {
        name: "Water Bottles",
        slug: "water-bottles",
        sample: "Original",
        prices: {
            "Martin's": [8.99, 3.49],
            "Target": [10.99, 10.99],
            "Walmart": [4.98, 5.86],
            "Amazon": [8.99, 8.99]
        }
    },
    {
        name: "Gloves",
        slug: "gloves",
        sample: "Original",
        prices: {
            "Martin's": [22.99, 18.99],
            "Target": [15.00, 15.00],
            "Walmart": [12.99, 12.99],
            "Amazon": [14.99, 14.99]
        }
    },
    {
        name: "Beanies",
        slug: "beanies",
        sample: "Original",
        prices: {
            "Martin's": [19.99, 18.99],
            "Target": [6.00, 6.00],
            "Walmart": [6.97, 6.97],
            "Amazon": [6.99, 4.99]
        }
    },
    {
        name: "Calcium",
        slug: "calcium",
        sample: "Original",
        prices: {
            "Martin's": [10.99, 10.49],
            "Target": [8.59, 8.59],
            "Walmart": [8.94, 7.88],
            "Amazon": [16.79, 15.99]
        }
    },
    {
        name: "Cup Sleeves",
        slug: "cup-sleeves",
        sample: "Original",
        prices: {
            "Martin's": [9.99, 7.99],
            "Target": null,
            "Walmart": [6.98, 6.98],
            "Amazon": [16.99, 16.99]
        }
    },
    {
        name: "Body Wash",
        slug: "body-wash",
        sample: "Original",
        prices: {
            "Martin's": [12.69, 11.29],
            "Target": [8.99, 8.99],
            "Walmart": [9.97, 9.97],
            "Amazon": [5.95, 5.58]
        }
    },
    {
        name: "Sponges",
        slug: "sponges",
        sample: "Original",
        prices: {
            "Martin's": [4.59, 4.49],
            "Target": [3.89, 3.89],
            "Walmart": null,
            "Amazon": [9.99, 7.49]
        }
    },
    {
        name: "Chargers",
        slug: "chargers",
        sample: "Original",
        prices: {
            "Martin's": [17.99, 15.99],
            "Target": [19.99, 19.99],
            "Walmart": [11.00, 10.00],
            "Amazon": [9.99, 8.99]
        }
    },
    {
        name: "Hairbrush",
        slug: "hairbrush",
        sample: "Second",
        prices: {
            "Martin's": [3.59, 3.59],
            "Target": null,
            "Walmart": [3.94, 3.94],
            "Amazon": [4.49, 4.49]
        }
    },
    {
        name: "Toothbrush",
        slug: "toothbrush",
        sample: "Second",
        prices: {
            "Martin's": [1.29, 1.29],
            "Target": [2.99, 2.99],
            "Walmart": [5.97, 5.97],
            "Amazon": [5.38, 5.38]
        }
    },
    {
        name: "Spatula",
        slug: "spatula",
        sample: "Second",
        prices: {
            "Martin's": [4.99, 4.99],
            "Target": [5.80, 5.80],
            "Walmart": null,
            "Amazon": [2.31, 2.31]
        }
    },
    {
        name: "Scissors",
        slug: "scissors",
        sample: "Second",
        prices: {
            "Martin's": [4.49, 4.49],
            "Target": [4.49, 4.49],
            "Walmart": [5.29, 5.29],
            "Amazon": [4.28, 4.28]
        }
    },
    {
        name: "Razors",
        slug: "razors",
        sample: "Second",
        prices: {
            "Martin's": [2.19, 2.19],
            "Target": [1.75, 1.75],
            "Walmart": [1.74, 1.74],
            "Amazon": [2.19, 1.74]
        }
    }
];


// ==========================================
// GENERAL SETTINGS
// ==========================================

const $ = id => document.getElementById(id);

const stores = [
    "Martin's",
    "Target",
    "Walmart",
    "Amazon"
];

const money = n =>
    new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(n);

const pct = n =>
    `${n > 0 ? '+' : ''}${n.toFixed(2)}%`;

const selected = products.map(() => true);

const cart = [];

let store = stores[0];
let sample = 'Combined';
let analysisStore = 'All retailers';

const options = list =>
    list.map(v => `<option>${v}</option>`).join('');

const difference = pair =>
    (pair[0] - pair[1]) / pair[1] * 100;


// ==========================================
// RETAILER SELECTOR
// ==========================================

$('products').insertAdjacentHTML(
    'beforebegin',
    `
    <div class="store-controls">

        <label for="storeSelect">
            Shop by retailer
        </label>

        <select id="storeSelect">
            ${options(stores)}
        </select>

    </div>
    `
);

$('storeSelect').onchange = e => {
    store = e.target.value;
    renderProducts();
};


// ==========================================
// RESEARCH FILTERS
// ==========================================

$('chart').insertAdjacentHTML(
    'beforebegin',
    `
    <div class="store-controls">

        <label for="sampleSelect">
            Research sample
        </label>

        <select id="sampleSelect">
            ${options([
                'Combined',
                'Original',
                'Second'
            ])}
        </select>

        <label for="analysisStore">
            Retailer
        </label>

        <select id="analysisStore">
            ${options([
                'All retailers',
                ...stores
            ])}
        </select>

    </div>

    <div id="summaryMetrics"
         class="summary-metrics">
    </div>
    `
);

$('sampleSelect').onchange = e => {
    sample = e.target.value;
    renderChart();
};

$('analysisStore').onchange = e => {
    analysisStore = e.target.value;
    renderChart();
};


// ==========================================
// PRODUCT DISPLAY
// ==========================================

function renderProducts(focusIndex = null) {

    $('products').innerHTML = products.map((p, i) => {

        const pair = p.prices[store];

        const pink = selected[i];

        const color = pink
            ? 'Pink'
            : (
                p.sample === 'Second'
                ? 'Black'
                : 'Other color'
            );

        const image =
            `images/${p.slug}-${pink ? 'pink' : 'other'}.jpg`;

        return `

        <article class="product">

            <div class="picture"
                 style="--placeholder:${pink ? '#F2DCE3' : '#E5E2DF'}">

                <span class="photo-placeholder">

                    ${p.name}

                    <br>

                    <small>Photo coming soon</small>

                </span>

                <img
                    src="${image}"
                    alt="${p.name} — ${color}"
                    onerror="this.hidden=true"
                    onload="this.previousElementSibling.hidden=true"
                >

            </div>

            <p class="eyebrow">
                ${store} · ${p.sample} sample
            </p>

            <h3>${p.name}</h3>

            <div class="price">
                ${pair ? money(pair[pink ? 0 : 1]) : 'N/A'}
            </div>

            <div>
                Color: ${color}
            </div>

            <div class="swatches">

                <button
                    class="swatch"
                    style="background:#D783A4"
                    aria-label="Pink ${p.name}"
                    aria-pressed="${pink}"
                    data-color="pink"
                    data-i="${i}">
                </button>

                <button
                    class="swatch"
                    style="background:#44434a"
                    aria-label="Other color ${p.name}"
                    aria-pressed="${!pink}"
                    data-color="other"
                    data-i="${i}">
                </button>

            </div>

            <button
                class="button"
                data-add="${i}"
                ${pair ? '' : 'disabled'}>

                ${pair
                    ? 'Add to bag'
                    : 'Unavailable comparison'}

            </button>

        </article>

        `;

    }).join('');

    if (focusIndex !== null) {

        $('products')
            .querySelector(
                `[data-i="${focusIndex}"][aria-pressed="true"]`
            )
            ?.focus();

    }
}


// ==========================================
// COLOR SELECTION AND ADD TO BAG
// ==========================================

$('products').addEventListener('click', e => {

    const b = e.target.closest('button');

    if (!b) return;

    if (b.dataset.color) {

        const i = +b.dataset.i;

        selected[i] =
            b.dataset.color === 'pink';

        renderProducts(i);

    } else if (b.dataset.add !== undefined) {

        const i = +b.dataset.add;

        const pair = products[i].prices[store];

        if (!pair) return;

        cart.push({
            i,
            store,
            pink: selected[i],
            pair: [...pair]
        });

        renderBag();

        $('bag').showModal();

    }

});


// ==========================================
// SHOPPING BAG TOTALS
// ==========================================

function totals() {

    return {

        total: cart.reduce(
            (s, v) =>
                s + v.pair[v.pink ? 0 : 1],
            0
        ),

        base: cart.reduce(
            (s, v) =>
                s + v.pair[1],
            0
        )

    };

}


// ==========================================
// SHOPPING BAG DISPLAY
// ==========================================

function renderBag() {

    $('count').textContent = cart.length;

    $('items').innerHTML = cart.length

        ? cart.map((v, j) => `

        <div class="item">

            <span>

                ${products[v.i].name}

                ·

                ${v.pink
                    ? 'Pink'
                    : products[v.i].sample === 'Second'
                    ? 'Black'
                    : 'Other color'}

                <br>

                <small>${v.store}</small>

            </span>

            <strong>
                ${money(v.pair[v.pink ? 0 : 1])}
            </strong>

            <button
                data-remove="${j}"
                aria-label="Remove item">

                ✕

            </button>

        </div>

        `).join('')

        : '<p>Your bag is empty.</p>';

    $('totals').innerHTML = `

        <p>

            <strong>
                Subtotal: ${money(totals().total)}
            </strong>

        </p>

    `;

    $('checkout').disabled = !cart.length;

    $('reveal').innerHTML = '';

}


// ==========================================
// REMOVE ITEMS AND OPEN/CLOSE BAG
// ==========================================

$('items').addEventListener('click', e => {

    const b = e.target.closest('[data-remove]');

    if (b) {

        cart.splice(+b.dataset.remove, 1);

        renderBag();

    }

});

$('bagButton').onclick = () => {

    renderBag();

    $('bag').showModal();

};

$('closeBag').onclick = () => {

    $('bag').close();

};


// ==========================================
// INTERACTIVE CHECKOUT REVEAL
// ==========================================

$('checkout').onclick = () => {

    if (!cart.length) return;

    const { total, base } = totals();

    const diff = total - base;

    $('reveal').innerHTML = `

        <h3>Your choices, revealed.</h3>

        <p>

            Simulated shopping bag:

            <strong>${money(total)}</strong>

            <br>

            Same items and retailers,
            all comparison colors:

            <strong>${money(base)}</strong>

        </p>

        <p>

            <strong>

                ${money(Math.abs(diff))}

                ${diff > 0
                    ? 'extra'
                    : diff < 0
                    ? 'saved'
                    : 'difference'}

                (${pct(diff / base * 100)})

            </strong>

        </p>

        <p>

            Based on collected advertised prices.
            This comparison does not establish why
            prices differ. No payment is collected.

        </p>

    `;

};


// ==========================================
// RESEARCH DATA FILTERING
// ==========================================

function observations(group, retailer) {

    return products.flatMap(p =>

        group === 'Combined' || p.sample === group

        ? stores.filter(s =>

            (
                retailer === 'All retailers'
                || s === retailer
            )

            && p.prices[s]

        ).map(s => ({

            name: p.name,

            store: s,

            value: difference(p.prices[s])

        }))

        : []

    );

}


// ==========================================
// STATISTICAL CALCULATIONS
// ==========================================

function metrics(rows) {

    const v = rows.map(r => r.value)
                  .sort((a, b) => a - b);

    const n = v.length;

    if (!n) {

        return {
            n: 0,
            mean: 0,
            median: 0,
            sd: 0,
            more: 0,
            equal: 0,
            less: 0
        };

    }

    const mean =
        v.reduce((a, b) => a + b, 0) / n;

    const median =

        (
            v[Math.floor((n - 1) / 2)]
            +
            v[Math.floor(n / 2)]
        ) / 2;

    const sd = n > 1

        ? Math.sqrt(

            v.reduce(
                (a, b) => a + (b - mean) ** 2,
                0
            )

            / (n - 1)

        )

        : 0;

    return {

        n,

        mean,

        median,

        sd,

        more: v.filter(x => x > 0).length,

        equal: v.filter(x => x === 0).length,

        less: v.filter(x => x < 0).length

    };

}


// ==========================================
// RESEARCH DASHBOARD AND GRAPHS
// ==========================================

function renderChart() {

    const rows =
        observations(sample, analysisStore);

    const m = metrics(rows);

    const tiles = [

        ['Comparisons', m.n],

        ['Mean premium', pct(m.mean)],

        ['Median premium', pct(m.median)],

        [
            'Sample standard deviation',
            m.n > 1
                ? m.sd.toFixed(2) + ' pp'
                : 'N/A'
        ],

        [
            'Pink costs more',
            m.n
                ? (100 * m.more / m.n).toFixed(2) + '%'
                : 'N/A'
        ],

        [
            'Same / less expensive',
            `${m.equal} / ${m.less}`
        ]

    ];

    $('summaryMetrics').innerHTML =

        tiles.map(([label, value]) => `

            <div>

                <small>${label}</small>

                <strong>${value}</strong>

            </div>

        `).join('');

    const max = Math.max(

        1,

        ...rows.map(r => Math.abs(r.value))

    );

    $('chart').innerHTML = rows.map(r => {

        const w = Math.abs(r.value) / max * 50;

        return `

            <div class="barrow">

                <span>

                    ${r.name}

                    <br>

                    <small>${r.store}</small>

                </span>

                <div class="track">

                    <div class="bar"

                         style="
                            left:${r.value < 0 ? 50 - w : 50}%;
                            width:${w}%;
                         ">

                    </div>

                </div>

                <strong>

                    ${pct(r.value)}

                </strong>

            </div>

        `;

    }).join('');

    $('stats').textContent =

        `Pink costs more in ${m.more} of
        ${m.n} available comparisons, the same
        in ${m.equal}, and less in ${m.less}.
        Missing prices are excluded.
        Each available product-retailer pair
        has equal weight.`;

}


// ==========================================
// UPDATE OLD PLACEHOLDER TEXT
// ==========================================

const shopNotice =
    document.querySelector('#shop .notice');

if (shopNotice) {

    shopNotice.textContent =

        'RESEARCH DATA — Advertised prices recorded ' +
        'in the project spreadsheet. N/A means a ' +
        'comparison was unavailable. No real purchases.';

}

const numbersNotice =
    document.querySelector('#numbers .notice');

if (numbersNotice) {

    numbersNotice.textContent =

        'Explore both samples and retailers. These ' +
        'descriptive results do not establish causation ' +
        'or represent all products.';

}

const numbersHeadings =
    document.querySelectorAll('#numbers h3');

numbersHeadings.forEach(h => {

    if (h.textContent === 'Interactive demonstration') {

        h.textContent = 'Explore the collected data';

    }

    if (h.textContent === 'Our proposed methodology') {

        h.textContent = 'Research methodology';

    }

});


// ==========================================
// INITIALIZE WEBSITE
// ==========================================

renderProducts();
renderBag();
renderChart();
// Close shopping bag when clicking outside

document.getElementById("bag").addEventListener("click", function (event) {
    const rect = this.getBoundingClientRect();

    const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

    if (outside) {
        this.close();
    }
});

// RESEARCH NAVIGATION MENU

const researchMenu = document.querySelector(".research-menu");

if (researchMenu) {

    researchMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            researchMenu.open = false;
        });

    });

    document.addEventListener("click", event => {

        if (!researchMenu.contains(event.target)) {
            researchMenu.open = false;
        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            researchMenu.open = false;
        }

    });

}

// PRODUCT SEARCH AND CATEGORY FILTERING

(() => {

    const searchInput =
        document.getElementById("productSearch");

    const categoryButtons =
        document.querySelectorAll(".category-button");

    const productContainer =
        document.getElementById("products");

    const results =
        document.getElementById("productResults");

    if (!searchInput || !productContainer || !results) {
        return;
    }

    const productCategories = {

        "water bottles": "accessories",
        "gloves": "clothing",
        "beanies": "clothing",
        "calcium": "beauty",
        "cup sleeves": "accessories",
        "body wash": "beauty",
        "sponges": "household",
        "chargers": "electronics",
        "hairbrush": "beauty",
        "toothbrush": "beauty",
        "spatula": "household",
        "scissors": "household",
        "razors": "beauty"

    };

    let activeCategory = "all";

    function filterProducts() {

        const searchText =
            searchInput.value.toLowerCase().trim();

        const cards =
            productContainer.querySelectorAll(".product");

        let visibleCount = 0;

        cards.forEach(card => {

            const heading =
                card.querySelector("h2, h3, h4");

            const productName = heading
                ? heading.textContent.toLowerCase().trim()
                : "";

            const category =
                productCategories[productName] || "other";

            const matchesSearch =
                productName.includes(searchText);

            const matchesCategory =
                activeCategory === "all" ||
                category === activeCategory;

            const visible =
                matchesSearch && matchesCategory;

            card.hidden = !visible;

            if (visible) {
                visibleCount++;
            }

        });

        results.textContent = visibleCount === 0
            ? "No matching products found."
            : `Showing ${visibleCount} of ${cards.length} products`;

    }

    searchInput.addEventListener(
        "input",
        filterProducts
    );

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            categoryButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            activeCategory = button.dataset.category;

            filterProducts();

        });

    });

    // Reapply filters when the retailer or color changes.

    const productObserver = new MutationObserver(() => {
        filterProducts();
    });

    productObserver.observe(productContainer, {
        childList: true,
        subtree: true
    });

    filterProducts();

})();
// BACK TO TOP BUTTON

(() => {

    const backToTop =
        document.getElementById("backToTop");

    if (!backToTop) return;

    function updateBackToTop() {

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 600
        );

    }

    window.addEventListener(
        "scroll",
        updateBackToTop,
        { passive: true }
    );

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    updateBackToTop();

})();