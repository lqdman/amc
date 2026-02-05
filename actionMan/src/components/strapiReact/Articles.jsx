import React, { useEffect, useState } from "react";
import axios from "axios";

const Articles = () => {
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await axios.get(
          "http://localhost:1337/api/posts?populate=*"
        );
        if (response.data && response.data.data) {
          setArticles(response.data.data);
          console.log("Articles loaded:", response.data.data); // Логируем данные
        } else {
          setError("No articles found");
        }
      } catch (error) {
        setError(error.message);
        console.error("Error fetching articles:", error); // Логируем ошибку
      }
    };

    fetchArticles();
  }, []);

  if (error) {
    return <div>Error: {error}</div>;
  }

  if (articles.length === 0) {
    return <div>No articles available</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Articles</h1>
      {articles.map((article) => {
        if (!article) {
          console.error("Invalid article:", article);
          return null; // Пропустить невалидные данные
        }

        const { id, title, content, image } = article;
        const imageUrl = image?.url; // Обновленный путь к URL изображения

        console.log("Article:", article); // Логируем всю статью
        console.log("Image URL:", imageUrl); // Логируем URL изображения

        return (
          <div key={id} className="mb-4">
            <h2 className="text-2xl font-semibold">{title || "No Title"}</h2>
            <p className="mt-2 whitespace-pre-line">{content}</p>
            {imageUrl && (
              <img
                src={`http://localhost:1337${imageUrl}`}
                alt={title || "Article Image"}
                className="mt-4 w-full max-w-md" // Временные стили
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Articles;
