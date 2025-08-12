// togloomiin bvh gazart ashiglah globali huvisagchdiig end zarlana

// togloom duussan esehiig hadgalah toloviin huvisagch
var isNewGame;

// ali toglogch shoo shideh ve gedgiig end hadgalna
var activePlayer;
// hoyr toglogchiig tsugluulsan onoonuud
var scores;
//idevhtei toglogchiin tsugluulj bgaa onoo
var roundScore;
// shoonii zurgiig vzvvleh elementiig Dom - oos haij olood end hadgalna
var diceDom = document.querySelector(".dice");

// togloom ehlvvlne

initGame();

// togloom shineer ehlehed beldene
function initGame(){
//togloom ehellee tolovt oruulna
    isNewGame = true;
//Тоглогчийн ээлжийг хадгалах хувьсагч, нэгдүгээр тоглогчийг 0, хоёрдугаар тоглогчийг 1 гэж тэмдэглэе.
activePlayer = 0;
// Тоглогчдын цуглуулсан оноог хадгалах хувьсагч
scores = [0, 0];
// Тоглогчийн ээлжиндээ цуглуулж байгаа оноог хадгалах хувьсагч
roundScore = 0;

//Програм эхлэхэд бэлтгэе

document.getElementById("score-0").textContent = '0';
document.getElementById("score-1").textContent = '0';
document.getElementById("current-0").textContent = '0';
document.getElementById("current-1").textContent = '0';
// toglogchdiin neriig butsaah
document.getElementById("name-0").textContent = "Тоглогч 1";
document.getElementById("name-1").textContent = "Тоглогч 2";

document.querySelector(".player-0-panel").classList.remove("winner");
document.querySelector(".player-1-panel").classList.remove("winner");

document.querySelector(".player-0-panel").classList.remove("active");
document.querySelector(".player-1-panel").classList.remove("active");

document.querySelector(".player-0-panel").classList.add("active");

diceDom.style.display = "none";
}

// Шоог шидэх эвент
document.querySelector(".btn-roll").addEventListener("click", function() {
    if (isNewGame){// 1-6 дотор санамсаргүй нэг тоог гаргаж авна
    var diceNumber = Math.floor(Math.random() * 6) + 1;
    // шооны зургийг вэб дээр гаргаж ирнэ
    diceDom.style.display = "block";
    // Буусан санамсаргүй тоонд харгалзах шооны зургийг вэб дээр гаргаж ирнэ
    diceDom.src = "dice-" + diceNumber + ".png";
    // Буусан тоо нь 1ээс ялгаатай бол идэвхтэй тоглогчийн ээлжийн тоог нэмэгдүүлнэ
    if(diceNumber !==1){
    //1ээс ялгаатай тоо буулаа, буусан тоог тоглогчид нэмж өгнө.
        roundScore = roundScore + diceNumber;
        document.getElementById("current-" + activePlayer).textContent = roundScore;
    }else{
        switchToNextPlayer();
    }
}
else{
    alert(" uuchilaarai togloom duussan bn new game deer darj ehlene vv");
}
});

// Hold товчны эвент
document.querySelector(".btn-hold").addEventListener("click", function(){     
    if (isNewGame){
    // Уг тоглогчийн цуглуулсан оноог глаболь оноон дээр нэмж өгнө
    scores[activePlayer] = scores[activePlayer] + roundScore;
    // Дэлгэц дээр оноог өөрчилнө
    document.getElementById('score-' + activePlayer).textContent=scores[activePlayer];
    // Уг тоглогч хожсон эсэхийг шалгах
    if (scores[activePlayer] >= 100) {
        //togloomiig duussan tolovt oruulna
        isNewGame = false;
    //Ялагч эсэхийг нэрнийх нь оронд гаргана
    document.getElementById("name-" + activePlayer).textContent = "Хожлоо!!!";
    document.querySelector(".player-" + activePlayer + "-panel").classList.add("winner");
    document.querySelector(".player-" + activePlayer + "-panel").classList.remove("active");
    } else {
    // Тоглогчийн ээлжийг солино.
    switchToNextPlayer();
    }
}else{
alert(" uuchilaarai togloom duussan bn new game deer darj ehlene vv");
}
});

// энэ функц нь тоглогчийн ээлжийг дараагийн тоглогч руу шилжүүлдэг.
function switchToNextPlayer(){
    //Энэ тоглогчийн ээлжиндээ цуглуулсан оноог 0 болгоно.
        roundScore = 0;
        document.getElementById("current-" + activePlayer).textContent = 0;
        // Тоглогчийн ээлжийг нөгөө тоглогчруу шилжүүлнэ.
        activePlayer === 0 ? (activePlayer = 1) : (activePlayer = 0);
        //улаан цэгийг шилжүүлэх
        document.querySelector(".player-0-panel").classList.toggle("active");
        document.querySelector(".player-1-panel").classList.toggle("active");
        // Шоог түр алга болгоно
        diceDom.style.display = "none";
}
// shine togloom ehlvvleh tovch event
document.querySelector('.btn-new').addEventListener('click', initGame);
