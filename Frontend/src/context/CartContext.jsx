import { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addToCart = (book) => {
        const exist = cart.find(item => item.id === book.id);
        if (exist) {
            setCart(cart.map(item => item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item));
        } else {
            setCart([...cart, { ...book, quantity: 1 }]);
        }
    };

    const removeFromCart = (bookId) => {
        setCart(cart.filter(item => item.id !== bookId));
    };

    const clearCart = () => setCart([]);

    return <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>{children}</CartContext.Provider>;
};
