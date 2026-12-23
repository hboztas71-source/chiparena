// ChipArena - Ortak Oyun Altyapısı

const ChipArena = {
  balance: 500,

  games: [
    { id: "okey", name: "Klasik Okey", category: "Okey" },
    { id: "101", name: "101 Okey", category: "Okey" },
    { id: "bonanza", name: "Bonanza", category: "Şans" },
    { id: "balikci", name: "Balıkçı", category: "Şans" },
    { id: "dede", name: "Dede", category: "Şans" },
    { id: "cark", name: "Çark", category: "Mini Oyun" },
    { id: "kazikazan", name: "Kazı Kazan", category: "Mini Oyun" }
  ],

  getBalance() {
    return this.balance;
  },

  addChips(amount) {
    if (!Number.isFinite(amount) || amount <= 0) return false;
    this.balance += amount;
    return true;
  },

  spendChips(amount) {
    if (!Number.isFinite(amount) || amount <= 0) return false;
    if (amount > this.balance) return false;
    this.balance -= amount;
    return true;
  },

  startGame(id) {
    const game = this.games.find(item => item.id === id);

    if (!game) {
      return { success: false, message: "Oyun bulunamadı." };
    }

    return {
      success: true,
      game: game,
      message: game.name + " hazırlanıyor."
    };
  }
};

window.ChipArena = ChipArena;
