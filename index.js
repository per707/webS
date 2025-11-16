const http = require('http');

const server = http.createServer((req, res) => {
    const myhtml = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8" />
        <title>Hello Node.js</title>
        <style>
            body {
                background-color: #4ca8f8ff;}
            h1 {
                font-size: 3rem;
                margin-bottom: 10px;
                color: #0400ffff;
                margin: 20px;
            }
            p {
                font-size: 1.3rem;
                margin: 20px;
            }

        </style>
    </head>
    <body>
        <div class="container">
            <h1>Hello, Node.js </h1>
            <p> Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque iusto aliquam sint eos earum unde voluptates rerum maxime quibusdam sequi, atque maiores optio debitis cum vero. Soluta quia reprehenderit nulla.</p>
        </div>
    </body>
    </html>
    `;

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write(myhtml);
    res.end();
});

server.listen(8080, 'localhost', () => {
    console.log('Server is running on http://localhost:8080');
});
