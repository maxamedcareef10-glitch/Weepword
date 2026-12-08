
const quote = "When the journey is long, choose suitable shoes, not beautiful ones.";

const translations = {

    so: {
        words: [
            ["Journey", "Safar"],
            ["Long", "Dheer"],
            ["Choose", "Dooro"],
            ["Suitable", "Ku habboon"],
            ["Shoes", "Kabo"],
            ["Beautiful", "Qurux badan"]
        ],

        literal: "Haddii safarkaagu dheer yahay, dooro kabo kugu habboon oo aad ku socon karto, halkii aad ka dooran lahayd kabo qurux badan oo aan raaxo lahayn.",

        deep: "Nolosha, dooro waxa ku anfaca oo ku gaarsiinaya hadafkaaga. Ha ku mashquulin muuqaalka dibadda oo keliya, sababtoo ah waxa quruxda badan mar walba ma aha waxa kuu fiican."
    },

    en: {
        words: [
            ["Journey", "A process or experience"],
            ["Long", "Taking much time or distance"],
            ["Choose", "Select something"],
            ["Suitable", "Right for a purpose"],
            ["Shoes", "Footwear"],
            ["Beautiful", "Pleasing to look at"]
        ],

        literal: "If your journey is long, wear comfortable and suitable shoes that help you walk, rather than choosing shoes that only look beautiful.",

        deep: "In life, prioritize what is useful and helps you reach your goals instead of focusing only on appearances."
    },

    ar: {
        words: [
            ["Journey", "رحلة"],
            ["Long", "طويل"],
            ["Choose", "اختر"],
            ["Suitable", "مناسب"],
            ["Shoes", "أحذية"],
            ["Beautiful", "جميل"]
        ],

        literal: "إذا كانت رحلتك طويلة، فاختر حذاءً مناسباً ومريحاً للمشي بدلاً من اختيار حذاء جميل المظهر فقط.",

        deep: "في الحياة، اختر ما ينفعك ويساعدك على الوصول إلى أهدافك، ولا تركز على المظهر الخارجي فقط."
    },

    fr: {
        words: [
            ["Journey", "Voyage"],
            ["Long", "Long"],
            ["Choose", "Choisir"],
            ["Suitable", "Adapté"],
            ["Shoes", "Chaussures"],
            ["Beautiful", "Beau"]
        ],

        literal: "Si votre voyage est long, choisissez des chaussures adaptées et confortables plutôt que des chaussures simplement belles.",

        deep: "Dans la vie, privilégiez ce qui vous est utile et vous aide à atteindre vos objectifs plutôt que de vous concentrer uniquement sur les apparences."
    }

};


// ELEMENTS

const language = document.getElementById("language");
const words = document.getElementById("words");
const literalMeaning = document.getElementById("literalMeaning");
const deepMeaning = document.getElementById("deepMeaning");
const message = document.getElementById("message");


// TRANSLATION FUNCTION

function showMeaning(lang) {

    const data = translations[lang];

    words.innerHTML = "";

    data.words.forEach(item => {

        const p = document.createElement("p");

        const strong = document.createElement("strong");

        strong.textContent = item[0];

        p.appendChild(strong);

        p.appendChild(document.createTextNode(" = " + item[1]));

        words.appendChild(p);

    });

    literalMeaning.textContent = data.literal;

    deepMeaning.textContent = data.deep;

    document.body.classList.toggle("rtl", lang === "ar");

    document.documentElement.lang = lang;

    message.textContent = "";

}


// LANGUAGE CHANGE

language.addEventListener("change", function () {

    showMeaning(this.value);

});


// COPY BUTTON

document.getElementById("copyBtn").addEventListener("click", async function () {

    try {

        await navigator.clipboard.writeText(quote);

        message.textContent = "✓ Quote copied successfully!";

    } catch (error) {

        message.textContent = "Unable to copy quote.";

    }

});


// SHARE BUTTON

document.getElementById("shareBtn").addEventListener("click", async function () {

    try {

        if (navigator.share) {

            await navigator.share({
                title: "DeepWords Wisdom",
                text: quote,
                url: window.location.href
            });

        } else {

            await navigator.clipboard.writeText(window.location.href);

            message.textContent = "✓ Website link copied!";

        }

    } catch (error) {

        if (error.name !== "AbortError") {

            message.textContent = "Unable to share.";

        }

    }

});


// INITIAL DISPLAY

showMeaning("so");
