/**
 * Materials Page - Building materials catalog
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Materials.css';
import Card from '../components/Card';
import Button from '../components/Button';
import materialService from '../services/materialService';
import cartService from '../services/cartService';
import { checkUserAuth } from '../services/userAuthService';
import LoadingSpinner from '../components/LoadingSpinner';
import Modal from '../components/Modal';

const Materials = () => {
    const [materials, setMaterials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedMaterial, setSelectedMaterial] = useState(null);
    const [showQuantityModal, setShowQuantityModal] = useState(false);
    const [quantity, setQuantity] = useState(1);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();

    const categories = ['all', 'cement', 'bricks', 'sand', 'steel', 'aggregates', 'tiles', 'other'];

    useEffect(() => {
        fetchMaterials();
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const response = await checkUserAuth();
            setIsAuthenticated(response.isAuthenticated);
        } catch (error) {
            setIsAuthenticated(false);
        }
    };

    const fetchMaterials = async () => {
        try {
            const response = await materialService.getAllMaterials();
            setMaterials(response.data);
            setLoading(false);
        } catch (err) {
            console.error('Error:', err);
            setLoading(false);
        }
    };

    const filteredMaterials = selectedCategory === 'all'
        ? materials
        : materials.filter(m => m.category === selectedCategory);

    const handleAddToCart = (material) => {
        if (!isAuthenticated) {
            alert('Please login to add items to cart');
            navigate('/login');
            return;
        }
        setSelectedMaterial(material);
        setQuantity(1);
        setShowQuantityModal(true);
    };

    const handleConfirmAddToCart = async () => {
        try {
            await cartService.addToCart(selectedMaterial._id, quantity);
            alert(`Added ${quantity} ${selectedMaterial.unit}(s) of ${selectedMaterial.name} to cart!`);
            setShowQuantityModal(false);
        } catch (error) {
            alert(error);
        }
    };

    if (loading) {
        return <LoadingSpinner fullPage />;
    }

    return (
        <div className="materials-page">
            <section className="page-header">
                <div className="container">
                    <h1>Building Materials</h1>
                    <p>Premium quality materials for all your construction needs</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    {/* Category Filter */}
                    <div className="category-filter">
                        {categories.map(category => (
                            <button
                                key={category}
                                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(category)}
                            >
                                {category.charAt(0).toUpperCase() + category.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* Materials Grid */}
                    <div className="materials-grid">
                        {filteredMaterials.map((material) => (
                            <Card key={material._id} className="material-card" hoverable>
                                <div className="material-image">
                                    <img src={material.image} alt={material.name} />
                                    <span className="material-category">{material.category}</span>
                                </div>
                                <div className="material-info">
                                    <h3>{material.name}</h3>
                                    <p className="material-description">{material.description.substring(0, 100)}...</p>
                                    <div className="material-price">
                                        <span className="price">₹{material.price}</span>
                                        <span className="unit">per {material.unit}</span>
                                    </div>
                                    <div className="material-stock">
                                        {material.inStock ? `✓ ${material.stock} ${material.unit} available` : '✗ Out of Stock'}
                                    </div>
                                    <Button
                                        variant="primary"
                                        fullWidth
                                        onClick={() => handleAddToCart(material)}
                                        disabled={!material.inStock || material.stock === 0}
                                    >
                                        🛒 Add to Cart
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {filteredMaterials.length === 0 && (
                        <div className="no-materials">
                            <p>No materials found in this category.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Quantity Modal */}
            <Modal
                isOpen={showQuantityModal}
                onClose={() => setShowQuantityModal(false)}
                title={`Add ${selectedMaterial?.name} to Cart`}
            >
                <div className="quantity-modal">
                    <p className="modal-price">₹{selectedMaterial?.price} per {selectedMaterial?.unit}</p>
                    <p className="modal-stock">Available: {selectedMaterial?.stock} {selectedMaterial?.unit}</p>
                    
                    <div className="quantity-selector">
                        <label>Quantity:</label>
                        <div className="quantity-controls">
                            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                            <input 
                                type="number" 
                                value={quantity}
                                onChange={(e) => setQuantity(Math.max(1, Math.min(selectedMaterial?.stock || 1, parseInt(e.target.value) || 1)))}
                                min="1"
                                max={selectedMaterial?.stock}
                            />
                            <button onClick={() => setQuantity(Math.min(selectedMaterial?.stock || 1, quantity + 1))}>+</button>
                        </div>
                    </div>
                    
                    <div className="modal-total">
                        <strong>Total: ₹{(selectedMaterial?.price * quantity).toFixed(2)}</strong>
                    </div>
                    
                    <div className="modal-actions">
                        <Button variant="primary" fullWidth onClick={handleConfirmAddToCart}>
                            Confirm Add to Cart
                        </Button>
                        <Button variant="secondary" fullWidth onClick={() => setShowQuantityModal(false)}>
                            Cancel
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default Materials;
