import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import StarRating from '../components/StarRating';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Товар не найден');
        }
        return response.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleGoBack = () => {
    navigate(-1);
  };

  if (loading) {
    return <div className="loading">Загрузка...</div>;
  }

  if (error || !product) {
    return <div className="error">Ошибка: {error || 'Товар не найден'}</div>;
  }

  return (
    <div className="product-detail-container">
      <button onClick={handleGoBack} className="back-button">
        ← Назад
      </button>
      
      <div className="product-detail-content">
        <div className="product-detail-image-container">
          <img 
            src={product.image} 
            alt={product.title}
            className="product-detail-image"
          />
        </div>
        
        <div className="product-detail-info">
          <h1 className="product-detail-title">{product.title}</h1>
          
          <div className="product-detail-category">
            Категория: <span>{product.category}</span>
          </div>
          
          <StarRating rating={product.rating.rate} />
          
          <div className="product-detail-price">
            ${product.price}
          </div>
          
          <div className="product-detail-description">
            <h2>Описание</h2>
            <p>{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;