import React, { useState } from 'react';
import PropTypes from 'prop-types';
import ProductCard from './ProductCard';
import './ProductList.css';

function ProductList({ products, categories, onAddToCart, onViewDetails }) {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('');

    const filteredProducts = products
        .filter(p => selectedCategory === 'all' || p.category === selectedCategory)
        .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase()));

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch (sortBy) {
            case 'price-asc': return a.price - b.price;
            case 'price-desc': return b.price - a.price;
            case 'name-asc': return a.name.localeCompare(b.name);
            case 'name-desc': return b.name.localeCompare(a.name);
            case 'rating-desc': return b.rating - a.rating;
            default: return 0;
        }
    });

    return (
        <div className="product-list-container">
            <div className="header">
                <h1>🛍️ ร้านค้าออนไลน์</h1>
                <p>Lab 3.2 - Components, Props + Challenge</p>
            </div>

            {/* Filters */}
            <div style={{ textAlign: 'center', marginBottom: '15px' }}>
                <label>หมวดหมู่: </label>
                <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                    {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                </select>

                <input 
                    type="text" 
                    placeholder="ค้นหา..." 
                    value={searchQuery} 
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ marginLeft: '10px', padding: '5px' }}
                />

                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ marginLeft: '10px', padding: '5px' }}>
                    <option value="">เรียงลำดับ</option>
                    <option value="price-asc">ราคา: น้อย → มาก</option>
                    <option value="price-desc">ราคา: มาก → น้อย</option>
                    <option value="name-asc">ชื่อ: A → Z</option>
                    <option value="name-desc">ชื่อ: Z → A</option>
                    <option value="rating-desc">Rating: สูง → ต่ำ</option>
                </select>
            </div>

            <div className="products-grid">
                {sortedProducts.length > 0 ? (
                    sortedProducts.map(p => (
                        <ProductCard 
                            key={p.id} 
                            product={p} 
                            onAddToCart={onAddToCart} 
                            onViewDetails={onViewDetails} 
                        />
                    ))
                ) : (
                    <p style={{ textAlign: 'center' }}>ไม่พบสินค้าตามเงื่อนไข</p>
                )}
            </div>
        </div>
    );
}

ProductList.propTypes = {
    products: PropTypes.array.isRequired,
    categories: PropTypes.array.isRequired,
    onAddToCart: PropTypes.func.isRequired,
    onViewDetails: PropTypes.func.isRequired
};

export default ProductList;
