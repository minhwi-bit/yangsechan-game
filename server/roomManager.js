const { randomUUID } = require("crypto");

const rooms = {};

function generateRoomCode() {
    return randomUUID().replace(/-/g, "").substring(0, 6).toUpperCase();
}

function createRoom(hostSocketId, nickname) {
    let roomCode = generateRoomCode();

    while (rooms[roomCode]) {
        roomCode = generateRoomCode();
    }

    rooms[roomCode] = {
        code: roomCode,
        host: hostSocketId,
        players: [
            {
                socketId: hostSocketId,
                nickname: nickname
            }
        ]
    };

    return rooms[roomCode];
}

function getRoom(code) {
    return rooms[code];
}

module.exports = {
    rooms,
    createRoom,
    getRoom
};