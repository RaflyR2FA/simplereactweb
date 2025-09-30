function BookCard({ book }) {
  return (
    <div className="col">
      <div className="card shadow-sm h-100">
        <img
          src={book.image}
          alt={book.title}
          className="bd-placeholder-img card-img-top"
          width="100%"
          height="320"
          style={{ objectFit: 'cover' }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{book.title}</h5>
          <p className="card-text text-body-secondary">oleh {book.author} ({book.year})</p>
          <p className="card-text flex-grow-1">{book.description}</p>
          <div className="d-flex justify-content-between align-items-center mt-auto">
            <div className="btn-group">
              <button type="button" className="btn btn-sm btn-outline-primary">
                Lihat
              </button>
              <button type="button" className="btn btn-sm btn-outline-success">
                Beli
              </button>
            </div>
            <small className="text-body-secondary">Terjual: {book.sold}</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookCard;