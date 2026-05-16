// script.js - 교과서 데이터 내장형 (오프라인 안정화 버전)
const practiceData = {
    alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(c => ({en: c, ko: ''})),
    word: {
        "3": [
            {en: "apple", ko: "사과"}, {en: "banana", ko: "바나나"}, {en: "bear", ko: "곰"}, {en: "bird", ko: "새"},
            {en: "blue", ko: "파란색"}, {en: "cat", ko: "고양이"}, {en: "dog", ko: "개"}, {en: "egg", ko: "달걀"},
            {en: "fish", ko: "물고기"}, {en: "green", ko: "초록색"}, {en: "hello", ko: "안녕"}, {en: "ice", ko: "얼음"},
            {en: "jam", ko: "잼"}, {en: "lion", ko: "사자"}, {en: "monkey", ko: "원숭이"}, {en: "nose", ko: "코"},
            {en: "orange", ko: "오렌지"}, {en: "pig", ko: "돼지"}, {en: "queen", ko: "왕비"}, {en: "red", ko: "빨간색"},
            {en: "sun", ko: "태양"}, {en: "tiger", ko: "호랑이"}, {en: "water", ko: "물"}, {en: "yellow", ko: "노란색"}
        ],
        "4": [
            {en: "bread", ko: "빵"}, {en: "breakfast", ko: "아침식사"}, {en: "brush", ko: "붓/닦다"}, {en: "dinner", ko: "저녁식사"},
            {en: "dollar", ko: "달러"}, {en: "eight", ko: "여덟"}, {en: "five", ko: "다섯"}, {en: "four", ko: "넷"},
            {en: "home", ko: "집"}, {en: "lunch", ko: "점심식사"}, {en: "milk", ko: "우유"}, {en: "nine", ko: "아홉"},
            {en: "one", ko: "하나"}, {en: "park", ko: "공원"}, {en: "pizza", ko: "피자"}, {en: "rainy", ko: "비오는"},
            {en: "school", ko: "학교"}, {en: "seven", ko: "일곱"}, {en: "six", ko: "여섯"}, {en: "snowy", ko: "눈오는"},
            {en: "sunny", ko: "맑은"}, {en: "ten", ko: "열"}, {en: "three", ko: "셋"}, {en: "two", ko: "둘"}
        ],
        "5": [
            {en: "behind", ko: "뒤에"}, {en: "beside", ko: "옆에"}, {en: "between", ko: "사이에"}, {en: "clean", ko: "깨끗한"},
            {en: "dance", ko: "춤추다"}, {en: "favorite", ko: "가장 좋아하는"}, {en: "floor", ko: "층/바닥"}, {en: "hospital", ko: "병원"},
            {en: "library", ko: "도서관"}, {en: "math", ko: "수학"}, {en: "museum", ko: "박물관"}, {en: "often", ko: "자주"},
            {en: "paint", ko: "그리다"}, {en: "place", ko: "장소"}, {en: "science", ko: "과학"}, {en: "second", ko: "두 번째의"},
            {en: "soccer", ko: "축구"}, {en: "straight", ko: "똑바로"}, {en: "tall", ko: "키가 큰"}, {en: "third", ko: "세 번째의"},
            {en: "under", ko: "아래에"}, {en: "visit", ko: "방문하다"}, {en: "watch", ko: "보다/시계"}, {en: "whose", ko: "누구의"}
        ],
        "6": [
            {en: "advice", ko: "충고/조언"}, {en: "artist", ko: "화가/예술가"}, {en: "beautiful", ko: "아름다운"}, {en: "because", ko: "왜냐하면"},
            {en: "believe", ko: "믿다"}, {en: "concert", ko: "음악회"}, {en: "country", ko: "나라/국가"}, {en: "delicious", ko: "맛있는"},
            {en: "difficult", ko: "어려운"}, {en: "experience", ko: "경험"}, {en: "famous", ko: "유명한"}, {en: "future", ko: "미래"},
            {en: "happen", ko: "일어나다"}, {en: "interesting", ko: "흥미로운"}, {en: "island", ko: "섬"}, {en: "journey", ko: "여정/여행"},
            {en: "mountain", ko: "산"}, {en: "problem", ko: "문제"}, {en: "remember", ko: "기억하다"}, {en: "should", ko: "해야 한다"},
            {en: "something", ko: "무언가"}, {en: "together", ko: "함께"}, {en: "tomorrow", ko: "내일"}, {en: "yesterday", ko: "어제"}
        ]
    },
    sentence: {
        "3": [
            {en: "Hello.", ko: "안녕."}, {en: "I am a boy.", ko: "나는 소년이야."}, {en: "I like apples.", ko: "나는 사과를 좋아해."},
            {en: "Stand up.", ko: "일어서세요."}, {en: "Sit down.", ko: "앉으세요."}, {en: "Wash your hands.", ko: "손을 씻으세요."},
            {en: "Open the door.", ko: "문을 여세요."}, {en: "Close the window.", ko: "창문을 닫으세요."}, {en: "It is a dog.", ko: "이것은 개입니다."},
            {en: "Touch your nose.", ko: "코를 만져보세요."}
        ],
        "4": [
            {en: "How are you?", ko: "어떻게 지내니?"}, {en: "I am fine.", ko: "난 잘 지내."}, {en: "What time is it?", ko: "몇 시인가요?"},
            {en: "It is ten o'clock.", ko: "10시입니다."}, {en: "It is sunny today.", ko: "오늘은 날씨가 맑아요."}, {en: "How much is it?", ko: "얼마인가요?"},
            {en: "It is five dollars.", ko: "5달러입니다."}, {en: "What are you doing?", ko: "무엇을 하고 있니?"}, {en: "I am reading a book.", ko: "나는 책을 읽고 있어."},
            {en: "Happy birthday!", ko: "생일 축하해!"}
        ],
        "5": [
            {en: "Where is the library?", ko: "도서관이 어디 있나요?"}, {en: "Go straight and turn left.", ko: "똑바로 가다가 왼쪽으로 도세요."},
            {en: "It is behind the park.", ko: "공원 뒤에 있어요."}, {en: "I want to play soccer.", ko: "나는 축구를 하고 싶어."},
            {en: "What did you do yesterday?", ko: "어제 무엇을 했니?"}, {en: "I visited my grandma.", ko: "나는 할머니 댁에 방문했어."},
            {en: "Whose book is this?", ko: "이것은 누구의 책이니?"}, {en: "It is mine.", ko: "그것은 내 것이야."}, {en: "I am taller than you.", ko: "내가 너보다 키가 더 커."}
        ],
        "6": [
            {en: "What do you want to be?", ko: "너는 무엇이 되고 싶니?"}, {en: "I want to be a pilot.", ko: "나는 조종사가 되고 싶어."},
            {en: "Why do you like summer?", ko: "왜 여름을 좋아하니?"}, {en: "Because I like swimming.", ko: "수영하는 것을 좋아하기 때문이야."},
            {en: "Have you ever been to Jeju-do?", ko: "제주도에 가본 적이 있니?"}, {en: "I saw a movie yesterday.", ko: "나는 어제 영화를 봤어."},
            {en: "You should help your mom.", ko: "너는 어머니를 도와드려야 해."}, {en: "May I help you?", ko: "도와드릴까요?"}, {en: "I am interested in music.", ko: "나는 음악에 관심이 있어."}
        ]
    }
};

