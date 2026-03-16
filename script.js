function commander(produit) {
    let numero = "221771234567"; // Remplace par ton numéro WhatsApp
    let message = `Bonjour, je souhaite commander : ${produit} chez Habibatou Hijab`;
    let url = `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}
