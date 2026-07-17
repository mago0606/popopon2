/*
=========================================
ぽぽぽん Version 4.0
app.js 1/4
=========================================
*/

"use strict";

/*==============================
データ
==============================*/

const PETS = [
  { emoji: "🐶", name: "わんちゃん" },
  { emoji: "🐱", name: "ねこちゃん" },
  { emoji: "🐰", name: "うさぎちゃん" },
  { emoji: "🐼", name: "パンダちゃん" },
  { emoji: "🦊", name: "きつねちゃん" },
  { emoji: "🐻", name: "くまちゃん" },
  { emoji: "🐨", name: "コアラちゃん" },
  { emoji: "🐧", name: "ペンギンちゃん" },
  { emoji: "🦄", name: "ユニコーン" },
  { emoji: "🐸", name: "かえるちゃん" },
  { emoji: "🐥", name: "ひよこちゃん" },
  { emoji: "🦁", name: "ライオンくん" }
];

const MESSAGES = [
  "ぽぽぽん！",
  "すごい！",
  "かわいい！",
  "やったー！",
  "にこにこ😊",
  "キラキラ✨",
  "ラッキー！",
  "たのしい！",
  "もういっかい！",
  "だいせいこう！",
  "いっぱいあそぼう！",
  "わーい！"
];

/*==============================
状態
==============================*/

const state = {
  score: 0,
  level: 1,
  combo: 0,
  bestCombo: 0,
  taps: 0
};

/*==============================
HTML取得
==============================*/

const scoreEl = document.getElementById("score");
const levelEl = document.getElementById("level");
const comboEl = document.getElementById("combo");
const petEl = document.getElementById("pet");
const messageEl = document.getElementById("message");
const rewardEl = document.getElementById("rewardText");
const button = document.getElementById("popButton");

/*==============================
保存
==============================*/

function loadGame(){

    const save = localStorage.getItem("popopon-save");

    if(!save) return;

    Object.assign(state, JSON.parse(save));

}

function saveGame(){

    localStorage.setItem(
        "popopon-save",
        JSON.stringify(state)
    );

}

/*==============================
表示更新
==============================*/

function updateUI(){

    scoreEl.textContent = state.score;
    levelEl.textContent = state.level;
    comboEl.textContent = state.combo;

}

/*==============================
ランダム
==============================*/

function randomPet(){

    return PETS[
        Math.floor(
            Math.random()*PETS.length
        )
    ];

}

function randomMessage(){

    return MESSAGES[
        Math.floor(
            Math.random()*MESSAGES.length
        )
    ];

}

/*==============================
初期化
==============================*/

loadGame();
updateUI();

button.addEventListener("click", onTap);
/*==============================
タップ処理
==============================*/

function onTap(){

    state.taps++;
    state.score++;
    state.combo++;

    if(state.combo > state.bestCombo){

        state.bestCombo = state.combo;

    }

    // レベルアップ
    if(state.score >= state.level * 20){

        state.level++;

        rewardEl.textContent =
            "🎉 レベル " +
            state.level +
            " にアップ！";

        burstStars(20);

    }

    // キャラクター変更
    const pet = randomPet();

    petEl.textContent = pet.emoji;

    // メッセージ
    messageEl.textContent =
        pet.name + " " + randomMessage();

    // 演出
    sparkle();
    heart();

    if(Math.random() < 0.25){

        petal();

    }

    if(Math.random() < 0.15){

        bubble();

    }

    // ごほうび
    if(state.score % 50 === 0){

        rewardEl.textContent =
        "🎁 " +
        state.score +
        "ポイント達成！";

    }

    updateUI();
    saveGame();

}

/*==============================
星いっぱい
==============================*/

function burstStars(count){

    for(let i=0;i<count;i++){

        star();

    }

}

/*==============================
ランダム位置
==============================*/

