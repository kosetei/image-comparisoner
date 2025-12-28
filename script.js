// グローバル変数
let image1Data = null;
let image2Data = null;
let isDragging = false;

// DOM要素の取得
const image1Input = document.getElementById('image1');
const image2Input = document.getElementById('image2');
const displayImage1 = document.getElementById('displayImage1');
const displayImage2 = document.getElementById('displayImage2');
const viewerContainer = document.getElementById('viewer-container');
const comparisonViewer = document.querySelector('.comparison-viewer');
const compareSlider = document.getElementById('compareSlider');
const sliderHandle = document.getElementById('sliderHandle');
const imageWrapper2 = document.querySelector('.image-wrapper-2');

// 各種コントロール要素
const scale1 = document.getElementById('scale1');
const scale2 = document.getElementById('scale2');
const posX1 = document.getElementById('posX1');
const posX2 = document.getElementById('posX2');
const posY1 = document.getElementById('posY1');
const posY2 = document.getElementById('posY2');

// 値表示要素
const scale1Value = document.getElementById('scale1Value');
const scale2Value = document.getElementById('scale2Value');
const posX1Value = document.getElementById('posX1Value');
const posX2Value = document.getElementById('posX2Value');
const posY1Value = document.getElementById('posY1Value');
const posY2Value = document.getElementById('posY2Value');
const sliderValue = document.getElementById('sliderValue');

// ファイル名表示要素
const filename1 = document.getElementById('filename1');
const filename2 = document.getElementById('filename2');

// リセットボタン
const reset1 = document.getElementById('reset1');
const reset2 = document.getElementById('reset2');
const resetAll = document.getElementById('resetAll');

// 画像読み込み処理
image1Input.addEventListener('change', (e) => loadImage(e, 1));
image2Input.addEventListener('change', (e) => loadImage(e, 2));

function loadImage(event, imageNumber) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        if (imageNumber === 1) {
            image1Data = e.target.result;
            displayImage1.src = image1Data;
            filename1.textContent = file.name;
        } else {
            image2Data = e.target.result;
            displayImage2.src = image2Data;
            filename2.textContent = file.name;
        }

        // 両方の画像が読み込まれたらビューアを表示
        if (image1Data && image2Data) {
            viewerContainer.style.display = 'block';
            updateImageTransforms();
        }
    };
    reader.readAsDataURL(file);
}

// 比較スライダーの操作
compareSlider.addEventListener('input', updateComparison);

function updateComparison() {
    const value = compareSlider.value;
    sliderValue.textContent = value + '%';
    
    // スライダーハンドルの位置を更新
    sliderHandle.style.left = value + '%';
    
    // 画像2のクリップパスを更新
    imageWrapper2.style.clipPath = `inset(0 0 0 ${value}%)`;
}

// スライダーハンドルのドラッグ操作
sliderHandle.addEventListener('mousedown', startDrag);
comparisonViewer.addEventListener('mousedown', handleViewerClick);

function startDrag(e) {
    isDragging = true;
    e.preventDefault();
}

function handleViewerClick(e) {
    if (e.target === sliderHandle || e.target.parentElement === sliderHandle) return;
    updateSliderPosition(e);
}

document.addEventListener('mousemove', (e) => {
    if (isDragging) {
        updateSliderPosition(e);
    }
});

document.addEventListener('mouseup', () => {
    isDragging = false;
});

function updateSliderPosition(e) {
    const rect = comparisonViewer.getBoundingClientRect();
    let x = e.clientX - rect.left;
    x = Math.max(0, Math.min(x, rect.width));
    
    const percentage = (x / rect.width) * 100;
    compareSlider.value = percentage;
    updateComparison();
}

// タッチイベントのサポート（モバイル対応）
sliderHandle.addEventListener('touchstart', (e) => {
    isDragging = true;
    e.preventDefault();
});

comparisonViewer.addEventListener('touchstart', (e) => {
    if (e.target === sliderHandle || e.target.parentElement === sliderHandle) return;
    updateSliderPositionTouch(e);
});

document.addEventListener('touchmove', (e) => {
    if (isDragging) {
        updateSliderPositionTouch(e);
    }
});

document.addEventListener('touchend', () => {
    isDragging = false;
});

