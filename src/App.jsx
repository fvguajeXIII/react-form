import { useState } from 'react'

function App() {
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
    <>
      <h1>Lista Articoli</h1>
      <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          value={newTitle}
          onChange={e => setNewTitle(e.target.value)}
          placeholder="Titolo nuovo articolo"
        />
        <button type="submit">Aggiungi</button>
      </form>
      <ul>
        {articles.map(article => (
          <li key={article.id}>{article.title}</li>
        ))}
      </ul>
    </>
  )
}

export default App
