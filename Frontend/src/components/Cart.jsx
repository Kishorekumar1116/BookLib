// Add to cart (only for logged in users)
app.post('/cart', (req, res) => {
    const { userId, productId, quantity } = req.body;

    if (!userId || !productId) {
        return res.status(400).json({ error: "User ID and Product ID are required" });
    }

    const sql = "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)";
    db.query(sql, [userId, productId, quantity || 1], (err, result) => {
        if (err) {
            console.error("Error adding to cart:", err);
            return res.status(500).json({ error: "Database error" });
        }
        return res.json({ message: "Item added to cart successfully", cartId: result.insertId });
    });
});

// Get cart items for a user
app.get('/cart/:userId', (req, res) => {
    const { userId } = req.params;

    const sql = `
        SELECT c.id, c.product_id, c.quantity, p.name, p.price
        FROM cart c
        JOIN products p ON c.product_id = p.id
        WHERE c.user_id = ?`;

    db.query(sql, [userId], (err, rows) => {
        if (err) {
            console.error("Error fetching cart:", err);
            return res.status(500).json({ error: "Database error" });
        }
        return res.json(rows);
    });
});
