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

    document.getElementById("homeScreen").style.display = "none";
    document.getElementById("lobbyScreen").style.display = "block";

    document.getElementById("roomCodeText").innerText = room.code;

    document.getElementById("playerCount").innerText =
        `${room.players.length}/6`;

    const playerList = document.getElementById("playerList");

    playerList.innerHTML = "";

    room.players.forEach((player, index) => {

        playerList.innerHTML += `
            <p>${index === 0 ? "👑" : "😀"} ${player.nickname}</p>
        `;

    });

});