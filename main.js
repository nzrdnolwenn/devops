const http = require("http");

const server = http.createServer((req, res) => {
    if (req.method === "GET") {
        // HTML formulaire
        const html = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Calculatrice</title>
            </head>
            <body>
                <h1>Calculatrice</h1>
                <form method="POST" action="/">
                    <label for="nb1">Nombre 1:</label>
                    <input type="number" id="nb1" name="nb1" required>
                    <br><br>
                    
                    <label for="operation">Opération:</label>
                    <select id="operation" name="operation" required>
                        <option value="add">Addition</option>
                        <option value="subtract">Soustraction</option>
                        <option value="multiply">Multiplication</option>
                        <option value="divide">Division</option>
                    </select>
                    <br><br>
                    <label for="nb2">Nombre 2:</label>
                    <input type="number" id="nb2" name="nb2" required>
                    <br><br>
                    
                    <button type="submit">Calculate</button>
                </form>
            </body>
            </html>
        `;
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(html);
    } else if (req.method === "POST") {
        // Handle the form submission
        let body = "";
        // Accumulate data chunks
        req.on("data", chunk => {
            body += chunk.toString();
        });
        req.on("end", () => {
            const params = new URLSearchParams(body);
            const nb1 = parseFloat(params.get("nb1"));
            const nb2 = parseFloat(params.get("nb2"));
            const operation = params.get("operation");
            let result;
            let message;

            if (!isNaN(nb1) && !isNaN(nb2)) {
                switch (operation) {
                    case "add":
                        result = nb1 + nb2;
                        message = `${nb1} + ${nb2} = ${result}`;
                        break;
                    case "subtract":
                        result = nb1 - nb2;
                        message = `${nb1} - ${nb2} = ${result}`;
                        break;
                    case "multiply":
                        result = nb1 * nb2;
                        message = `${nb1} * ${nb2} = ${result}`;
                        break;
                    case "divide":
                        if (nb2 !== 0) {
                            result = nb1 / nb2;
                            message = `${nb1} / ${nb2} = ${result}`;
                        } else {
                            message = "Error: Division by zero is not allowed.";
                        }
                        break;
                    default:
                        message = "Error: Invalid operation.";
                }
            } else {
                message = "Error: Please enter valid numbers.";
            }
            res.writeHead(200, { "Content-Type": "text/html" });
            res.end(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Résultat</title>
                </head>
                <body>
                    <h1>Calcul résultat</h1>
                    <p>${message}</p>
                    <a href="/">Retourner sur la calculatrice</a>
                </body>
                </html>
            `);
        });
    } else {
        res.writeHead(405, { "Content-Type": "text/plain" });
        res.end("Method Not Allowed");
    }
});
const PORT = 8081;
server.listen(PORT, () => {
    console.log(`Interactive Calculator server running at http://127.0.0.1:${PORT}/`);
});
