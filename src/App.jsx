import { useState } from 'react'

function App() {
  // Example articles array
  const articles = [
    { id: 1, title: 'React Basics' },
    { id: 2, title: 'Understanding useState' },
    { id: 3, title: 'Props vs State' }
  ];

  return (
    <>
      <h1>Lista Articoli</h1>
      <ul>
        {articles.map(article => (
          <li key={article.id}>{article.title}</li>
        ))}
      </ul>
    </>
  )
}

export default App
