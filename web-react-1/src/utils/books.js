// Generate angka acak untuk jumlah penjualan
const getRandomSold = () => Math.floor(Math.random() * 500) + 50;

// Generate gambar dengan seed melalui Picsum 
const getImageUrl = (seed) => `https://picsum.photos/seed/${seed}/400/600`;

// Generate 10 buku tiap kategorinya agar lebih banyak (sebagai sample saja)
const books = [
    ...Array.from({ length: 10 }, (_, i) => ({
        id: 100 + i,
        title: `Kisah Cinta ${i + 1}`,
        author: `Penulis Romantis ${i + 1}`,
        year: 2022 + (i % 3),
        description: `Deskripsi novel romantis yang menyentuh hati dan penuh perasaan #${i + 1}.`,
        image: getImageUrl(`romance${i}`),
        category: "Novel Romantis",
        sold: getRandomSold(),
    })),

    ...Array.from({ length: 10 }, (_, i) => ({
        id: 200 + i,
        title: `Petualangan Komik ${i + 1}`,
        author: `Komikus Hebat ${i + 1}`,
        year: 2022 + (i % 3),
        description: `Komik dengan cerita seru, penuh aksi, dan humor yang menggelitik #${i + 1}.`,
        image: getImageUrl(`comic${i}`),
        category: "Komik Seru",
        sold: getRandomSold(),
    })),

    ...Array.from({ length: 10 }, (_, i) => ({
        id: 300 + i,
        title: `Misteri Sains ${i + 1}`,
        author: `Ilmuwan Cerdas ${i + 1}`,
        year: 2022 + (i % 3),
        description: `Buku yang mengupas fakta dan fenomena sains dengan cara yang menarik #${i + 1}.`,
        image: getImageUrl(`science${i}`),
        category: "Buku Sains",
        sold: getRandomSold(),
    })),

    ...Array.from({ length: 10 }, (_, i) => ({
        id: 400 + i,
        title: `Cerita Anak Ceria ${i + 1}`,
        author: `Pencerita Anak ${i + 1}`,
        year: 2022 + (i % 3),
        description: `Cerita bergambar yang mendidik dan menghibur untuk anak-anak #${i + 1}.`,
        image: getImageUrl(`kids${i}`),
        category: "Buku Anak",
        sold: getRandomSold(),
    })),

    ...Array.from({ length: 10 }, (_, i) => ({
        id: 500 + i,
        title: `Ensiklopedia Dunia ${i + 1}`,
        author: `Tim Ahli ${i + 1}`,
        year: 2022 + (i % 3),
        description: `Kumpulan pengetahuan lengkap dan terperinci tentang berbagai topik #${i + 1}.`,
        image: getImageUrl(`encyclopedia${i}`),
        category: "Ensiklopedia",
        sold: getRandomSold(),
    })),

    ...Array.from({ length: 10 }, (_, i) => ({
        id: 600 + i,
        title: `Biografi Inspiratif ${i + 1}`,
        author: `Sejarawan ${i + 1}`,
        year: 2022 + (i % 3),
        description: `Kisah hidup tokoh-tokoh hebat yang menginspirasi dunia #${i + 1}.`,
        image: getImageUrl(`biography${i}`),
        category: "Biografi Tokoh",
        sold: getRandomSold(),
    })),
];

export default books;