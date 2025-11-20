
        let cart = [];

        document.addEventListener('DOMContentLoaded', () => {
            document.getElementById('view-cart-btn').addEventListener('click', toggleModal);
            // Hide modal when clicking outside
            document.getElementById('cart-modal').addEventListener('click', (e) => {
                if (e.target.id === 'cart-modal') {
                    closeModal();
                }
            });
            updateCartUI(); // Initial render
        });

        function addToCart(id, name, price) {
            const existingItem = cart.find(item => item.id === id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, name, price, quantity: 1 });
            }

            updateCartUI();
            showSuccessMessage();
        }

        function removeFromCart(id) {
            cart = cart.filter(item => item.id !== id);
            updateCartUI();
        }

        function updateQuantity(id, change) {
            const item = cart.find(item => item.id === id);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    removeFromCart(id);
                }
            }
            updateCartUI();
        }

        function updateCartUI() {
            const container = document.getElementById('cart-items-container');
            const totalSpan = document.getElementById('cart-total');
            const countSpan = document.getElementById('cart-count');
            const emptyMessage = document.getElementById('cart-empty-message');

            container.innerHTML = '';
            let total = 0;

            if (cart.length === 0) {
                emptyMessage.classList.remove('hidden');
                container.classList.add('hidden');
            } else {
                emptyMessage.classList.add('hidden');
                container.classList.remove('hidden');
                cart.forEach(item => {
                    const itemTotal = item.price * item.quantity;
                    total += itemTotal;
                    
                    const itemElement = document.createElement('div');
                    itemElement.className = 'flex justify-between items-center p-3 bg-pink-50 rounded-lg';
                    itemElement.innerHTML = `
                        <div class="flex-grow">
                            <p class="font-semibold text-gray-800">${item.name}</p>
                            <p class="text-sm text-gray-500">₱${item.price.toFixed(2)} x ${item.quantity}</p>
                        </div>
                        <div class="flex items-center space-x-2">
                            <button onclick="updateQuantity(${item.id}, -1)" class="w-7 h-7 bg-pink-200 rounded-full text-delight font-bold text-lg hover:bg-pink-300 transition duration-150">-</button>
                            <span class="font-bold w-4 text-center">${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, 1)" class="w-7 h-7 bg-pink-200 rounded-full text-delight font-bold text-lg hover:bg-pink-300 transition duration-150">+</button>
                            <button onclick="removeFromCart(${item.id})" class="ml-3 text-red-500 hover:text-red-700">
                                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3m-3 0h14"></path></svg>
                            </button>
                        </div>
                    `;
                    container.appendChild(itemElement);
                });
            }

            totalSpan.textContent = `₱${total.toFixed(2)}`;
            countSpan.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
        }

        function toggleModal() {
            const modal = document.getElementById('cart-modal');
            if (modal.classList.contains('hidden')) {
                modal.classList.remove('hidden');
                modal.classList.add('flex');
            } else {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        }

        function closeModal() {
            document.getElementById('cart-modal').classList.add('hidden');
            document.getElementById('cart-modal').classList.remove('flex');
        }

        function showSuccessMessage() {
            const msg = document.getElementById('success-message');
            msg.classList.remove('hidden');
            setTimeout(() => {
                msg.classList.add('hidden');
            }, 1500);
        }

        function checkout() {
            if (cart.length === 0) {
                // Use a custom message box instead of alert
                const total = document.getElementById('cart-total').textContent;
                document.getElementById('cart-total').innerHTML = `<span class="text-red-500">Cart is Empty!</span>`;
                setTimeout(() => {
                    document.getElementById('cart-total').textContent = total;
                }, 1500);
                return;
            }

            const total = document.getElementById('cart-total').textContent;
            let orderSummary = `--- New Sweet Delights Order ---\n`;
            orderSummary += `Total Items: ${cart.reduce((sum, item) => sum + item.quantity, 0)}\n`;
            orderSummary += `Products:\n`;
            cart.forEach(item => {
                orderSummary += `- ${item.name} (x${item.quantity}) @ ₱${item.price.toFixed(2)}\n`;
            });
            orderSummary += `\nGRAND TOTAL: ${total}\n`;
            orderSummary += `--------------------------------\n`;

            try {
                // Simulate copying the order to the clipboard for external processing (like messaging the seller)
                const tempTextArea = document.createElement('textarea');
                tempTextArea.value = orderSummary;
                document.body.appendChild(tempTextArea);
                tempTextArea.select();
                document.execCommand('copy');
                document.body.removeChild(tempTextArea);
                
                // Show confirmation in the modal itself
                const container = document.getElementById('cart-items-container');
                container.innerHTML = `
                    <div class="bg-green-50 p-6 rounded-lg text-center">
                        <svg class="w-12 h-12 text-green-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <p class="text-xl font-semibold text-green-700">Order Placed!</p>
                        <p class="text-gray-600 mt-2">Your order summary has been copied to your clipboard. Total: ${total}.</p>
                        <p class="text-sm mt-3">Thank you for your sweet purchase!</p>
                    </div>
                `;
                document.getElementById('cart-total').textContent = '₱0.00';
                document.getElementById('cart-count').textContent = '0';
                cart = []; // Clear the cart after successful "checkout"
            } catch (err) {
                 const container = document.getElementById('cart-items-container');
                 container.innerHTML = `
                    <div class="bg-red-50 p-6 rounded-lg text-center">
                        <svg class="w-12 h-12 text-red-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <p class="text-xl font-semibold text-red-700">Checkout Error</p>
                        <p class="text-gray-600 mt-2">Could not process order. Please try again.</p>
                    </div>
                 `;
                 console.error("Failed to copy text: ", err);
            }
        }