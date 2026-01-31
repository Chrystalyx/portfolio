export const myBooks = [
    { isbn: "9786239726263", title: "Bumi", category: "favorites", cover: "/books/bumi.avif"},
    { isbn: "9786239726287", title: "Bulan", category: "favorites", cover: "/books/bulan.avif" },
    { isbn: "9786239726270", title: "Matahari", category: "favorites", cover: "/books/matahari.jpg" },
    { isbn: "9786239726294", title: "Bintang", category: "favorites", cover: "/books/bintang.avif" },
    { isbn: "9786239987800", title: "Ceros dan Batozar", category: "favorites", cover: "/books/ceros-dan-batozar.avif" },
    { isbn: "9786239987817", title: "Komet", category: "favorites", cover: "/books/komet.avif" },
    { isbn: "9786239987824", title: "Komet Minor", category: "favorites", cover: "/books/komet-minor.jpg" },
    { isbn: "9786239987831", title: "Selena", category: "favorites", cover: "/books/selena.avif" },
    { isbn: "9786239987848", title: "Nebula", category: "favorites", cover: "/books/nebula.avif" },
    { isbn: "9786239987855", title: "Si Putih", category: "favorites", cover: "/books/si-putih.avif" },
    { isbn: "9786239987862", title: "Lumpu", category: "favorites", cover: "/books/lumpu.avif" },
    { isbn: "9786239726249", title: "Bibi Gill", category: "favorites", cover: "/books/bibi-gill.avif" },
    { isbn: "9786239726256", title: "Sagaras", category: "favorites", cover: "/books/sagaras.avif" },
    { isbn: "9786239987893", title: "Matahari Minor", category: "favorites", cover: "/books/matahari-minor.avif" },
    { isbn: "9786238829699", title: "Ily", category: "favorites", cover: "/books/Ily.avif" },
    { isbn: "9786347046017", title: "Aldebaran: Bagian 1", category: "favorites", cover: "/books/aldebaran1.avif" },
    { isbn: "9786347046031", title: "Hana-Tara-Hata", category: "favorites", cover: "/books/hana-tara-hata.avif" },
    { isbn: "9786023758067", title: "Semua Ikan di Langit", category: "read", cover: "/books/semua-ikan-di-langit.avif" },
    { isbn: "9786026682413", title: "Gemina: The Illuminae Files_02", category: "read", cover: "/books/gemina.jpg" },
    { isbn: "9786026940698", title: "I'm Yours", category: "read", cover: "/books/im-yours.jpg" },
    { isbn: "9786022911678", title: "Supernova: Ksatria, Puteri, dan Bintang Jatuh", category: "favorites", cover: "/books/supernova.avif" },
    { isbn: "9786020651927", title: "Funiculi Funicula", category: "read", cover: "/books/funiculi-funicula.avif" },
    { isbn: "9786025508455", title: "Galaksi", category: "read", cover: "/books/galaksi.webp" },
    { isbn: "9786025297298", title: "Giselle", category: "read", cover: "/books/giselle.avif" },
    { isbn: "9786023853786", title: "The Romantics", category: "read", cover: "/books/the-romantics.webp" },
    { isbn: "9786022203919", title: "William", category: "read", cover: "/books/william.jpg" },
    { isbn: "9786239554569", title: "Tentang Kamu", category: "favorites", cover: "/books/tentang-kamu.avif" },
    { isbn: "9786024413132", title: "As Long As The Lemon Trees Grow", category: "read", cover: "/books/as-long-as-the-lemon-trees-grow.avif" },
    { isbn: "9786026486677", title: "Dallergut: Toko Penjual Mimpi", category: "read", cover: "/books/dallergut.avif" },
    { isbn: "9789790243613", title: "Kucing Bernama Dickens", category: "read", cover: "/books/kucing-bernama-dickens.webp" },
    { isbn: "9789797945237", title: "Dark Stories Riddle", category: "read", cover: "/books/dark-stories-riddle.jpg" },
    { isbn: "9786024811723", title: "Nanti Kita Cerita Tentang Hari Ini", category: "favorites", cover: "/books/nanti-kita-cerita-tentang-hari-ini.jpg" },
    { isbn: "9786236197004", title: "Sun And Moon", category: "read", cover: "/books/sun-and-moon.jpg" },
    { isbn: "9789797809485", title: "Jika Kita Tak Pernah Jadi Apa-Apa", category: "read", cover: "/books/jika-kita-tak-pernah-jadi-apa-apa.avif" },
    { isbn: "9786024526986", title: "Sebuah Seni Untuk Bersikap Bodo Amat", category: "read", cover: "/books/sebuah-seni-untuk-bersikap-bodo-amat.avif" }
];

export const spineColors = [
    '#1D546D',
    '#245A72',
    '#2C6177',
    '#34687C',
    '#0F3D4F',
    '#164554',
    '#1A4E5E',
    '#235868',
    '#0B323F',
    '#183E4C',
];

export const getSpineColor = (index) => {
    return spineColors[index % spineColors.length];
};

export const getSpineWidth = (index) => {
    const widths = [24, 28, 32, 36, 40, 44];
    return widths[index % widths.length];
};
