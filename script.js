// HTML 요소들을 가져옵니다.
const countDisplay = document.getElementById('countDisplay');
const clickButton = document.getElementById('clickButton');

// 카운트 변수를 초기화합니다.
let count = 0;

// 버튼 클릭 이벤트 리스너를 추가합니다.
clickButton.addEventListener('click', () => {
    // 카운트를 1 증가시킵니다.
    count++;
    // 화면에 표시되는 숫자를 업데이트합니다.
    countDisplay.textContent = count;
});