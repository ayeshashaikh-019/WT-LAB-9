$(document).ready(function () {

    // =====================================
    // 1. SHOPPING CART DATA
    // =====================================

    // Store selected products in an object
    const cart = {};

    // Function to format prices
    function formatPrice(amount) {
        return "Rs. " + amount.toLocaleString("en-PK");
    }


    // =====================================
    // 2. DISPLAY SELECTED PRODUCTS
    // =====================================

    function displayCart() {

        const cartItems = $("#cart-items");

        cartItems.empty();

        const selectedProducts = Object.values(cart);

        // Calculate total quantity
        let totalQuantity = 0;

        selectedProducts.forEach(function (item) {
            totalQuantity += item.quantity;
        });

        $("#cart-count").text(
            totalQuantity + (totalQuantity === 1 ? " item" : " items")
        );

        // Display message if cart is empty
        if (selectedProducts.length === 0) {

            const row = $("<tr>");

            $("<td>")
                .attr("colspan", 4)
                .addClass("empty-cart")
                .text("Your cart is empty. Add a product to get started.")
                .appendTo(row);

            cartItems.append(row);

            return;
        }


        // Display each selected product
        selectedProducts.forEach(function (item) {

            const subtotal = item.price * item.quantity;

            const row = $("<tr>");

            $("<td>")
                .text(item.name)
                .appendTo(row);

            $("<td>")
                .text(formatPrice(item.price))
                .appendTo(row);

            $("<td>")
                .text(item.quantity)
                .appendTo(row);

            $("<td>")
                .text(formatPrice(subtotal))
                .appendTo(row);

            cartItems.append(row);

        });

    }


    // =====================================
    // 3. CALCULATE TOTAL PRICE
    // =====================================

    function calculateTotal() {

        let total = 0;

        Object.values(cart).forEach(function (item) {

            total += item.price * item.quantity;

        });

        $("#total-price").text(formatPrice(total));

        return total;
    }


    // =====================================
    // 4. ADD PRODUCTS TO CART
    // USING JQUERY CLICK EVENTS
    // =====================================

    $(".add-to-cart").on("click", function () {

        // Get product information
        const id = String($(this).data("id"));
        const name = String($(this).data("name"));
        const price = Number($(this).data("price"));

        // Validate product information
        if (!id || !name || !Number.isFinite(price) || price <= 0) {

            $("#cart-message").text(
                "Unable to add this product. Please try again."
            );

            return;
        }


        // Check whether product already exists
        if (cart[id]) {

            // Increase quantity if already added
            cart[id].quantity++;

        } else {

            // Add new product to cart
            cart[id] = {
                id: id,
                name: name,
                price: price,
                quantity: 1
            };

        }


        // Update cart display
        displayCart();

        // Automatically update total price
        calculateTotal();

        // Display confirmation message
        $("#cart-message").text(
            name + " successfully added to your cart!"
        );

    });


    // =====================================
    // 5. CALCULATE TOTAL BUTTON
    // =====================================

    $("#calculate-total").on("click", function () {

        const total = calculateTotal();

        $("#cart-message").text(
            "Total calculated successfully: " + formatPrice(total)
        );

    });


    // =====================================
    // 6. CLEAR CART BUTTON
    // =====================================

    $("#clear-cart").on("click", function () {

        // Remove all selected products
        Object.keys(cart).forEach(function (id) {

            delete cart[id];

        });

        // Refresh cart display
        displayCart();

        // Reset total price
        calculateTotal();

        // Display confirmation message
        $("#cart-message").text(
            "Your shopping cart has been cleared!"
        );

    });


    // =====================================
    // 7. INITIAL DISPLAY
    // =====================================

    displayCart();

    calculateTotal();

});