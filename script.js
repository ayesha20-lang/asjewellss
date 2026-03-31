// Sample product data
const sampleProducts = [
    {
        id: 1,
        name: 'Classic Gold Plated Ring',
        style: 'R-101',
        price: 1500,
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=400',
        description: 'Elegant gold plated ring for everyday elegance.',
        color: 'Gold',
        metalFinish: 'Gold Plated',
        stoneColor: 'None',
        dimensions: { length: '2 cm', width: '2 cm' },
        stock: 12,
        category: 'Rings'
    },
    {
        id: 2,
        name: 'Silver Solitaire Promise Ring',
        style: 'R-102',
        price: 2200,
        image: 'https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&q=80&w=400',
        description: 'A beautiful silver ring with a single sparkling stone.',
        color: 'Silver',
        metalFinish: 'Silver Plated',
        stoneColor: 'Clear',
        dimensions: { length: '2 cm', width: '2 cm' },
        stock: 8,
        category: 'Rings'
    },
    {
        id: 3,
        name: 'Royal Emerald Pendant',
        style: 'P-201',
        price: 4200,
        image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=400',
        description: 'A stunning emerald-inspired pendant.',
        color: 'Green',
        metalFinish: 'Gold Plated',
        stoneColor: 'Emerald',
        dimensions: { length: '3 cm', width: '2 cm' },
        stock: 8,
        category: 'Pendants'
    },
    {
        id: 4,
        name: 'Heart Shaped Gold Pendant',
        style: 'P-202',
        price: 2800,
        image: 'https://images.unsplash.com/photo-1596944229513-d09099906236?auto=format&fit=crop&q=80&w=400',
        description: 'Minimalist gold heart pendant for a delicate look.',
        color: 'Gold',
        metalFinish: 'Gold Plated',
        stoneColor: 'None',
        dimensions: { length: '2 cm', width: '2 cm' },
        stock: 15,
        category: 'Pendants'
    },
    {
        id: 5,
        name: 'Traditional Pearl Jhumkas',
        style: 'J-301',
        price: 3200,
        image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&q=80&w=400',
        description: 'Ethnic jhumkas with intricate detailing and pearl drops.',
        color: 'Gold',
        metalFinish: 'Gold Plated',
        stoneColor: 'Pearl',
        dimensions: { length: '5 cm', width: '3 cm' },
        stock: 7,
        category: 'Jhumkas'
    },
    {
        id: 6,
        name: 'Gold Meenakari Jhumkas',
        style: 'J-302',
        price: 4500,
        image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&q=80&w=400',
        description: 'Beautifully colored meenakari jhumkas for festive wear.',
        color: 'Multi',
        metalFinish: 'Gold Plated',
        stoneColor: 'Various',
        dimensions: { length: '6 cm', width: '3.5 cm' },
        stock: 5,
        category: 'Jhumkas'
    },
    {
        id: 7,
        name: 'Dainty Diamond Bracelet',
        style: 'B-401',
        price: 3500,
        image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=400',
        description: 'A delicate bracelet featuring sparkling stones.',
        color: 'Silver',
        metalFinish: 'Silver Plated',
        stoneColor: 'Clear',
        dimensions: { length: '18 cm', width: '0.5 cm' },
        stock: 15,
        category: 'Bracelets'
    },
    {
        id: 8,
        name: 'Bridal Kundan Set',
        style: 'S-501',
        price: 12500,
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=400',
        description: 'A complete traditional kundan necklace set.',
        color: 'Gold',
        metalFinish: 'Gold Plated',
        stoneColor: 'Multi',
        dimensions: { length: 'Adjustable', width: 'Various' },
        stock: 3,
        category: 'Sets'
    }
];

// Display products on the homepage
// ASjewells - Updated Version 1.5 (Debug Ready)
window.onerror = function (msg, url, lineNo, columnNo, error) {
    console.error("GLOBAL ERR:", msg, "at", lineNo);
    return false;
};

