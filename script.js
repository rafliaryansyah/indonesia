function pesanWhatsApp(paket) {
    const phoneNumber = "6287700000000";
    const message = `Halo, saya berminat untuk pesan ${paket}`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}
