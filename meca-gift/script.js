const memories = [
    "فاكره لما كنا في النادي و روحنا اتمشينا و وقفنا عند الحمام يابت و كنا مش عايزين نمشي غير مع بعض",
    "فاكره لما كنتي في سوهاج بتحضري فرح و كنت برخم عليكي شات",
    "فاكره اول مره قولتلك بحبك يا مريم و انا كنت متوتر اوي",
    "فاكره اول مره اتصلتي بيا وانا في الشغل",
    "فاكره لما كنا في الاوضه الصغيره بنتفرج ع اللابتوب"
];

const letterLines = [
    "انهارده اتولد حب عمري..",
    "كان بمثابة ولادة نجم جديد في قلبي.",
    "من يوم ما شفتك قولت هي دي الملكة.",
    "كل سنة وأنتي طيبة يا أجمل ما رأت عيني.",
    "بحبك يا ميكا ❤️"
];

let currentMemory = 0;

function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if ((user === "meca" || user === "ميكا") && (pass === "165211" || pass === "16/5/2011")) {
        startExperience();
    } else {
        document.getElementById("error").innerText = "غلط يا عسلية 😭";
    }
}

function nextScene(sceneId) {
    // إخفاء كل المشاهد
    document.querySelectorAll('.scene').forEach(s => {
        s.classList.remove('active');
    });
    // إظهار المشهد المطلوب
    document.getElementById(sceneId).classList.add('active');
}

async function startExperience() {
    // 1. كلمة البداية
    nextScene('introTextScene');
    await new Promise(r => setTimeout(r, 3000));

    // 2. عرض الصور (15 صورة)
    nextScene('photoScene');
    const gallery = document.getElementById('galleryContainer');
    for (let i = 1; i <= 15; i++) {
        gallery.innerHTML = `<img src="images/${i}.jpg">`;
        await new Promise(r => setTimeout(r, 2000)); 
    }

    // 3. الخطاب (الرسالة)
    nextScene('letterScene');
    await runTypewriter();
}

async function runTypewriter() {
    const container = document.getElementById('typewriterText');
    container.innerHTML = ''; // تنظيف السيكشن
    for (let line of letterLines) {
        let p = document.createElement('p');
        container.appendChild(p);
        for (let char of line) {
            p.innerHTML += char;
            await new Promise(r => setTimeout(r, 50));
        }
        await new Promise(r => setTimeout(r, 800));
    }
    document.getElementById('toHeartBtn').style.display = 'inline-block';
}

function showNextMemory() {
    if (currentMemory < memories.length) {
        setupMemoryBG();
        document.getElementById('memoryText').innerText = memories[currentMemory];
        currentMemory++;
    } else {
        nextScene('finalScene');
    }
}

function setupMemoryBG() {
    const bg = document.getElementById('bgMemories');
    bg.innerHTML = '';
    for (let i = 16; i <= 20; i++) {
        let img = document.createElement('img');
        img.src = `images/${i}.jpg`;
        img.className = 'floating-bg-img';
        img.style.top = Math.random() * 60 + 10 + "%";
        img.style.left = Math.random() * 60 + 10 + "%";
        bg.appendChild(img);
    }
}