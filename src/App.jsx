import { useState } from 'react'

function App() {
  // Handle delete article
  const handleDelete = (id) => {
    setArticles(articles.filter(article => article.id !== id));
  };
  // State for articles
  const [articles, setArticles] = useState([
    { id: 1, title: 'React Basics' },
    { id: 2, title: 'Understanding useState' },
    { id: 3, title: 'Props vs State' }
  ]);

  // State for new article title
  const [newTitle, setNewTitle] = useState("");

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTitle.trim() === "") return;
    setArticles([
      ...articles,
      { id: Date.now(), title: newTitle }
    ]);
    setNewTitle("");
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4 text-center">Lista Articoli</h1>
      <form onSubmit={handleSubmit} className="mb-4 row g-2 justify-content-center">
        <div className="col-auto">
          <input
            type="text"
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            placeholder="Titolo nuovo articolo"
            className="form-control"
          />
        </div>
        <div className="col-auto">
          <button type="submit" className="btn btn-primary">Aggiungi</button>
        </div>
      </form>
      <ul className="list-group">
        {articles.map(article => (
          <li key={article.id} className="list-group-item d-flex justify-content-between align-items-center">
            <span>{article.title}</span>
            <button
              onClick={() => handleDelete(article.id)}
              className="btn btn-outline-danger btn-sm"
              title="Elimina articolo"
            >
              <span aria-hidden="true">🗑️</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
