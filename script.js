// HTMLの中から、画像を表示している要素（id="displayImage"）を取得する
const imageElement = document.getElementById("displayImage");
const imageList = [
    "images/upsidearrow.jpg",
    "images/downsidearrow.jpg",
    "images/leftsidearrow.jpg", 
    "images/rightsidearrow.jpg"
];//矢印画像のリスト

// 3秒（3000ミリ秒）経過した後に実行される処理
setTimeout(() => {
    // 画像のsrc属性を、2枚目の画像に書き換える
    imageElement.src = "images/downsidearrow.jpg";
    console.log("画像が切り替わりました！");
}, 3000);
// setTimeout(() => {
//     // 画像のsrc属性を、2枚目の画像に書き換える
//     imageElement.src = "images/upsidearrow.jpg";
//     console.log("上向き");
// }, 3000);
// 1. HTMLの部品（オブジェクト）を取得する

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const timeDisplay = document.getElementById("timeDisplay");

// 時間計算用の変数（C言語のグローバル変数のように、関数の外で宣言しておきます）
let startTime; // スタートボタンを押した時刻を記録
let timerTime; //ストップウォッチがはかっている時間(ms)
let timerId;   // タイマーを止めるためのIDを記録
let imageTimerId;//画像切り替えタイマー

// 2. スタートボタンがクリックされた時の処理
// 2. スタートボタンがクリックされた時の処理
startBtn.addEventListener("click", () => {
    if (timerId === undefined) {
        console.log("スタートが押されました"); 
        startTime = Date.now();
        
        timerId = setInterval(() => {
            timerTime = Date.now() - startTime;
            
            // 1. 分・秒・ミリ秒を計算して切り捨てる
            const m = Math.floor(timerTime / 60000);
            const s = Math.floor((timerTime / 1000) % 60);
            const ms = Math.floor((timerTime % 1000) / 10); // 下2桁（00〜99）にするため10で割る
            
            // 2. 常に2桁になるようにゼロ埋め（"00"形式）する
            const mStr = String(m).padStart(2, "0");
            const sStr = String(s).padStart(2, "0");
            const msStr = String(ms).padStart(2, "0");
            
            // 3. テンプレートリテラルで結合して画面に表示する
            timeDisplay.textContent = `${mStr}:${sStr}:${msStr}`;
        }, 10);
        
        imageTimerId = setInterval(() => {
            // 0〜3のランダムな整数を作る
            const randomIndex = Math.floor(Math.random() * imageList.length);
            
            // 選ばれた番号の画像を src に代入して切り替える
            imageElement.src = imageList[randomIndex];
            console.log("画像切り替え:", imageList[randomIndex]);
        }, 1000); // 1000の部分を変更すれば、切り替わるスピードを調整できます
    }
});

// 3. ストップボタンがクリックされた時の処理
stopBtn.addEventListener("click", () => {
    console.log("ストップが押されました");
    clearInterval(timerId);
    clearInterval(imageTimerId);

    // ★次にまたスタートできるように、timerIdを空に戻しておく
    timerId = undefined;
    imageTimerId = undefined;
});