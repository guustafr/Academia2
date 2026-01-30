function sendToWhatsApp(plan) {
    const number = '5511958604344';
    let message = '';
    if (plan === 'basico') {
        message = 'Olá, tenho interesse no Plano Mensal. Poderia me enviar mais informações?';
    } else if (plan === 'premium') {
        message = 'Olá, tenho interesse no Plano Semestral. Poderia me enviar mais informações?';
    } else if (plan === 'black') {
        message = 'Olá, tenho interesse no Plano Anual. Poderia me enviar mais informações?';
    } else if (plan === 'avaliacao') {
        message = 'Olá, gostaria de agendar uma Avaliação Física. Poderia me enviar mais informações?';
    }
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${number}?text=${encodedMessage}`;
    window.open(url, '_blank');
}