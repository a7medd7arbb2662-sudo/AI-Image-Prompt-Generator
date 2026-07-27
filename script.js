// ======================================
// AI Prompt Generator
// Made by Ahmed Harb
// ======================================

let prompts = [];
let filteredPrompts = [];

const container = document.getElementById("promptContainer");
const searchInput = document.getElementById("searchInput");
const categories = document.querySelectorAll(".category");

const promptCount = document.getElementById("promptCount");
const favoriteCount = document.getElementById("favoriteCount");

const themeBtn = document.getElementById("themeBtn");
const scrollTopBtn = document.getElementById("scrollTop");

// ===============================
// Load JSON
// ===============================

async function loadPrompts(){

    try{

        const response = await fetch("prompts.json");

        prompts = await response.json();

        filteredPrompts = prompts;

        updateStats();

        renderPrompts();

    }

    catch(error){

        console.error(error);

    }

}

loadPrompts();

// ===============================
// Render Cards
// ===============================

function renderPrompts(){

    container.innerHTML = "";

    filteredPrompts.forEach(prompt=>{

        const card = document.createElement("div");

        card.className="prompt-card";

        card.innerHTML=`

            <div class="card-top">

                <span class="badge">${prompt.category}</span>

                <button
                    class="favorite"
                    onclick="toggleFavorite('${prompt.id}')">

                    ❤️

                </button>

            </div>

            <div class="prompt-text">

                ${prompt.prompt}

            </div>

            <div class="card-buttons">

                <button
                    class="copy-btn"
                    onclick="copyPrompt(\`${prompt.prompt}\`)">

                    📋 Copy

                </button>

                <button
                    class="export-btn"
                    onclick="downloadPrompt(\`${prompt.prompt}\`)">

                    ⬇ Export

                </button>

            </div>

        `;

        container.appendChild(card);

    });

}

// ===============================
// Search
// ===============================

searchInput.addEventListener("keyup",()=>{

    const value = searchInput.value.toLowerCase();

    filteredPrompts = prompts.filter(prompt=>{

        return (

            prompt.prompt.toLowerCase().includes(value)

            ||

            prompt.category.toLowerCase().includes(value)

        );

    });

    renderPrompts();

});

// ===============================
// Categories
// ===============================

categories.forEach(button=>{

    button.addEventListener("click",()=>{

        categories.forEach(btn=>{

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const category = button.dataset.category;

        if(category==="All"){

            filteredPrompts=prompts;

        }

        else{

            filteredPrompts=prompts.filter(prompt=>{

                return prompt.category===category;

            });

        }

        renderPrompts();

    });

});

// ===============================
// Copy
// ===============================

function copyPrompt(text){

    navigator.clipboard.writeText(text);

    showToast("Prompt copied!");

}

// ===============================
// Export TXT
// ===============================

function downloadPrompt(text){

    const file = new Blob([text],{

        type:"text/plain"

    });

    const a = document.createElement("a");

    a.href = URL.createObjectURL(file);

    a.download = "AI Prompt.txt";

    a.click();

}
// ======================================
// Favorites
// ======================================

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

updateFavoriteCounter();

function toggleFavorite(id){

    const index = favorites.indexOf(id);

    if(index === -1){

        favorites.push(id);

        showToast("❤️ Added to Favorites");

    }else{

        favorites.splice(index,1);

        showToast("❌ Removed from Favorites");

    }

    localStorage.setItem("favorites",JSON.stringify(favorites));

    updateFavoriteCounter();

    updateFavoriteIcons();

}

function updateFavoriteIcons(){

    document.querySelectorAll(".favorite").forEach((btn,index)=>{

        const prompt = filteredPrompts[index];

        if(!prompt) return;

        if(favorites.includes(prompt.id)){

            btn.classList.add("active");

        }else{

            btn.classList.remove("active");

        }

    });

}

function updateFavoriteCounter(){

    favoriteCount.textContent = favorites.length;

}

// ======================================
// Statistics
// ======================================

function updateStats(){

    promptCount.textContent = prompts.length;

    updateFavoriteCounter();

}

// ======================================
// Dark Mode
// ======================================

const savedTheme = localStorage.getItem("theme");

if(savedTheme==="light"){

    document.body.classList.add("light");

    themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

}

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){

        localStorage.setItem("theme","light");

        themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

    }else{

        localStorage.setItem("theme","dark");

        themeBtn.innerHTML='<i class="fa-solid fa-moon"></i>';

    }

});

// ======================================
// Toast Notification
// ======================================

function showToast(message){

    const toast=document.createElement("div");

    toast.className="toast";

    toast.innerHTML=message;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },100);

    setTimeout(()=>{

        toast.classList.remove("show");

        setTimeout(()=>{

            toast.remove();

        },300);

    },2200);

}

// ======================================
// Scroll To Top
// ======================================

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        scrollTopBtn.style.display="block";

    }else{

        scrollTopBtn.style.display="none";

    }

});

scrollTopBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ======================================
// Random Prompt
// ======================================

function randomPrompt(){

    const random = prompts[Math.floor(Math.random()*prompts.length)];

    if(!random) return;

    copyPrompt(random.prompt);

}

// ======================================
// Keyboard Shortcuts
// ======================================

document.addEventListener("keydown",(e)=>{

    if(e.ctrlKey && e.key==="k"){

        e.preventDefault();

        searchInput.focus();

    }

    if(e.ctrlKey && e.key==="r"){

        e.preventDefault();

        randomPrompt();

    }

});

// ======================================
// Update Favorites after Rendering
// ======================================

const oldRender = renderPrompts;

renderPrompts = function(){

    oldRender();

    updateFavoriteIcons();

}

// ======================================
// Finished Loading
// ======================================

console.log("AI Prompt Generator");
console.log("Made by Ahmed Harb");