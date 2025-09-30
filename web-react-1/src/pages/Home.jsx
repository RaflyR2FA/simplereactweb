import { useNavigate } from "react-router-dom";
import books from '../utils/books';
import BookCard from '../components/BookCard';

function Home() {
  const navigate = useNavigate();
  
  const top10Books = [...books].sort((a, b) => b.sold - a.sold).slice(0, 10);

  return (
    <>
      {/* Heroes */}
      <div id="home" className="container my-5">
        <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-3 border shadow-lg">
          <div className="col-lg-7 p-3 p-lg-5 pt-lg-3">
            <h1 className="display-4 fw-bold lh-1 text-body-emphasis">
              Selamat datang di Bookstore!
            </h1>
            <p className="lead">
              Temukan berbagai koleksi buku terbaik untuk menemani hari-harimu.
              Mulai dari novel, komik, hingga buku pelajaran, semua tersedia di
              sini.
            </p>
          </div>
          <div className="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg">
            <img
              className="rounded-lg-3"
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
              alt="Books"
              width="720"
            />
          </div>
        </div>
      </div>

      {/* Album (Category Section) */}
      <main id="category">
        <section className="py-5 text-center container">
          <div className="row py-lg-5">
            <div className="col-lg-6 col-md-8 mx-auto">
              <h1 className="fw-light">Koleksi Buku</h1>
              <p className="lead text-body-secondary">
                Pilihan buku populer untuk menemani harimu. Dapatkan buku
                favoritmu dengan harga terbaik!
              </p>
            </div>
          </div>
        </section>

        <div className="album py-5 bg-body-tertiary">
          <div className="container">
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
              {[
                {
                  title: "Novel Romantis",
                  desc: "Kisah cinta yang menginspirasi dan menyentuh hati.",
                  image: "https://plus.unsplash.com/premium_photo-1676422355165-d809008b8342?q=80&w=1998&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                  status: "Baru diperbarui",
                },
                {
                  title: "Komik Seru",
                  desc: "Bacaan ringan penuh aksi dan humor.",
                  image: "https://plus.unsplash.com/premium_photo-1676422355165-d809008b8342?q=80&w=1998&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                  status: "Diperbarui 15 menit yang lalu",
                },
                {
                  title: "Buku Sains",
                  desc: "Pelajari hal baru dengan buku-buku sains menarik.",
                  image: "https://plus.unsplash.com/premium_photo-1676422355165-d809008b8342?q=80&w=1998&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                  status: "Diperbarui 10 menit yang lalu",
                },
                {
                  title: "Buku Anak",
                  desc: "Cerita bergambar untuk anak-anak yang penuh warna.",
                  image: "https://plus.unsplash.com/premium_photo-1676422355165-d809008b8342?q=80&w=1998&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                  status: "Diperbarui 3 jam yang lalu",
                },
                {
                  title: "Ensiklopedia",
                  desc: "Koleksi pengetahuan yang lengkap dan informatif.",
                  image: "https://plus.unsplash.com/premium_photo-1676422355165-d809008b8342?q=80&w=1998&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                  status: "Diperbarui 5 menit yang lalu",
                },
                {
                  title: "Biografi Tokoh",
                  desc: "Kisah perjalanan hidup orang-orang hebat.",
                  image: "https://plus.unsplash.com/premium_photo-1676422355165-d809008b8342?q=80&w=1998&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                  status: "Diperbarui 2 hari yang lalu",
                },
              ].map((category, index) => (
                  <div className="col" key={index}>
                    <div className="card shadow-sm">
                      <img
                        src={category.image}
                        alt={category.title}
                        className="bd-placeholder-img card-img-top"
                        width="100%"
                        height="225"
                      />
                      <div className="card-body">
                        <h5>{category.title}</h5>
                        <p className="card-text">{category.desc}</p>
                        <div className="d-flex justify-content-between align-items-center">
                          <div className="btn-group">
                            <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => navigate(`/book/${category.title.toLowerCase().replace(/\s+/g, '-')}`)}>
                              Lihat
                            </button>
                          </div>
                          <small className="text-body-secondary">{category.status}</small>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </main>

      {/* Album (Top 10 Book Section) */}
      <main id="book">
        <section className="py-5 text-center container">
          <div className="row py-lg-5">
            <div className="col-lg-6 col-md-8 mx-auto">
              <h1 className="fw-light">Buku Terlaris</h1>
              <p className="lead text-body-secondary">
                10 buku paling populer pilihan pembaca. Dapatkan buku
                favoritmu sekarang juga!
              </p>
            </div>
          </div>
        </section>

        <div className="album py-5 bg-body-tertiary">
          <div className="container">
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3">
              {top10Books.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default Home;