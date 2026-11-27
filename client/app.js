const socket = io();

const nicknameInput = document.getElementById("nickname");
const roomCodeInput = document.getElementById("roomCode");

socket.on("connect", () => {
    console.log("서버 연결 성공");
});

function createRoom() {

    const nickname = nicknameInput.value.trim();

    if (!nickname) {
        alert("닉네임을 입력해주세요.");
        return;
    }

    socket.emit("createRoom", {
        nickname
    });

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

    socket.emit("joinRoom", {
        nickname,
        roomCode
    });

}

socket.on("roomCreated", (room) => {

    alert(`방이 생성되었습니다!\n\n방 코드 : ${room.code}`);

    console.log(room);

});