let currentMode = '';
let pendingMode = '';
let currentProblemList = [];
let currentProblemIndex = 0;
let currentText = "";
let currentMeaning = "";
let currentPosition = 0;
let totalTyped = 0;
let correctTyped = 0;

const startScreen = document.getElementById('startScreen');
const levelScreen = document.getElementById('levelScreen');
const practiceScreen = document.getElementById('practiceScreen');
const homeBtn = document.getElementById('homeBtn');
const backToMenuBtn = document.getElementById('backToMenuBtn');
const targetTextEl = document.getElementById('targetText');
const meaningTextEl = document.getElementById('meaningText');
const progressEl = document.getElementById('progress');
const accuracyEl = document.getElementById('accuracy');
const keyboardContainer = document.getElementById('keyboard');

// 음성 설정
let maleVoice = null;
function initVoices() {
    const voices = window.speechSynthesis.getVoices();
    const englishVoices = voices.filter(voice => voice.lang.startsWith('en'));
    maleVoice = englishVoices.find(v => v.name.includes('David') || v.name.includes('Mark') || v.name.includes('Male') || v.name.includes('Guy'));
    if (!maleVoice && englishVoices.length > 0) maleVoice = englishVoices[0];
}
if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = initVoices;
}
initVoices();

function speakText(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.85; 
        if (maleVoice) utterance.voice = maleVoice;
        window.speechSynthesis.speak(utterance);
    }
}

