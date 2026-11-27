const nicknameInput = document.getElementById("nickname");
const roomCodeInput = document.getElementById("roomCode");

function createRoom() {
    const nickname = nicknameInput.value.trim();

    if (!nickname) {
        alert("닉네임을 입력해주세요.");
        return;
    }

    alert("방 만들기 기능은 다음 단계에서 연결됩니다.");
}

function joinRoom() {
    const nickname = nicknameInput.value.trim();
    const roomCode = roomCodeInput.value.trim().toUpperCase();

    if (!nickname) {
        alert("닉네임을 입력해주세요.");
        return;
    }

    if (!roomCode) {
        alert("방 코드를 입력해주세요.");
        return;
    }

    alert("방 참가 기능은 다음 단계에서 연결됩니다.");
}