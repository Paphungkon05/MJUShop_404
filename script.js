const products = [];

document.querySelector('form').addEventListener('submit', e => {
    e.preventDefault();

    const category = document.querySelector('#category').value.trim();
    const color = document.querySelector('#color').value.trim();
    const size = document.querySelector('#size').value.trim();
    const price = document.querySelector('#price').value.trim();
    const image = document.querySelector('#image').value.trim();

    if (!category || !price) {
        alert('กรุณากรอกหมวดหมู่และราคาสินค้าให้ครบ');
        return;
    }

    products.push({ category, color, size, price, image });

    e.target.reset();

    renderProductTable();
    alert('บันทึกสินค้าสำเร็จ');
});

function renderProductTable() {
    const tbody = document.querySelector('table tbody');
    tbody.innerHTML = '';

    products.forEach(prod => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
      <td>${prod.category}</td>
      <td>${prod.color || '-'}</td>
      <td>${prod.size || '-'}</td>
      <td>${prod.price}</td>
      <td>${prod.image ? `<img src="${prod.image}" alt="image" style="max-width:50px;">` : '-'}</td>
    `;
        tbody.appendChild(tr);
    });
}