// 메뉴 버튼 이벤트
document.querySelectorAll('.menu-btn:not(.level-btn)').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const modeBtn = e.target.closest('.menu-btn');
        if(modeBtn) {
            const mode = modeBtn.dataset.mode;
            if (mode === 'alphabet') {
                startPractice('alphabet', '3'); 
            } else {
                pendingMode = mode;
                startScreen.style.display = 'none';
                levelScreen.style.display = 'flex';
            }
        }
    });
});

document.querySelectorAll('.level-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const levelBtn = e.target.closest('.level-btn');
        if(levelBtn) {
            startPractice(pendingMode, levelBtn.dataset.level);
        }
    });
});

if(backToMenuBtn) backToMenuBtn.addEventListener('click', () => {
    levelScreen.style.display = 'none';
    startScreen.style.display = 'flex';
});

if(homeBtn) homeBtn.addEventListener('click', () => {
    startScreen.style.display = 'flex';
    practiceScreen.style.display = 'none';
    levelScreen.style.display = 'none';
    homeBtn.style.display = 'none';
    window.speechSynthesis.cancel();
});

window.addEventListener('keydown', (e) => {
    if (practiceScreen.style.display === 'none') return;
    let key = e.key;
    if (key === 'Backspace') key = 'Back';
    if ((key.length === 1 && key.match(/[a-zA-Z .?!',-]/)) || key === 'Back') {
        handleKeyPress(key);
    }
});

function renderKeyboard() {
    keyboardContainer.innerHTML = '';
    const keyboardLayout = [
        ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
        ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', "'"],
        ['Z', 'X', 'C', 'V', 'B', 'N', 'M', '.', '?', '!'],
        ['Back']
    ];
    keyboardLayout.forEach(row => {
        const rowElement = document.createElement('div');
        rowElement.className = 'keyboard-row';
        row.forEach(key => {
            const keyElement = document.createElement('button');
            keyElement.className = 'key';
            keyElement.textContent = key;
            keyElement.id = `key-${key.toUpperCase()}`;
            if (key === 'Back') {
                keyElement.classList.add('backspace');
                keyElement.textContent = '←';
            }
            if (['.', '?', '!', "'"].includes(key)) {
                keyElement.id = `key-${key === '.' ? 'PERIOD' : key === '?' ? 'QUESTION' : key === '!' ? 'EXCLAMATION' : 'APOSTROPHE'}`;
            }
            keyElement.addEventListener('pointerdown', (e) => {
                e.preventDefault();
                handleKeyPress(key);
            });
            rowElement.appendChild(keyElement);
        });
        keyboardContainer.appendChild(rowElement);
    });
    const spaceRow = document.createElement('div');
    spaceRow.className = 'keyboard-row';
    const spaceKey = document.createElement('button');
    spaceKey.className = 'key space';
    spaceKey.id = 'key-SPACE';
    spaceKey.textContent = 'Space';
    spaceKey.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        handleKeyPress(' ');
    });
    spaceRow.appendChild(spaceKey);
    keyboardContainer.appendChild(spaceRow);
}

function startPractice(mode, level) {
    currentMode = mode;
    startScreen.style.display = 'none';
    levelScreen.style.display = 'none';
    
    let sourceData = mode === 'alphabet' ? practiceData.alphabet : practiceData[mode][level];
    
    // 무작위로 10개 섞기
    const shuffled = [...sourceData].sort(() => 0.5 - Math.random());
    currentProblemList = shuffled.slice(0, 10);
    
    currentProblemIndex = 0;
    totalTyped = 0;
    correctTyped = 0;
    
    practiceScreen.style.display = 'flex';
    homeBtn.style.display = 'block';
    
    // 폰트 크기 조정
    if (mode === 'sentence') {
        targetTextEl.style.fontSize = '3.2rem';
    } else if (mode === 'word') {
        targetTextEl.style.fontSize = '5rem';
    } else {
        targetTextEl.style.fontSize = '8rem';
    }
    
    renderKeyboard();
    loadNextProblem();
}

function loadNextProblem() {
    if (currentProblemIndex >= currentProblemList.length) {
        alert('와! 10문제를 모두 마쳤어요! 최고예요! 🎉');
        homeBtn.click();
        return;
    }
    
    currentText = currentProblemList[currentProblemIndex].en;
    currentMeaning = currentProblemList[currentProblemIndex].ko;
    currentPosition = 0;
    
    progressEl.textContent = `${currentProblemIndex + 1}`;
    meaningTextEl.style.opacity = '0';
    meaningTextEl.textContent = currentMeaning;
    
    updateDisplay();
    if (currentMode === 'alphabet') speakText(currentText);
}

function updateDisplay() {
    targetTextEl.innerHTML = '';
    for (let i = 0; i < currentText.length; i++) {
        const span = document.createElement('span');
        if (currentText[i] === ' ') {
            span.textContent = ' ';
            span.className = 'space-char';
        } else {
            span.textContent = currentText[i];
        }
        if (i < currentPosition) span.classList.add('correct');
        else if (i === currentPosition) span.classList.add('current');
        targetTextEl.appendChild(span);
    }
    const accuracy = totalTyped === 0 ? 100 : Math.round((correctTyped / totalTyped) * 100);
    accuracyEl.textContent = accuracy;
    document.querySelectorAll('.key').forEach(k => k.classList.remove('target', 'active'));
    if (currentPosition < currentText.length) {
        const expectedChar = currentText[currentPosition].toUpperCase();
        let targetId = `key-${expectedChar}`;
        if (expectedChar === ' ') targetId = 'key-SPACE';
        else if (expectedChar === '.') targetId = 'key-PERIOD';
        else if (expectedChar === '?') targetId = 'key-QUESTION';
        else if (expectedChar === '!') targetId = 'key-EXCLAMATION';
        else if (expectedChar === "'") targetId = 'key-APOSTROPHE';
        
        const targetKey = document.getElementById(targetId);
        if (targetKey) targetKey.classList.add('target');
    }
}

function handleKeyPress(key) {
    if (currentPosition >= currentText.length) return;
    
    let displayKey = key.toUpperCase();
    let keyId = `key-${displayKey}`;
    if (key === ' ') keyId = 'key-SPACE';
    else if (key === '.') keyId = 'key-PERIOD';
    else if (key === '?') keyId = 'key-QUESTION';
    else if (key === '!') keyId = 'key-EXCLAMATION';
    else if (key === "'") keyId = 'key-APOSTROPHE';
    const keyElement = document.getElementById(keyId);
    if (keyElement) {
        keyElement.classList.add('active');
        setTimeout(() => keyElement.classList.remove('active'), 150);
    }
    if (key === 'Back') return;
    totalTyped++;
    const expectedChar = currentText[currentPosition];
    if (key.toLowerCase() === expectedChar.toLowerCase()) {
        correctTyped++;
        currentPosition++;
        if (currentPosition >= currentText.length) {
            if (currentMode === 'word' || currentMode === 'sentence') {
                speakText(currentText);
                meaningTextEl.style.opacity = '1';
                setTimeout(() => {
                    currentProblemIndex++;
                    loadNextProblem();
                }, 1500);
            } else {
                setTimeout(() => {
                    currentProblemIndex++;
                    loadNextProblem();
                }, 300);
            }
        }
    } else {
        targetTextEl.classList.remove('shake');
        void targetTextEl.offsetWidth; 
        targetTextEl.classList.add('shake');
    }
    updateDisplay();
}