function randomPosition(el){

    el.style.left =
        Math.random()*100 + "vw";

    el.style.top =
        Math.random()*100 + "vh";

}
/*==============================
✨ キラキラ
==============================*/

function sparkle(){

    createEffect("✨",900,32);

}

/*==============================
💖 ハート
==============================*/

function heart(){

    if(Math.random()<0.6){

        createEffect("💖",1200,36);

    }

}

/*==============================
⭐ 星
==============================*/

function star(){

    createEffect("⭐",1000,28);

}

/*==============================
🌸 花びら
==============================*/

function petal(){

    const p=document.createElement("div");

    p.className="petal";

    p.textContent="🌸";

    p.style.left=(Math.random()*100)+"vw";

    p.style.top="-40px";

    p.style.animationDuration=(4+Math.random()*4)+"s";

    document.body.appendChild(p);

    setTimeout(()=>{

        p.remove();

    },8000);

}

/*==============================
🫧 シャボン玉
==============================*/

function bubble(){

    const b=document.createElement("div");

    b.className="sparkle";

    b.textContent="🫧";

    b.style.position="fixed";

    b.style.left=(Math.random()*100)+"vw";

    b.style.top="105vh";

    document.body.appendChild(b);

    b.animate(

        [

            {transform:"translateY(0) scale(.4)",opacity:1},

            {transform:"translateY(-120vh) scale(1.4)",opacity:0}

        ],

        {

            duration:5000,

            easing:"ease-out"

        }

    );

    setTimeout(()=>{

        b.remove();

    },5000);

}

/*==============================
共通エフェクト
==============================*/

function createEffect(icon,time,size){

    const e=document.createElement("div");

    e.className="sparkle";

    e.textContent=icon;

    e.style.position="fixed";

    e.style.fontSize=size+"px";

    e.style.pointerEvents="none";

    e.style.left=(Math.random()*100)+"vw";

    e.style.top=(Math.random()*100)+"vh";

    document.body.appendChild(e);

    e.animate(

        [

            {

                transform:"translateY(0) scale(.2)",

                opacity:1

            },

            {

                transform:"translateY(-80px) scale(1.8)",

                opacity:0

            }

        ],

        {

            duration:time,

            easing:"ease-out"

        }

    );

    setTimeout(()=>{

        e.remove();

    },time);

}
/*==============================
🏆 実績チェック
==============================*/

function checkAchievements(){

    if(state.score===10){

        rewardEl.textContent="🎉 はじめての10ポイント！";

    }

    if(state.score===50){

        rewardEl.textContent="🏆 ブロンズ達成！";

    }

    if(state.score===100){

        rewardEl.textContent="🥈 シルバー達成！";

        burstStars(40);

    }

    if(state.score===250){

        rewardEl.textContent="🥇 ゴールド達成！";

        burstStars(70);

    }

    if(state.score===500){

        rewardEl.textContent="💎 ダイヤモンド達成！";

        burstStars(120);

    }

}

/*==============================
🌈 レアイベント
==============================*/

function rareEvent(){

    const r=Math.random();

    if(r<0.02){

        rewardEl.textContent="🌈 にじいろボーナス！";

        state.score+=20;

        burstStars(60);

    }

    if(r>0.98){

        rewardEl.textContent="💖 ハッピーボーナス！";

        state.score+=10;

        for(let i=0;i<20;i++){

            heart();

        }

    }

}

/*==============================
💾 自動保存
==============================*/

setInterval(()=>{

    saveGame();

},5000);

/*==============================
🎬 スタート
==============================*/

function startGame(){

    updateUI();

    messageEl.textContent="🐶 あそぼう！";

    rewardEl.textContent="🌸 タップしてスタート！";

    petEl.textContent="🐶";

}

startGame();

/*==============================
クリック追加処理
==============================*/

button.addEventListener("click",()=>{

    checkAchievements();

    rareEvent();

});

/*==============================
終了
==============================*/

console.log("ぽぽぽん Version 4.0 起動！");