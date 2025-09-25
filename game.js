const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// 캔버스 크기 설정
canvas.width = 800;
canvas.height = 500;

// 게임 요소 정의
const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 10,
    speed: 5,
    dx: 5,
    dy: 5,
    color: '#FFF'
};

const player1 = {
    x: 100,
    y: canvas.height / 2,
    radius: 15,
    color: '#00F',
    score: 0
};

const player2 = {
    x: canvas.width - 100,
    y: canvas.height / 2,
    radius: 15,
    color: '#F00',
    score: 0
};

// 그리기 함수
function drawCircle(x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.closePath();
}

function drawField() {
    // 중앙선
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();

    // 중앙원
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvas.height / 2, 60, 0, Math.PI * 2);
    ctx.stroke();
    
    // 골대
    ctx.strokeStyle = '#FFF';
    ctx.lineWidth = 5;
    ctx.strokeRect(0, canvas.height / 2 - 75, 30, 150);
    ctx.strokeRect(canvas.width - 30, canvas.height / 2 - 75, 30, 150);
}

function drawScores() {
    ctx.fillStyle = '#FFF';
    ctx.font = '30px sans-serif';
    ctx.fillText(player1.score, canvas.width / 4, 40);
    ctx.fillText(player2.score, 3 * canvas.width / 4, 40);
}

// 키보드 입력
const keys = {};
document.addEventListener('keydown', (e) => keys[e.key] = true);
document.addEventListener('keyup', (e) => keys[e.key] = false);

function movePlayer() {
    const speed = 5;
    if ((keys.w || keys.W) && player1.y > player1.radius) {
        player1.y -= speed;
    }
    if ((keys.s || keys.S) && player1.y < canvas.height - player1.radius) {
        player1.y += speed;
    }
    if ((keys.a || keys.A) && player1.x > player1.radius) {
        player1.x -= speed;
    }
    if ((keys.d || keys.D) && player1.x < canvas.width / 2 - player1.radius) {
        player1.x += speed;
    }
}

function moveBall() {
    ball.x += ball.dx;
    ball.y += ball.dy;

    // 위아래 벽 충돌
    if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) {
        ball.dy *= -1;
    }

    // 골!!!
    if (ball.x + ball.radius > canvas.width) {
        player1.score++;
        resetGame();
    } else if (ball.x - ball.radius < 0) {
        player2.score++;
        resetGame();
    }
}

function collision(circle1, circle2) {
    const dx = circle1.x - circle2.x;
    const dy = circle1.y - circle2.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return distance < circle1.radius + circle2.radius;
}

function handleCollision() {
    // 플레이어1과 공 충돌
    if (collision(player1, ball)) {
        let dx = ball.x - player1.x;
        let dy = ball.y - player1.y;
        let angle = Math.atan2(dy, dx);
        ball.dx = ball.speed * Math.cos(angle);
        ball.dy = ball.speed * Math.sin(angle);
        
        // 스페이스바로 뻥!
        if (keys[' ']) {
            ball.dx *= 2;
            ball.dy *= 2;
        }
    }

    // 플레이어2와 공 충돌
    if (collision(player2, ball)) {
        let dx = ball.x - player2.x;
        let dy = ball.y - player2.y;
        let angle = Math.atan2(dy, dx);
        ball.dx = ball.speed * Math.cos(angle);
        ball.dy = ball.speed * Math.sin(angle);
    }
}

function moveAI() {
    const speed = 3;
    // 공을 따라 위아래로만 움직임
    if (player2.y < ball.y && player2.y < canvas.height - player2.radius) {
        player2.y += speed;
    } else if (player2.y > ball.y && player2.y > player2.radius) {
        player2.y -= speed;
    }
}

function resetGame() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.dx = Math.random() > 0.5 ? 5 : -5; // 랜덤 방향
    ball.dy = Math.random() * 10 - 5;

    player1.x = 100;
    player1.y = canvas.height / 2;
    player2.x = canvas.width - 100;
    player2.y = canvas.height / 2;
}

// 게임 루프
function gameLoop() {
    // 입력 처리
    movePlayer();
    
    // AI 움직임
    moveAI();

    // 공 움직임
    moveBall();

    // 충돌 처리
    handleCollision();

    // 화면 지우기
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 필드 그리기
    drawField();

    // 점수 그리기
    drawScores();

    // 공 그리기
    drawCircle(ball.x, ball.y, ball.radius, ball.color);

    // 플레이어 그리기
    drawCircle(player1.x, player1.y, player1.radius, player1.color);
    drawCircle(player2.x, player2.y, player2.radius, player2.color);

    requestAnimationFrame(gameLoop);
}

// 게임 시작
gameLoop();