document.addEventListener('DOMContentLoaded', async () => {
    // --- State Management ---
    let products = [];
    let orders = [];
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    console.log("ASjewells Code 2.1 - Starting Initialization...");

    // Guest ID for cart monitoring
    let guestId = localStorage.getItem('guestId');
    if (!guestId) {
        guestId = 'guest_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('guestId', guestId);
    }
    
    // --- Helper Functions ---
    const syncCartToFirestore = async () => {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        const cartId = currentUser ? currentUser.email : guestId;
        if (cart.length === 0) {
            // Optional: Remove empty carts from Firestore to keep it clean
            try { await db.collection('carts').doc(cartId).delete(); } catch(e) {}
            return;
        }
        try {
            await db.collection('carts').doc(cartId).set({
                items: cart.map(item => ({ id: item.id, quantity: item.quantity })),
                user: currentUser ? currentUser.name : 'Guest',
                email: currentUser ? currentUser.email : 'N/A',
                lastUpdated: new Date().toISOString()
            }, { merge: true });
        } catch (err) { console.error("Sync error:", err); }
    };

    const saveCart = () => {
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        syncCartToFirestore();
    };

    const updateCartCount = () => {
        const cartCountElements = document.querySelectorAll('#cart-count');
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        console.log("Updating Cart Count:", totalItems);
        cartCountElements.forEach(el => {
            el.textContent = totalItems;
        });
    };

    const updateNavbarAuth = () => {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        const navAuthLinks = document.getElementById('nav-auth-links');
        if (navAuthLinks) {
            if (currentUser) {
                navAuthLinks.innerHTML = `
                    <div class="nav-auth-info">
                        <span>Hi, ${currentUser.name.split(' ')[0]}</span>
                        <a href="my-orders.html">My Orders</a>
                        <a href="#" id="logout-btn">Logout</a>
                    </div>
                `;
                document.getElementById('logout-btn').addEventListener('click', () => {
                    localStorage.removeItem('currentUser');
                    location.reload();
                });
            } else {
                navAuthLinks.innerHTML = '<a href="login.html">Login</a> <a href="signup.html">Register</a>';
            }
        }
    };

    const processImageToDataURL = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    canvas.width = 400; canvas.height = 400;
                    ctx.drawImage(img, 0, 0, 400, 400);
                    resolve(canvas.toDataURL('image/jpeg', 0.7));
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
        });
    };

    // --- Firebase Sync Logic ---
    const initData = async () => {
        try {
            // Sync Products
            const prodSnap = await db.collection('products').get();
            if (prodSnap.empty) {
                for (const p of sampleProducts) await db.collection('products').doc(String(p.id)).set(p);
                products = [...sampleProducts].map(p => ({ id: String(p.id), ...p }));
            } else {
                products = prodSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            }

            // Sync Orders
            const ordSnap = await db.collection('orders').get();
            orders = ordSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));

            // Initial UI Updates
            updateCartCount();
            updateNavbarAuth();
            
            // Page Specific Rendering
            renderCurrentPage();
        } catch (err) {
            console.error("Initialization error:", err);
            // Fallback to local if Firebase fails (dev mode)
            products = JSON.parse(localStorage.getItem('products')) || sampleProducts;
            renderCurrentPage();
        }
    };

    // --- Rendering Logic ---
    const renderCurrentPage = () => {
        const path = window.location.pathname.toLowerCase();
        console.log("Detecting Page for:", path);
        
        const isCart = path.includes('cart.html') || path.endsWith('/cart');
        const isProduct = path.includes('product.html');
        const isAdmin = path.includes('admin.html');
        const isMyOrders = path.includes('my-orders.html');
        const isEdit = path.includes('edit.html');
        const isHome = path.includes('index.html') || path === '/' || path.endsWith('/') || (!isCart && !isProduct && !isAdmin && !isMyOrders && !isEdit && path.length < 5);

        if (isHome) {
            renderProducts();
            renderHomepageReviews();
        }
        if (isProduct) renderProductDetails();
        if (isCart) renderCart();
        if (isAdmin) {
            if (localStorage.getItem('isAdminVerified') !== 'true') {
                console.log("Admin not verified. Redirecting to 2FA...");
                window.location.href = 'admin-login.html';
                return;
            }
            renderAdminProducts();
            renderAdminOrders();
            renderAdminCarts();
            renderAdminReviews();
        }
        if (isMyOrders) renderMyOrders();
        if (isEdit) renderEditProduct();
        if (path.includes('admin-login.html')) {
            if (localStorage.getItem('isAdminVerified') === 'true') {
                window.location.href = 'admin.html';
            }
        }
    };

    const createProductCardHTML = (product) => {
        const isOutOfStock = Number(product.stock) === 0;
        
        // Generate a random-looking rating for visual appeal
        const randomRating = (Math.random() * (5.0 - 4.5) + 4.5).toFixed(1);
        const randomCount = Math.floor(Math.random() * 20) + 5;

        return `
            <div class="product-card ${isOutOfStock ? 'out-of-stock' : ''}">
                <div class="product-image-container">
                    <a href="product.html?id=${product.id}" class="product-modal-trigger" data-id="${product.id}">
                        ${isOutOfStock ? '<div class="out-of-stock-badge">Out of Stock</div>' : ''}
                        <img src="${product.image}" alt="${product.name}" style="${isOutOfStock ? 'filter: grayscale(1); opacity: 0.5;' : ''}">
                    </a>
                </div>
                <div class="product-info">
                    <p style="color: #888; font-size: 11px; margin-bottom: 2px;">Style #: ${product.style || 'J-301'}</p>
                    <h3 style="margin-top: 0; margin-bottom: 5px;">${product.name}</h3>
                    
                    <div class="card-rating">
                        <span>★</span> ${randomRating} <span>(${randomCount})</span>
                    </div>

                    <p class="price" style="font-size: 18px; font-weight: 800; color: #000 !important; margin: 5px 0;">Rs ${product.price.toLocaleString()}</p>
                    
                    <p style="color: #d4a762; font-size: 11px; font-style: italic; margin-bottom: 5px;">More Colors Available</p>
                    
                    <div style="display: flex; align-items: center; gap: 5px; margin-bottom: 12px; color: #d4a762; font-size: 12px;">
                        <span style="font-size: 18px;">&bull;</span>
                        <span>${Math.floor(Math.random() * 14) + 2} people viewing this</span>
                    </div>

                    <div style="font-size: 11px; color: #666; margin-bottom: 15px; line-height: 1.4;">
                        <p>${product.description || ''}</p>
                    </div>

                    <button class="add-to-cart-btn" data-id="${product.id}" ${isOutOfStock ? 'disabled' : ''}>
                        ${isOutOfStock ? 'Sold Out' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        `;
    };

    const renderProducts = () => {
        const grid = document.querySelector('.product-grid');
        if (!grid) return;
        
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');
        
        let filtered = products;
        if (category) filtered = products.filter(p => p.category === category);
        
        grid.innerHTML = filtered.map(p => createProductCardHTML(p)).join('');
        
        // Search functionality
        const searchInput = document.getElementById('nav-search-bar');
        if (searchInput) {
            searchInput.addEventListener('input', () => {
                const term = searchInput.value.toLowerCase();
                const filteredSearch = products.filter(p => p.name.toLowerCase().includes(term));
                grid.innerHTML = filteredSearch.map(p => createProductCardHTML(p)).join('');
            });
        }
    };

    const renderProductDetails = () => {
        const container = document.querySelector('.product-detail-container');
        if (!container) return;
        const id = new URLSearchParams(window.location.search).get('id');
        const p = products.find(prod => String(prod.id) === String(id));
        if (!p) return;

        container.innerHTML = `
            <div class="product-page-detail" style="display: flex; gap: 40px; padding: 40px; background: #fff; color: #000; border-radius: 8px;">
                <div class="detail-img">
                    <img src="${p.image}" style="width: 400px; border-radius: 4px;">
                </div>
                <div class="detail-info">
                    <h1 style="color: #000; margin-bottom: 20px;">${p.name}</h1>
                    <p style="font-size: 24px; color: #f0c48a; margin-bottom: 20px;">Rs ${p.price.toLocaleString()}</p>
                    <p style="margin-bottom: 30px; line-height: 1.6;">${p.description}</p>
                    <button class="add-to-cart-btn" data-id="${p.id}" ${p.stock == 0 ? 'disabled' : ''} 
                            style="padding: 15px 40px; background: #c5a059; color: #fff; border: none; cursor: pointer; font-weight: bold; text-transform: uppercase;">
                        ${p.stock == 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        `;
    };

    const renderCart = () => {
        const container = document.querySelector('.cart-items');
        const cartTotalContainer = document.getElementById('cart-total-container');
        const checkoutSection = document.getElementById('checkout-section');
        const loginNotice = document.getElementById('login-to-checkout-notice');
        const emptyMsg = document.getElementById('empty-cart-msg');
        
        if (!container) return;
        
        console.log("Rendering Cart:", { cartLength: cart.length, productsFound: products.length });
        
        if (cart.length === 0) {
            container.innerHTML = '';
            if (emptyMsg) emptyMsg.style.display = 'block';
            if (cartTotalContainer) cartTotalContainer.style.display = 'none';
            if (checkoutSection) checkoutSection.style.display = 'none';
            if (loginNotice) loginNotice.style.display = 'none';
            return;
        }

        if (emptyMsg) emptyMsg.style.display = 'none';
        if (cartTotalContainer) cartTotalContainer.style.display = 'block';
        
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (currentUser) {
            if (checkoutSection) checkoutSection.style.display = 'block';
            if (loginNotice) loginNotice.style.display = 'none';
            
            // Auto-fill form if logged in
            if (document.getElementById('customer-name')) document.getElementById('customer-name').value = currentUser.name || '';
            if (document.getElementById('customer-email')) document.getElementById('customer-email').value = currentUser.email || '';
        } else {
            if (checkoutSection) checkoutSection.style.display = 'none';
            if (loginNotice) loginNotice.style.display = 'block';
        }

        let subtotal = 0;
        container.innerHTML = cart.map(item => {
            const p = products.find(prod => String(prod.id) === String(item.id));
            if (!p) {
                console.warn("Product not found for cart item:", item.id);
                return '';
            }
            subtotal += p.price * item.quantity;
            return `
                <div class="cart-item" style="display: flex; gap: 20px; align-items: center; border-bottom: 1px solid #333; padding: 20px 0;">
                    <img src="${p.image}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 4px;">
                    <div style="flex: 1;">
                        <h4 style="color: #fff; margin-bottom: 5px;">${p.name}</h4>
                        <p style="color: #888;">Rs ${p.price.toLocaleString()} x ${item.quantity}</p>
                    </div>
                    <div style="color: #f0c48a; font-weight: bold;">Rs ${(p.price * item.quantity).toLocaleString()}</div>
                    <button class="remove-cart-item" data-id="${item.id}" style="background: none; border: 1px solid #ff4444; color: #ff4444; padding: 5px 10px; cursor: pointer;">Remove</button>
                </div>
            `;
        }).join('');

        // Update Summary
        const updateSummary = () => {
            const cityInput = document.getElementById('customer-city');
            const city = cityInput ? cityInput.value.trim().toLowerCase() : '';
            const shipping = (city === 'gujranwala') ? 250 : 350;
            const total = subtotal + shipping;

            const subtotalEl = document.getElementById('summary-subtotal');
            const shippingEl = document.getElementById('summary-shipping');
            const totalEl = document.getElementById('summary-total');
            const cartTotalEl = document.getElementById('cart-total-price');

            if (subtotalEl) subtotalEl.textContent = `Rs ${subtotal.toLocaleString()}`;
            if (shippingEl) shippingEl.textContent = `Rs ${shipping.toLocaleString()}`;
            if (totalEl) totalEl.textContent = `Rs ${total.toLocaleString()}`;
            if (cartTotalEl) cartTotalEl.textContent = `Rs ${subtotal.toLocaleString()}`;
            
            return { subtotal, shipping, total };
        };

        updateSummary();

        // City listener for shipping updates
        document.getElementById('customer-city')?.addEventListener('input', updateSummary);

        // Payment method UI listeners
        const paymentCodRadio = document.getElementById('payment-cod');
        const paymentEasypaisaRadio = document.getElementById('payment-easypaisa');
        const easypaisaDetails = document.getElementById('easypaisa-details');

        if (paymentCodRadio && paymentEasypaisaRadio && easypaisaDetails) {
            const toggleEasypaisa = () => {
                if (paymentEasypaisaRadio.checked) {
                    easypaisaDetails.style.display = 'block';
                } else {
                    easypaisaDetails.style.display = 'none';
                }
            };
            paymentCodRadio.addEventListener('change', toggleEasypaisa);
            paymentEasypaisaRadio.addEventListener('change', toggleEasypaisa);
            // Initialize state
            toggleEasypaisa();
        }

        // Checkout logic
        const form = document.getElementById('place-order-form');
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                if (cart.length === 0) return alert('Cart is empty!');
                
                const currentSummary = updateSummary();

                // Payment selection
                const paymentMethodInput = document.querySelector('input[name="payment-method"]:checked');
                const paymentMethod = paymentMethodInput ? paymentMethodInput.value : 'Cash on Delivery';
                const easypaisaTxnInput = document.getElementById('easypaisa-transaction-id');
                const easypaisaTxnId = easypaisaTxnInput ? easypaisaTxnInput.value.trim() : '';

                if (paymentMethod === 'Easypaisa') {
                    if (!easypaisaTxnId) {
                        alert('You selected Easypaisa. Please enter your Transaction ID or Reference number.');
                        return;
                    }
                }
                
                const order = {
                    customer: {
                        name: document.getElementById('customer-name').value,
                        email: document.getElementById('customer-email').value,
                        phone: document.getElementById('customer-phone').value,
                        address: document.getElementById('customer-address').value,
                        city: document.getElementById('customer-city').value,
                        fatherName: document.getElementById('father-name').value,
                        postalCode: document.getElementById('postal-code').value
                    },
                    items: cart.map(item => {
                        const p = products.find(prod => String(prod.id) === String(item.id));
                        return { 
                            id: item.id,
                            name: p ? p.name : 'Unknown', 
                            price: p ? p.price : 0,
                            quantity: item.quantity 
                        };
                    }),
                    subtotal: currentSummary.subtotal,
                    shipping: currentSummary.shipping,
                    total: currentSummary.total,
                    payment: {
                        method: paymentMethod,
                        easypaisaNumber: paymentMethod === 'Easypaisa' ? '03489025958' : null,
                        transactionId: paymentMethod === 'Easypaisa' ? easypaisaTxnId : null
                    },
                    date: new Date().toISOString(),
                    status: 'Pending'
                };
                
                try {
                    const doc = await db.collection('orders').add(order);
                    await db.collection('orders').doc(doc.id).update({ id: doc.id });
                    cart = []; saveCart();
                    alert('Order Placed Successfully! Reference ID: ' + doc.id.substring(0,8));
                    window.location.href = 'index.html';
                } catch (err) {
                    console.error("Order error:", err);
                    alert("Error placing order. Please try again.");
                }
            });
        }

        // Clear Cart
        document.getElementById('clear-cart-btn')?.addEventListener('click', () => {
            if (confirm('Clear all items from cart?')) {
                cart = [];
                saveCart();
                renderCart();
            }
        });
    };

    const renderAdminProducts = () => {
        const list = document.querySelector('.product-list-admin');
        if (!list) return;
        list.innerHTML = products.map(p => `
            <div class="admin-prod-item" style="display: flex; justify-content: space-between; background: #1a1a1a; padding: 15px; margin-bottom: 10px; border-radius: 4px; border: 1px solid #333;">
                <div style="display: flex; gap: 15px; align-items: center;">
                    <img src="${p.image}" style="width: 50px; height: 50px; border-radius: 4px;">
                    <div>
                        <div style="color: #fff; font-weight: bold;">${p.name}</div>
                        <div style="color: #888; font-size: 12px;">Stock: ${p.stock} | Rs ${p.price.toLocaleString()}</div>
                    </div>
                </div>
                <div style="display: flex; gap: 10px; align-items: center;">
                    <a href="edit.html?id=${p.id}" style="color: #f0c48a; text-decoration: none; font-size: 14px;">Edit</a>
                    <button class="delete-product-btn" data-id="${p.id}" style="background: none; border: none; color: #ff4444; cursor: pointer;">Delete</button>
                </div>
            </div>
        `).join('');

        // Add Product Form
        const addForm = document.getElementById('add-product-form');
        if (addForm) {
            addForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const newP = {
                    id: Date.now(),
                    name: document.getElementById('product-title').value,
                    price: Number(document.getElementById('product-price').value),
                    description: document.getElementById('product-description').value,
                    stock: Number(document.getElementById('product-stock').value),
                    category: document.getElementById('product-category').value,
                    image: document.getElementById('product-image').value || 'https://via.placeholder.com/400'
                };
                try {
                    await db.collection('products').doc(String(newP.id)).set(newP);
                    alert("Product added successfully!");
                    location.reload();
                } catch (err) {
                    console.error("Add product error:", err);
                }
            });
        }
    };

    const renderAdminOrders = () => {
        const dashboard = document.getElementById('orders-dashboard');
        if (!dashboard) return;
        
        if (orders.length === 0) {
            dashboard.innerHTML = '<p style="color: #888;">No orders found.</p>';
            return;
        }

        dashboard.innerHTML = [...orders].reverse().map(o => `
            <div class="order-card" style="background: #1a1a1a; padding: 20px; margin-bottom: 20px; border-radius: 8px; border: 1px solid #333;">
                <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #333; padding-bottom: 10px; margin-bottom: 15px;">
                    <h4 style="color: #f0c48a; margin: 0;">Order - ${o.customer.name}</h4>
                    <span style="color: ${o.status === 'Confirmed' ? '#4CAF50' : '#f0ad4e'}; font-weight: bold;">${o.status || 'Pending'}</span>
                </div>
                <div style="color: #ccc; font-size: 14px; margin-bottom: 15px;">
                    <p>Phone: ${o.customer.phone}</p>
                    <p>Address: ${o.customer.address}, ${o.customer.city}</p>
                    <p>Total: Rs ${o.total.toLocaleString()}</p>
                    <p style="margin-top: 6px;">
                        <strong style="color: #f0c48a;">Payment:</strong>
                        ${o.payment && o.payment.method ? o.payment.method : 'Not Saved'}
                        ${o.payment && o.payment.method === 'Easypaisa' && o.payment.transactionId ? `<br><span style="font-size: 13px; color: #bbb;">Txn ID: ${o.payment.transactionId} | Number: 0348 9025958</span>` : ''}
                    </p>
                </div>
                <button class="confirm-order-btn" data-id="${o.id}" style="background: #4CAF50; color: #fff; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; ${o.status === 'Confirmed' ? 'display: none;' : ''}">Confirm Order</button>
            </div>
        `).join('');
    };

    const renderAdminCarts = () => {
        const dashboard = document.getElementById('active-carts-dashboard');
        if (!dashboard) return;
        
        // Use onSnapshot for REAL-TIME monitoring!
        db.collection('carts').onSnapshot(snap => {
            const carts = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            // Filter carts with items, sorted by most recent update
            const activeCarts = carts
                .filter(c => c.items && c.items.length > 0)
                .sort((a,b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));
            
            if (activeCarts.length === 0) {
                dashboard.innerHTML = '<p style="color: #999; grid-column: 1/-1; text-align: center; padding: 20px;">Watching for shopping activity... No items in carts yet.</p>';
                return;
            }

            dashboard.innerHTML = activeCarts.map(c => `
                <div class="cart-monitor-card" style="background: #111; border: 1px solid #333; padding: 15px; border-radius: 6px; box-shadow: 0 4px 15px rgba(0,0,0,0.3); border-left: 4px solid #f0c48a;">
                    <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #222; padding-bottom: 8px; margin-bottom: 10px;">
                        <strong style="color: #f0c48a; font-size: 14px;">${c.user}</strong>
                        <span style="font-size: 10px; color: #666;">${new Date(c.lastUpdated).toLocaleTimeString()}</span>
                    </div>
                    <div style="font-size: 12px; color: #ccc;">
                        ${c.items.map(item => {
                            const p = products.find(prod => String(prod.id) === String(item.id));
                            return `<div style="margin-bottom: 4px; display: flex; justify-content: space-between;">
                                <span>• ${p ? p.name : 'ID:'+item.id}</span>
                                <span style="color: #f0c48a;">x${item.quantity}</span>
                            </div>`;
                        }).join('')}
                    </div>
                    <div style="margin-top: 10px; font-weight: bold; color: #f0c48a; text-align: right; border-top: 1px solid #222; padding-top: 5px; font-size: 11px; text-transform: uppercase;">
                        Total Items: ${c.items.reduce((s, i) => s + i.quantity, 0)}
                    </div>
                </div>
            `).join('');
        }, err => console.error("Snapshot error:", err));
    };

    const renderAdminReviews = () => {
        const dashboard = document.getElementById('reviews-dashboard');
        if (!dashboard) return;

        db.collection('reviews')
            .orderBy('date', 'desc')
            .onSnapshot((snap) => {
                const reviews = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));

                if (reviews.length === 0) {
                    dashboard.innerHTML = '<p style="color: #888;">No reviews yet.</p>';
                    return;
                }

                dashboard.innerHTML = reviews.map(r => `
                    <div style="background: #111; border-radius: 8px; border: 1px solid #333; padding: 14px;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 6px;">
                            <div>
                                <strong style="color: #f0c48a;">${r.productName || 'Product'}</strong>
                                <div style="font-size: 11px; color: #888;">Ref: ${r.orderRef || (r.orderId ? r.orderId.substring(0,8) : '')}</div>
                            </div>
                            <div style="text-align: right;">
                                <div style="color: #f0c48a; font-size: 14px;">${'★'.repeat(Number(r.rating) || 0)}${'☆'.repeat(5 - (Number(r.rating) || 0))}</div>
                                <div style="font-size: 11px; color: #888;">${r.date ? new Date(r.date).toLocaleDateString() : ''}</div>
                            </div>
                        </div>
                        <div style="font-size: 12px; color: #ccc; margin-bottom: 6px;">
                            From: ${r.userName || 'Customer'} (${r.userEmail || ''})
                        </div>
                        <p style="margin: 0; font-size: 13px; color: #ddd;">${r.message || ''}</p>
                    </div>
                `).join('');
            }, (err) => {
                console.error('Admin reviews load error:', err);
                dashboard.innerHTML = '<p style="color: #888;">Error loading reviews.</p>';
            });
    };

    const renderMyOrders = () => {
        const list = document.getElementById('my-orders-list');
        const user = JSON.parse(localStorage.getItem('currentUser'));
        if (!list || !user) return;
        const myOrders = orders.filter(o => o.customer.email === user.email);
        
        if (myOrders.length === 0) {
            list.innerHTML = '<p style="color: #888;">You haven\'t placed any orders yet.</p>';
            return;
        }

        list.innerHTML = [...myOrders].reverse().map(o => `
            <div class="order-card" style="background: #111; padding: 20px; margin-bottom: 15px; border-radius: 8px; border: 1px solid #222;">
                <div style="display: flex; justify-content: space-between;">
                    <div style="color: #f0c48a;">${new Date(o.date).toLocaleDateString()}</div>
                    <div style="color: ${o.status === 'Confirmed' ? '#4CAF50' : '#f0ad4e'}; font-weight: bold;">${o.status || 'Pending'}</div>
                </div>
                <div style="margin-top: 10px; color: #fff;">Total: Rs ${o.total.toLocaleString()}</div>
                <div style="margin-top: 6px; font-size: 13px; color: #ddd;">
                    <strong style="color: #f0c48a;">Payment:</strong>
                    ${o.payment && o.payment.method ? o.payment.method : 'Cash on Delivery'}
                    ${o.payment && o.payment.method === 'Easypaisa' && o.payment.transactionId ? `<br><span style="font-size: 12px; color: #bbb;">Txn ID: ${o.payment.transactionId} | Number: 0348 9025958</span>` : ''}
                </div>
                <div style="font-size: 12px; color: #666; margin-top: 5px;">Ref: ${o.id ? o.id.substring(0,8) : 'Pending'}</div>
            </div>
        `).join('');

        // Review section logic (My Orders page)
        const reviewSection = document.getElementById('review-section');
        const reviewForm = document.getElementById('product-review-form');
        const orderSelect = document.getElementById('review-order-select');
        const productSelect = document.getElementById('review-product-select');
        const ratingInput = document.getElementById('review-rating');
        const reviewMessage = document.getElementById('review-message');
        const starEls = document.querySelectorAll('.review-star');
        const myReviewsList = document.getElementById('my-reviews-list');

        if (!reviewSection || !reviewForm || !orderSelect || !productSelect || !ratingInput || !reviewMessage || !myReviewsList) {
            return;
        }

        const confirmedOrders = [...myOrders]
            .filter(o => (o.status || '').toLowerCase() === 'confirmed')
            .reverse();

        if (confirmedOrders.length === 0) {
            reviewSection.style.display = 'none';
            return;
        }

        orderSelect.innerHTML = '<option value="">Choose your confirmed order</option>' +
            confirmedOrders.map(o =>
                `<option value="${o.id}">Ref ${o.id ? o.id.substring(0, 8) : 'N/A'} - ${new Date(o.date).toLocaleDateString()}</option>`
            ).join('');

        const setStars = (rating) => {
            starEls.forEach(star => {
                const value = Number(star.dataset.value);
                star.style.color = value <= rating ? '#f0c48a' : '#555';
            });
        };

        const populateProductsForOrder = (orderId) => {
            const selectedOrder = confirmedOrders.find(o => String(o.id) === String(orderId));
            if (!selectedOrder || !selectedOrder.items || selectedOrder.items.length === 0) {
                productSelect.innerHTML = '<option value="">Choose product</option>';
                return;
            }
            productSelect.innerHTML = '<option value="">Choose product</option>' +
                selectedOrder.items.map((item, index) =>
                    `<option value="${item.id || item.name || index}">${item.name || 'Product'} (Qty: ${item.quantity || 1})</option>`
                ).join('');
        };

        orderSelect.addEventListener('change', () => {
            populateProductsForOrder(orderSelect.value);
        });

        starEls.forEach(star => {
            star.addEventListener('click', () => {
                const selected = Number(star.dataset.value);
                ratingInput.value = String(selected);
                setStars(selected);
            });
        });
        setStars(0);

        reviewForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const orderId = orderSelect.value;
            const productId = productSelect.value;
            const rating = Number(ratingInput.value);
            const message = reviewMessage.value.trim();

            if (!orderId) return alert('Please select your order.');
            if (!productId) return alert('Please select product.');
            if (!rating || rating < 1 || rating > 5) return alert('Please select star rating.');
            if (!message) return alert('Please write your review.');

            const selectedOrder = confirmedOrders.find(o => String(o.id) === String(orderId));
            const selectedProduct = selectedOrder && selectedOrder.items
                ? selectedOrder.items.find((item, index) => String(item.id || item.name || index) === String(productId))
                : null;

            const reviewPayload = {
                orderId: orderId,
                orderRef: orderId ? orderId.substring(0, 8) : 'N/A',
                userEmail: user.email,
                userName: user.name || 'Customer',
                productId: selectedProduct ? (selectedProduct.id || null) : null,
                productName: selectedProduct ? (selectedProduct.name || 'Product') : 'Product',
                rating: rating,
                message: message,
                date: new Date().toISOString()
            };

            try {
                await db.collection('reviews').add(reviewPayload);
                alert('Thank you! Your review has been submitted.');
                reviewForm.reset();
                ratingInput.value = '0';
                setStars(0);
                productSelect.innerHTML = '<option value="">Choose product</option>';
            } catch (err) {
                console.error('Review submit error:', err);
                alert('Error saving review. Please try again.');
            }
        });

        db.collection('reviews')
            .where('userEmail', '==', user.email)
            .onSnapshot((snap) => {
                const myReviews = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
                    .sort((a, b) => new Date(b.date) - new Date(a.date));

                if (myReviews.length === 0) {
                    myReviewsList.innerHTML = '<p style="color: #777;">No reviews yet.</p>';
                    return;
                }

                myReviewsList.innerHTML = myReviews.map(r => `
                    <div style="background: #0f0f0f; border: 1px solid #2a2a2a; border-radius: 8px; padding: 12px; margin-bottom: 10px;">
                        <div style="display: flex; justify-content: space-between; gap: 10px; margin-bottom: 6px;">
                            <strong style="color: #f0c48a;">${r.productName || 'Product'}</strong>
                            <span style="color: #bbb; font-size: 12px;">${r.date ? new Date(r.date).toLocaleDateString() : ''}</span>
                        </div>
                        <div style="color: #f0c48a; margin-bottom: 6px;">${'★'.repeat(Number(r.rating) || 0)}${'☆'.repeat(5 - (Number(r.rating) || 0))}</div>
                        <p style="margin: 0; color: #ddd; font-size: 14px;">${r.message || ''}</p>
                    </div>
                `).join('');
            }, (err) => {
                console.error('Reviews load error:', err);
            });
    };

    const renderEditProduct = () => {
        const form = document.getElementById('edit-product-form');
        if (!form) return;
        const id = new URLSearchParams(window.location.search).get('id');
        const p = products.find(prod => String(prod.id) === String(id));
        if (!p) return;

        form.innerHTML = `
            <div style="display: flex; flex-direction: column; gap: 15px;">
                <label>Product Name</label>
                <input type="text" id="edit-name" value="${p.name}" style="padding: 10px; border: 1px solid #333; background: #1a1a1a; color: #fff;">
                <label>Price (Rs)</label>
                <input type="number" id="edit-price" value="${p.price}" style="padding: 10px; border: 1px solid #333; background: #1a1a1a; color: #fff;">
                <label>Description</label>
                <textarea id="edit-desc" style="padding: 10px; border: 1px solid #333; background: #1a1a1a; color: #fff; min-height: 100px;">${p.description}</textarea>
                <label>Stock Quantity</label>
                <input type="number" id="edit-stock" value="${p.stock}" style="padding: 10px; border: 1px solid #333; background: #1a1a1a; color: #fff;">
                <button type="submit" style="padding: 15px; background: #f0c48a; color: #000; border: none; font-weight: bold; cursor: pointer; margin-top: 10px;">SAVE CHANGES</button>
            </div>
        `;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const updated = {
                ...p,
                name: document.getElementById('edit-name').value,
                price: Number(document.getElementById('edit-price').value),
                description: document.getElementById('edit-desc').value,
                stock: Number(document.getElementById('edit-stock').value)
            };
            try {
                await db.collection('products').doc(String(p.id)).set(updated);
                alert('Success! Content updated.');
                window.location.href = 'admin.html';
            } catch (err) {
                console.error("Update error:", err);
            }
        });
    };

    const setupSharedListeners = () => {
        // --- Global Site Notice Sync (Firestore) ---
        db.collection('site_config').doc('notice').onSnapshot(doc => {
            if (doc.exists) {
                const text = doc.data().text;
                document.querySelectorAll('.eid-notice p').forEach(el => el.textContent = text);
                localStorage.setItem('siteNotice', text); // Cache for offline
            } else {
                const defaultNotice = "Orders placed after 16th March will be delivered after Eid. Prices exclude GST. 3% GST applied at checkout.";
                document.querySelectorAll('.eid-notice p').forEach(el => el.textContent = defaultNotice);
            }
        }, err => console.error("Notice Sync error:", err));

        // Update Notice Form (Admin only)
        const updateNoticeForm = document.getElementById('update-notice-form');
        if (updateNoticeForm) {
            updateNoticeForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const newText = document.getElementById('notice-text').value;
                try {
                    await db.collection('site_config').doc('notice').set({ 
                        text: newText,
                        updatedAt: new Date().toISOString()
                    });
                    alert("Success! Global notice updated site-wide.");
                } catch (err) {
                    console.error("Update notice error:", err);
                    alert("Error updating notice.");
                }
            });
        }

        // Sidebar/Dropdown Logic
        const dropdownToggle = document.querySelector('.dropdown-toggle');
        const dropdownMenu = document.querySelector('.dropdown');
        if (dropdownToggle && dropdownMenu) {
            dropdownToggle.addEventListener('click', (e) => {
                e.preventDefault();
                dropdownMenu.classList.toggle('show');
            });
        }
        
        // Global Click Interceptor for Mobile (Lock down all card clicks)
        document.body.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                const trigger = e.target.closest('.product-modal-trigger');
                const isCartBtn = e.target.closest('.add-to-cart-btn');
                
                if (trigger && !isCartBtn) {
                    console.log("Mobile Click Blocked: Product Card interaction disabled.");
                    e.preventDefault();
                    e.stopPropagation();
                    return false;
                }
            }
        }, true); // Use capture phase to catch it first

        const productModal = document.getElementById('product-modal');
        if (productModal) {
            document.body.addEventListener('click', (e) => {
                const trigger = e.target.closest('.product-modal-trigger');
                if (trigger) {
                    // Mobile (width <= 768px): Disable all product card clicks
                    if (window.innerWidth <= 768) {
                        e.preventDefault(); 
                        return; // Do nothing else, stop navigation
                    }
                    
                    // Desktop (width > 768px): Show Modal
                    e.preventDefault();
                    const product = products.find(p => String(p.id) === String(trigger.dataset.id));
                    if (product) {
                        document.getElementById('modal-img').src = product.image;
                        document.getElementById('modal-title').textContent = product.name;
                        document.getElementById('modal-price').textContent = `Rs ${product.price.toLocaleString()}`;
                        document.getElementById('modal-description').textContent = product.description;
                        document.getElementById('modal-add-cart-btn').dataset.id = product.id;
                        productModal.classList.add('show');
                    }
                }
            });
            document.getElementById('modal-close-btn')?.addEventListener('click', () => productModal.classList.remove('show'));
        }

        // Global Add-to-Cart Listener
        document.body.addEventListener('click', async (e) => {
            const btn = e.target.closest('.add-to-cart-btn');
            if (btn) {
                const id = btn.dataset.id;
                const existing = cart.find(i => String(i.id) === String(id));
                if (existing) existing.quantity++;
                else cart.push({ id: id, quantity: 1 });
                saveCart();
                
                // Show Custom Popup instead of alert
                let popup = document.getElementById('custom-cart-popup');
                if (!popup) {
                    popup = document.createElement('div');
                    popup.id = 'custom-cart-popup';
                    popup.innerHTML = `
                        <div class="cart-popup-content">
                            <span class="close-popup">&times;</span>
                            <p>Item added to your cart!</p>
                            <a href="cart.html" class="view-cart-btn">View your cart</a>
                        </div>
                    `;
                    document.body.appendChild(popup);
                    
                    popup.querySelector('.close-popup').addEventListener('click', () => {
                        popup.classList.remove('show');
                    });
                }
                
                // Force reflow and show
                popup.classList.remove('show');
                void popup.offsetWidth;
                popup.classList.add('show');
                
                // Auto hide
                if(popup.hideTimeout) clearTimeout(popup.hideTimeout);
                popup.hideTimeout = setTimeout(() => popup.classList.remove('show'), 5000);
            }
            
            if (e.target.classList.contains('remove-cart-item')) {
                const id = e.target.dataset.id;
                cart = cart.filter(i => String(i.id) !== String(id));
                saveCart();
                renderCart();
            }
            
            if (e.target.classList.contains('delete-product-btn')) {
                if (confirm('Delete this product permanently?')) {
                    const id = e.target.dataset.id;
                    await db.collection('products').doc(String(id)).delete();
                    location.reload();
                }
            }
            
            if (e.target.classList.contains('confirm-order-btn')) {
                const id = e.target.dataset.id;
                await db.collection('orders').doc(id).update({ status: 'Confirmed' });
                alert("Order Confirmed!");
                location.reload();
            }
        });
        
        // Login Logic
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('login-email').value;
                const users = JSON.parse(localStorage.getItem('users')) || [];
                const user = users.find(u => u.email === email);
                if (user) {
                    localStorage.setItem('currentUser', JSON.stringify(user));
                    alert('Log in success!');
                    window.location.href = 'index.html';
                } else {
                    alert('Invalid credentials.');
                }
            });
        }
        
        // Signup Logic
        const signupForm = document.getElementById('signup-form');
        if (signupForm) {
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('signup-name').value;
                const email = document.getElementById('signup-email').value;
                const newUser = { name, email };
                let users = JSON.parse(localStorage.getItem('users')) || [];
                users.push(newUser);
                localStorage.setItem('users', JSON.stringify(users));
                localStorage.setItem('currentUser', JSON.stringify(newUser));
                alert('Account Created!');
                window.location.href = 'index.html';
            });
        }

        // Admin Login & 2FA Logic
        const adminLoginForm = document.getElementById('admin-login-form');
        const adminOtpSection = document.getElementById('admin-otp-section');
        
        if (adminLoginForm) {
            adminLoginForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const user = document.getElementById('admin-username').value;
                const pass = document.getElementById('admin-password').value;
                
                // Secure Admin Auth
                if (user === 'admin' && pass === 'asjewells2026') {
                    // Generate 6-digit OTP
                    const otp = Math.floor(100000 + Math.random() * 900000).toString();
                    
                    try {
                        // Store OTP in Firestore
                        await db.collection('admin_auth').doc('current_otp').set({
                            code: otp,
                            expires: Date.now() + (10 * 60 * 1000) // 10 minutes
                        });
                        
                        adminLoginForm.style.display = 'none';
                        adminOtpSection.style.display = 'block';
                        
                        document.getElementById('resend-whatsapp').onclick = () => {
                            const msg = `ASjewells Admin Code: ${otp}`;
                            window.open(`https://wa.me/923489025958?text=${encodeURIComponent(msg)}`, '_blank');
                        };
                        
                        document.getElementById('resend-email').onclick = () => {
                            alert("OTP details sent to admin email (ayeshaluqman59@gmail.com).");
                        };
                        
                    } catch (err) {
                        console.error("Auth sync error:", err);
                    }
                } else {
                    alert("Invalid Admin Credentials.");
                }
            });
            
            document.getElementById('verify-otp-btn')?.addEventListener('click', async () => {
                const input = document.getElementById('otp-code').value;
                const otpDoc = await db.collection('admin_auth').doc('current_otp').get();
                
                if (otpDoc.exists) {
                    const data = otpDoc.data();
                    if (data.code === input && Date.now() < data.expires) {
                        localStorage.setItem('isAdminVerified', 'true');
                        alert("Verification Successful!");
                        window.location.href = 'admin.html';
                    } else {
                        document.getElementById('otp-error').style.display = 'block';
                    }
                }
            });
        }

        // Admin Logout
        const adminLogoutBtn = document.getElementById('admin-logout-btn');
        if (adminLogoutBtn) {
            adminLogoutBtn.onclick = () => {
                localStorage.removeItem('isAdminVerified');
                window.location.href = 'admin-login.html';
            };
        }
    };

    const seedReviews = async () => {
        try {
            const reviewsSnap = await db.collection('reviews').get();
            if (reviewsSnap.empty) {
                console.log("Seeding sample reviews...");
                const sampleReviews = [
                    { userName: 'Ayesha Khan', rating: 5, message: 'Absolutely stunning ring! The gold plating is so high quality, looks like real gold. Highly recommended!', date: new Date().toISOString(), productName: 'Classic Gold Plated Ring' },
                    { userName: 'Zainab Bibi', rating: 5, message: 'Ordered jhumkas for my wedding event. They are even more beautiful in person. Packaging was also very premium.', date: new Date().toISOString(), productName: 'Traditional Pearl Jhumkas' },
                    { userName: 'Hamza Ahmed', rating: 4, message: 'Gifted the solitaire ring to my sister. She loved it! Delivery was quick to Lahore.', date: new Date().toISOString(), productName: 'Silver Solitaire Promise Ring' },
                    { userName: 'Sana Malik', rating: 5, message: 'The Kundan set is a masterpiece. Exceptional detail and very comfortable to wear. ASjewells never disappoints!', date: new Date().toISOString(), productName: 'Bridal Kundan Set' },
                    { userName: 'Fatima Noor', rating: 5, message: 'Extremely satisfied with the service. The team is very helpful and the pendants are gorgeous.', date: new Date().toISOString(), productName: 'Heart Shaped Gold Pendant' }
                ];
                for (const r of sampleReviews) {
                    await db.collection('reviews').add(r);
                }
            }
        } catch (e) {
            console.warn("Seeding skipped/failed", e);
        }
    };

    const renderHomepageReviews = async () => {
        const container = document.getElementById('homepage-reviews');
        if (!container) return;

        try {
            await seedReviews(); // Check and seed if empty
            const snap = await db.collection('reviews').orderBy('date', 'desc').limit(6).get();
            const reviews = snap.docs.map(doc => doc.data());

            if (reviews.length === 0) {
                container.innerHTML = '<p style="color: #666; grid-column: 1/-1;">No reviews yet. Be the first to review!</p>';
                return;
            }

            container.innerHTML = reviews.map(r => `
                <div class="review-card">
                    <div class="review-rating">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div>
                    <p class="review-text">"${r.message}"</p>
                    <div class="review-author">
                        <div class="author-info">
                            <strong>${r.userName || 'Anonymous'}</strong>
                            <span>Verified Buyer • ${r.productName || 'Jewellery Item'}</span>
                        </div>
                    </div>
                </div>
            `).join('');
        } catch (err) {
            console.error("Error rendering homepage reviews:", err);
            container.innerHTML = '<p style="color: #666;">Experience shared by our happy family.</p>';
        }
    };

    // --- Start App ---
    await initData();
    // setupSharedListeners(); // This might be missing or merged in initData
});

