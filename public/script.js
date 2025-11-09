const API_URL = 'http://localhost:8000/api/products';

let editingProductId = null;

// Fetch and display all products
async function fetchProducts() {
  const res = await fetch(API_URL);
  const products = await res.json();

  const tbody = document.querySelector('#products-table tbody');
  tbody.innerHTML = '';

  products.forEach(p => {
    const row = `
      <tr>
        <td>${p.id}</td>
        <td>${p.name}</td>
        <td>${p.quantity}</td>
        <td>${p.price}</td>
        <td>${p.location}</td>
        <td>${new Date(p.created_at).toLocaleString()}</td>
        <td>
          <button class="btn btn-sm btn-warning me-2" onclick="startEdit(${p.id}, '${p.name}', ${p.quantity}, ${p.price}, '${p.location}')">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteProduct(${p.id})">Delete</button>
        </td>
      </tr>
    `;
    tbody.innerHTML += row;
  });
}

// Add or Update product
document.querySelector('#product-form').addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const quantity = parseInt(document.getElementById('quantity').value.trim());
  const price = parseFloat(document.getElementById('price').value.trim());
  const location = document.getElementById('location').value.trim();

  // ✅ Validation
  if (!name || !location || isNaN(quantity) || isNaN(price)) {
    alert('Please fill out all fields correctly.');
    return;
  }

  if (quantity <= 0 || price <= 0) {
    alert('Quantity and Price must be positive numbers.');
    return;
  }

  const productData = { name, quantity, price, location };

  if (editingProductId) {
    // Update product
    await fetch(`${API_URL}/${editingProductId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData)
    });
    editingProductId = null;
  } else {
    // Add new product
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData)
    });
  }

  e.target.reset();
  fetchProducts();
});

//Alert message on successful product add
function showMessage(msg, type = 'success') {
  document.getElementById('status').innerHTML = `<div class="alert alert-${type}">${msg}</div>`;
  setTimeout(() => {
    document.getElementById('status').innerHTML = '';
  }, 3000);
}
showMessage('Product added successfully!');



// Delete product
async function deleteProduct(id) {
  if (confirm('Are you sure you want to delete this product?')) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    fetchProducts();
  }
}

// Start editing - populate form with product data
function startEdit(id, name, quantity, price, location) {
  document.getElementById('name').value = name;
  document.getElementById('quantity').value = quantity;
  document.getElementById('price').value = price;
  document.getElementById('location').value = location;
  editingProductId = id;
}
const submitBtn = e.submitter;
submitBtn.disabled = true;
setTimeout(() => (submitBtn.disabled = false), 1000);


fetchProducts();


