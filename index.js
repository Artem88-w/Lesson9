const http = require("http");

const PORT = 3000;

const server = http.createServer(async (request, response) => {
    if (request.method === 'GET' && request.url === '/') {
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.statusCode = 200;

        response.end(`
            <form action="/save" method="POST">
                <input name="username" placeholder="Ваше имя" />
                <button type="submit">Отправить</button>
            </form>
        `);
    } else if (request.method === 'POST' && request.url === '/save') {
        const body = [];

        request.on('data', (chunk) => {
            body.push(chunk);
            
        });

        request.on('end', () => {
    
            const parsedBody = Buffer.concat(body).toString('utf-8');
            const decodedString = decodeURIComponent(parsedBody);

            console.log(`Полное тело запроса: ${decodedString}`);

            response.setHeader('Content-Type', 'text/plain; charset=utf-8');
            response.statusCode = 200;

            response.end(`Данные получены! Вы прислали: ${decodedString}`);
        });
    } else if (request.method === 'GET' && 
        (request.url === '/weather')) {
        const data = await fetch('https://api.open-meteo.com/v1/forecast?latitude=48.1374&longitude=11.5755&current=temperature_2m');
        const jsonData = await data.json(); 

        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.statusCode = 200;

        if (request.url === '/weather') {
            response.end(`<h1>Погода в Мюнхене: ${jsonData.current.temperature_2m} С </h1>`);
        } 
    }
});

server.listen(PORT);
console.log(`Сервер был запущен по адресу: http://localhost:${PORT}`);