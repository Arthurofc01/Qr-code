module.exports = async (message, client) => {

    console.log("Recebi mensagem:", message.body);

    if (!message.body) return;

    const body = message.body.toLowerCase().trim();

     if (body.startsWith('!ppt')) {
        const escolhaUsuario = body.replace('!ppt', '').trim(); // pedra, papel, tesoura
        const opcoes = ['pedra', 'papel', 'tesoura'];

        if (!opcoes.includes(escolhaUsuario)) {
            return message.reply(
                "❌ Uso incorreto!\nEnvie:\n" +
                "!ppt pedra\n!ppt papel\n!ppt tesoura"
            );
        }

        const escolhaBot = opcoes[Math.floor(Math.random() * opcoes.length)];

        // Resultado
        let resultado = "";

        if (escolhaUsuario === escolhaBot) {
            resultado = "🤝 Empate!";
        } else if (
            (escolhaUsuario === 'pedra' && escolhaBot === 'tesoura') ||
            (escolhaUsuario === 'papel' && escolhaBot === 'pedra') ||
            (escolhaUsuario === 'tesoura' && escolhaBot === 'papel')
        ) {
            resultado = "🎉 Você venceu!";
        } else {
            resultado = "😢 Você perdeu!";
        }

        return message.reply(
            `🪨📄✂ *Pedra, Papel ou Tesoura*\n` +
            `Você jogou: *${escolhaUsuario}*\n` +
            `Bot jogou: *${escolhaBot}*\n\n` +
            `${resultado}`
        );
    }

};