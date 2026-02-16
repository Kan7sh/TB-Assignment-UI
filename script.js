document.addEventListener('DOMContentLoaded', function() {
    fetch('/api/invoice/1')
        .then(resp => {
            if (!resp.ok) throw new Error('Network response was not ok ' + resp.status);
            return resp.json();
        })
        .then(data => {
            const items = data.items || data.Items || [];
            if (!items.length) {
                document.getElementById('invoice-container').textContent = 'No items found';
                return;
            }

            let html = '<ul>';
            items.forEach(item => {
                const name = item.name || item.Name || '';
                const price = (item.price ?? item.Price ?? 0).toFixed(2);
                html += `<li>${name} - $${price}</li>`;
            });
            html += '</ul>';
            document.getElementById('invoice-container').innerHTML = html;
        })
        .catch(err => console.error('Failed to load invoice:', err));
});
