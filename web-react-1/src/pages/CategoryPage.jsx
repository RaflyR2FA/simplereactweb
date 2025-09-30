import { useParams, Link } from 'react-router-dom';
import books from '../utils/books';
import BookCard from '../components/BookCard';

function CategoryPage() {
  const { categorySlug } = useParams();
  
  const categoryName = Object.values(books)
    .map(book => book.category)
    .find(cat => cat.toLowerCase().replace(/\s+/g, '-') === categorySlug);
    
  const filteredBooks = books.filter(book => book.category === categoryName);

  if (!categoryName) {
    return (
        <div className="text-center my-5">
            <h2>Kategori tidak ditemukan.</h2>
            <Link to="/book" className="btn btn-primary mt-3">Kembali ke Halaman Buku</Link>
        </div>
    );
  }

  return (
    <div className="container">
      <div className="text-center py-5">
        <h1 className="fw-light">Kategori: {categoryName}</h1>
        <p className="lead text-body-secondary">Menampilkan semua koleksi buku dari kategori ini.</p>
      </div>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3 mb-5">
        {filteredBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;