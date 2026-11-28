import "dotenv/config";
import app from "./app";

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

function gracefulShutdown(signal: string) {
    console.log(`\n${signal} recebido. Encerrando servidor...`);

    server.close(() => {
        console.log("Servidor encerrado corretamente.");
        process.exit(0);
    });
}

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

