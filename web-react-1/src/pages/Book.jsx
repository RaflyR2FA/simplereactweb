import { useState } from 'react';
import { Link } from 'react-router-dom';
import allBooks from '../utils/books';
import BookCard from '../components/BookCard';

function Book() {
  const [books, setBooks] = useState(allBooks);
  const [showForm, setShowForm] = useState(false);
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    year: new Date().getFullYear(),
    category: 'Pilih Kategori',
    description: '',
  });

  const booksByCategory = books.reduce((acc, book) => {
    acc[book.category] = acc[book.category] || [];
    acc[book.category].push(book);
    return acc;
  }, {});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewBook({ ...newBook, [name]: value });
  };

  const handleAddBook = (e) => {
    e.preventDefault();

    if (newBook.category === "Pilih Kategori") {
      alert("Silakan pilih kategori buku terlebih dahulu!");
      return;
    }

    const categoryBooks = books.filter((b) => b.category === newBook.category);
    const lastId = categoryBooks.length > 0 
      ? Math.max(...categoryBooks.map((b) => b.id)) 
      : 0;
    
    const categoryPrefix = {
      "Novel Romantis": { base: 100, key: "romance" },
      "Komik Seru": { base: 200, key: "comic" },
      "Buku Sains": { base: 300, key: "science" },
      "Buku Anak": { base: 400, key: "kids" },
      "Ensiklopedia": { base: 500, key: "encyclopedia" },
      "Biografi Tokoh": { base: 600, key: "biography" },
    };

    const prefix = categoryPrefix[newBook.category] || { base: 999, key: "other" };
    const newIndex = lastId ? lastId - prefix.base + 1 : 0;

    const bookToAdd = {
      ...newBook,
      id: prefix.base + newIndex,
      sold: 0,
      image: `https://picsum.photos/seed/${prefix.key}${newIndex}/400/600`,
    };

    setBooks([bookToAdd, ...books]);
    setShowForm(false);
    setNewBook({
      title: "",
      author: "",
      year: 2025,
      category: "Pilih Kategori",
      description: "",
    });
  };

  return (
    <div className="container">
      {/* Tombol Tambah Buku */}
      <div className="text-center my-4">
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Tutup Form Tambah Buku' : 'Tambah Buku Baru'}
        </button>
      </div>

      {/* Form Tambah Buku */}
      {showForm && (
        <div className="row justify-content-center mb-5">
          <div className="col-md-8">
            <div className="card p-4">
              <h3 className="mb-3 text-center">Form Buku Baru</h3>
              <form onSubmit={handleAddBook}>
                <div className="mb-3">
                  <input type="text" name="title" value={newBook.title} onChange={handleInputChange} className="form-control" placeholder="Judul Buku" required />
                </div>
                <div className="mb-3">
                  <input type="text" name="author" value={newBook.author} onChange={handleInputChange} className="form-control" placeholder="Penulis" required />
                </div>
                <div className="row mb-3">
                  <div className="col">
                    <input type="number" name="year" value={newBook.year} onChange={handleInputChange} className="form-control" placeholder="Tahun Terbit" required />
                  </div>
                  <div className="col">
                    <select name="category" value={newBook.category} onChange={handleInputChange} className="form-select">
                      <option value="Pilih Kategori" disabled>Pilih Kategori</option>
                      {Object.keys(booksByCategory).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                  </div>
                </div>
                <div className="mb-3">
                  <textarea name="description" value={newBook.description} onChange={handleInputChange} className="form-control" rows="3" placeholder="Deskripsi Singkat" required></textarea>
                </div>
                <button type="submit" className="btn btn-success w-100">Simpan Buku</button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Tampilan Buku per Kategori */}
      {Object.entries(booksByCategory).map(([category, bookList]) => (
        <div key={category} className="mb-5">
          <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
            <h2 className="fw-light">{category}</h2>
            <Link to={`/book/${category.toLowerCase().replace(/\s+/g, '-')}`} className="btn btn-sm btn-outline-secondary">
              Lihat Semua
            </Link>
          </div>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 row-cols-lg-5 g-3">
            {bookList.slice(0, 5).map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Book;
