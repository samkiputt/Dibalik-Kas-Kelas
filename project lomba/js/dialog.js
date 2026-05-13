// =====================================================
// DIALOG.JS — DATA CERITA "DI BALIK KAS KELAS"
// =====================================================

const CHARACTERS = {

  andi  : { name: "Andi", color: "#5b9bd5" },

  rani  : { name: "Rani", color: "#e07b9a" },

  putra : { name: "Putra", color: "#6ab187" },

  raka  : { name: "Raka", color: "#d98c3f" },

  guru  : { name: "Bu Sari", color: "#c8934a" },

  narr  : { name: null, color: "#cccccc" },

};

// =====================================================
// SCENES
// =====================================================

const SCENES = [

  // =====================================================
  // OPENING
  // =====================================================

  {
    id     : "opening_1",
    bg     : "assets/menu.png",
    chars  : [],
    speaker: null,
    text   : "Senin pagi. Kelas 10-A terlihat ramai seperti biasa.",
    goto   : "opening_2",
  },

  {
    id     : "opening_2",
    bg     : "assets/menu.png",
    chars  : [],
    speaker: null,
    text   : "Namun hari ini suasana terasa berbeda. Uang kas kelas tiba-tiba hilang.",
    goto   : "opening_3",
  },

  {
    id     : "opening_3",
    bg     : "assets/menu.png",
    chars  : [
      {
        sprite: "assets/Andi/Andi1-removebg-preview.png",
        pos   : "left"
      }
    ],
    speaker: "Andi",
    text   : "Rani... uang kas yang kemarin masih ada kan?",
    goto   : "opening_4",
  },

  {
    id     : "opening_4",
    bg     : "assets/menu.png",
    chars  : [
      {
        sprite: "assets/Rani/rani.png",
        pos   : "right"
      }
    ],
    speaker: "Rani",
    text   : "Aku juga bingung... tadi pagi uangnya udah nggak ada.",
    goto   : "opening_5",
  },

  {
    id     : "opening_5",
    bg     : "assets/menu.png",
    chars  : [
      {
        sprite: "assets/Putra/putra.png",
        pos   : "center"
      }
    ],
    speaker: "Putra",
    text   : "Kalau gitu kita harus cari tahu siapa yang ambil.",
    goto   : "choice_1",
  },

  // =====================================================
  // CHOICE
  // =====================================================

  {
    id     : "choice_1",
    bg     : "assets/bg_classroom_day.png",

    chars  : [

      {
        sprite: "assets/Andi/andi.png",
        pos   : "left"
      },

      {
        sprite: "assets/Rani/rani.png",
        pos   : "right"
      },

    ],

    speaker: "Andi",

    text   : "Aku harus mulai dari mana ya...",

    choices: [

      {
        text  : "Tanya Rani baik-baik",
        effect: { trust: +10 },
        goto  : "rani_good",
      },

      {
        text  : "Curiga sama Rani",
        effect: { pressure: +10 },
        goto  : "rani_accuse",
      },

      {
        text  : "Cari petunjuk dulu",
        effect: { evidence: +5 },
        goto  : "observe",
      },

    ],

  },

  // =====================================================
  // CABANG
  // =====================================================

  {
    id     : "rani_good",
    bg     : "assets/bg_classroom_day.png",

    chars  : [
      {
        sprite: "assets/Rani/rani.png",
        pos   : "center"
      }
    ],

    speaker: "Rani",

    text   : "Aku terakhir lihat uang itu kemarin sore.",

    goto   : "putra_entry",
  },

  {
    id     : "rani_accuse",
    bg     : "assets/bg_classroom_day.png",

    chars  : [
      {
        sprite: "assets/Rani/rani_angry.png",
        pos   : "center"
      }
    ],

    speaker: "Rani",

    text   : "Hei! Jangan asal nuduh dong!",

    goto   : "putra_entry",
  },

  {
    id     : "observe",
    bg     : "assets/bg_classroom_day.png",

    chars  : [],

    speaker: null,

    text   : "Andi memilih mencari petunjuk lebih dulu.",

    goto   : "putra_entry",
  },

  // =====================================================
  // PUTRA
  // =====================================================

  {
    id     : "putra_entry",
    bg     : "assets/bg_classroom_day.png",

    chars  : [
      {
        sprite: "assets/Putra/putra.png",
        pos   : "right"
      }
    ],

    speaker: "Putra",

    text   : "Di, gue lihat sesuatu kemarin.",

    goto   : "putra_2",
  },

  {
    id     : "putra_2",
    bg     : "assets/bg_classroom_day.png",

    chars  : [

      {
        sprite: "assets/Andi/andi.png",
        pos   : "left"
      },

      {
        sprite: "assets/Putra/putra.png",
        pos   : "right"
      },

    ],

    speaker: "Andi",

    text   : "Apa yang lo lihat?",

    goto   : "putra_3",
  },

  {
    id     : "putra_3",
    bg     : "assets/bg_classroom_day.png",

    chars  : [
      {
        sprite: "assets/Raka/raka.png",
        pos   : "center"
      }
    ],

    speaker: "Putra",

    text   : "Gue lihat Raka dekat meja kas sendirian.",

    goto   : "investigate",
  },

  // =====================================================
  // INVESTIGASI
  // =====================================================

  {
    id     : "investigate",
    bg     : "assets/buku_kas.png",

    chars  : [
      {
        sprite: "assets/Andi/andi.png",
        pos   : "center"
      }
    ],

    speaker: null,

    text   : "Andi mulai menyelidiki buku kas kelas.",

    goto   : "investigate_2",
  },

  {
    id     : "investigate_2",
    bg     : "assets/buku_kas.png",

    chars  : [
      {
        sprite: "assets/Putra/putra.png",
        pos   : "right"
      }
    ],

    speaker: "Putra",

    text   : "Coba cek semua pengeluaran minggu ini.",

    goto   : "investigate_3",
  },

  {
    id     : "investigate_3",
    bg     : "assets/kas.png",

    chars  : [
      {
        sprite: "assets/Andi/andi.png",
        pos   : "left"
      }
    ],

    speaker: "Andi",

    text   : "Hmm... ada nominal yang aneh.",

    goto   : "minigame_kas",
  },

  // =====================================================
  // MINI GAME KAS
  // =====================================================

  {
    id       : "minigame_kas",

    bg       : "assets/kas.png",

    chars    : [],

    speaker  : null,

    text     : "",

    miniGame : "kas",

    goto     : "after_kas_1",
  },

  {
    id     : "after_kas_1",
    bg     : "assets/kas.png",

    chars  : [
      {
        sprite: "assets/Andi/andi.png",
        pos   : "left"
      }
    ],

    speaker: "Andi",

    text   : "Pengeluaran snack sampai Rp150.000?",

    goto   : "after_kas_2",
  },

  {
    id     : "after_kas_2",
    bg     : "assets/buku_kas.png",

    chars  : [
      {
        sprite: "assets/Rani/rani.png",
        pos   : "right"
      }
    ],

    speaker: "Rani",

    text   : "Padahal waktu itu kita cuma beli roti dan air minum.",

    goto   : "after_kas_3",
  },

  {
    id     : "after_kas_3",
    bg     : "assets/buku_kas.png",

    chars  : [
      {
        sprite: "assets/Putra/putra.png",
        pos   : "center"
      }
    ],

    speaker: "Putra",

    text   : "Berarti ada seseorang yang mengubah catatan kas.",

    goto   : "ending_good",
  },

  // =====================================================
  // GOOD ENDING
  // =====================================================

  {
    id     : "ending_good",

    bg     : "assets/bg_classroom_sunset.png",

    chars  : [

      {
        sprite: "assets/Andi/andi_happy.png",
        pos   : "left"
      },

      {
        sprite: "assets/Rani/rani.png",
        pos   : "right"
      },

    ],

    speaker: null,

    text   : "Kasus akhirnya berhasil dipecahkan dan uang kas kembali.",

    goto   : "__credits__",
  },

  // =====================================================
  // BAD ENDING
  // =====================================================

  {
    id     : "ending_bad",

    bg     : "assets/bg_classroom_night.png",

    chars  : [
      {
        sprite: "assets/Andi/andi_sad.png",
        pos   : "center"
      }
    ],

    speaker: null,

    text   : "Pelaku tidak berhasil ditemukan.",

    goto   : "__credits__",
  },

];

// =====================================================
// MINI GAME DATA
// =====================================================

const KAS_DATA = [

  {
    no      : 1,
    ket     : "Snack Rapat",
    nominal : "Rp 150.000",
    error   : true
  },

  {
    no      : 2,
    ket     : "Spidol",
    nominal : "Rp 10.000",
    error   : false
  },

];

// =====================================================
// EXPORT
// =====================================================

if (typeof module !== "undefined") {

  module.exports = {

    SCENES,

    CHARACTERS,

    KAS_DATA,

  };

}