function updateSliderPositionTouch(e) {
    const rect = comparisonViewer.getBoundingClientRect();
    let x = e.touches[0].clientX - rect.left;
    x = Math.max(0, Math.min(x, rect.width));
    
    const percentage = (x / rect.width) * 100;
    compareSlider.value = percentage;
    updateComparison();
}

// 画像の変形処理
scale1.addEventListener('input', () => {
    scale1Value.textContent = scale1.value + '%';
    updateImageTransforms();
});

scale2.addEventListener('input', () => {
    scale2Value.textContent = scale2.value + '%';
    updateImageTransforms();
});

posX1.addEventListener('input', () => {
    posX1Value.textContent = posX1.value + 'px';
    updateImageTransforms();
});

posX2.addEventListener('input', () => {
    posX2Value.textContent = posX2.value + 'px';
    updateImageTransforms();
});

posY1.addEventListener('input', () => {
    posY1Value.textContent = posY1.value + 'px';
    updateImageTransforms();
});

posY2.addEventListener('input', () => {
    posY2Value.textContent = posY2.value + 'px';
    updateImageTransforms();
});

function updateImageTransforms() {
    const scale1Val = scale1.value / 100;
    const scale2Val = scale2.value / 100;
    const translateX1 = posX1.value;
    const translateY1 = posY1.value;
    const translateX2 = posX2.value;
    const translateY2 = posY2.value;

    displayImage1.style.transform = `translate(${translateX1}px, ${translateY1}px) scale(${scale1Val})`;
    displayImage2.style.transform = `translate(${translateX2}px, ${translateY2}px) scale(${scale2Val})`;
}

// リセット処理
reset1.addEventListener('click', () => {
    scale1.value = 100;
    posX1.value = 0;
    posY1.value = 0;
    scale1Value.textContent = '100%';
    posX1Value.textContent = '0px';
    posY1Value.textContent = '0px';
    updateImageTransforms();
});

reset2.addEventListener('click', () => {
    scale2.value = 100;
    posX2.value = 0;
    posY2.value = 0;
    scale2Value.textContent = '100%';
    posX2Value.textContent = '0px';
    posY2Value.textContent = '0px';
    updateImageTransforms();
});

resetAll.addEventListener('click', () => {
    // 画像1のリセット
    scale1.value = 100;
    posX1.value = 0;
    posY1.value = 0;
    scale1Value.textContent = '100%';
    posX1Value.textContent = '0px';
    posY1Value.textContent = '0px';
    
    // 画像2のリセット
    scale2.value = 100;
    posX2.value = 0;
    posY2.value = 0;
    scale2Value.textContent = '100%';
    posX2Value.textContent = '0px';
    posY2Value.textContent = '0px';
    
    // 比較スライダーのリセット
    compareSlider.value = 50;
    sliderValue.textContent = '50%';
    
    updateComparison();
    updateImageTransforms();
});

// 微調整ボタンの機能
function setupFineTuneButtons(slider, minusBtn, plusBtn, valueDisplay, unit) {
    document.getElementById(minusBtn).addEventListener('click', () => {
        const currentValue = parseInt(slider.value);
        const minValue = parseInt(slider.min);
        if (currentValue > minValue) {
            slider.value = currentValue - 1;
            valueDisplay.textContent = slider.value + unit;
            slider.dispatchEvent(new Event('input'));
        }
    });
    
    document.getElementById(plusBtn).addEventListener('click', () => {
        const currentValue = parseInt(slider.value);
        const maxValue = parseInt(slider.max);
        if (currentValue < maxValue) {
            slider.value = currentValue + 1;
            valueDisplay.textContent = slider.value + unit;
            slider.dispatchEvent(new Event('input'));
        }
    });
}

// 各スライダーに微調整ボタンを設定
setupFineTuneButtons(scale1, 'scale1Minus', 'scale1Plus', scale1Value, '%');
setupFineTuneButtons(scale2, 'scale2Minus', 'scale2Plus', scale2Value, '%');
setupFineTuneButtons(posX1, 'posX1Minus', 'posX1Plus', posX1Value, 'px');
setupFineTuneButtons(posX2, 'posX2Minus', 'posX2Plus', posX2Value, 'px');
setupFineTuneButtons(posY1, 'posY1Minus', 'posY1Plus', posY1Value, 'px');
setupFineTuneButtons(posY2, 'posY2Minus', 'posY2Plus', posY2Value, 'px');

// 初期化
updateComparison();
