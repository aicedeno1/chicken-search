async function searchChicken() {
    const chickenId = document.getElementById('chickenId').value;
    const resultDiv = document.getElementById('result');
    const errorDiv = document.getElementById('error');
    const chickenDataDiv = document.getElementById('chickenData');

    resultDiv.style.display = 'none';
    errorDiv.style.display = 'none';
    chickenDataDiv.innerHTML = '';

    if (!chickenId) {
        errorDiv.textContent = 'Por favor ingrese un ID válido';
        errorDiv.style.display = 'block';
        return;
    }

    try {
        // Cambia esta URL por la de tu app en Render
        const API_URL = window.location.hostname === 'localhost' 
            ? 'http://localhost:3000' 
            : window.location.origin;
        
        const response = await fetch(`${API_URL}/api/chicken/${chickenId}`);
        const result = await response.json();

        if (result.success) {
            displayChickenData(result.data);
            resultDiv.style.display = 'block';
        } else {
            errorDiv.textContent = result.message || 'No se encontró el chicken';
            errorDiv.style.display = 'block';
        }
    } catch (error) {
        errorDiv.textContent = 'Error al conectar con el servidor: ' + error.message;
        errorDiv.style.display = 'block';
    }
}

function displayChickenData(chicken) {
    const chickenDataDiv = document.getElementById('chickenData');
    
    const fields = [
        { label: 'ID', value: chicken._id },
        { label: 'Chicken ID', value: chicken.chickenId },
        { label: 'Nombre', value: chicken.name },
        { label: 'Color', value: chicken.color },
        { label: 'Edad', value: chicken.age },
        { label: 'Moltando', value: chicken.molting ? 'Sí' : 'No' },
        { label: 'Coop ID', value: chicken.coopId || 'null' },
        { label: 'Farm ID', value: chicken.farmId || 'null' },
        { label: 'Creado', value: new Date(chicken.createdAt).toLocaleString() },
        { label: 'Actualizado', value: new Date(chicken.updatedAt).toLocaleString() }
    ];

    fields.forEach(field => {
        const row = document.createElement('div');
        row.innerHTML = `<strong>${field.label}:</strong> ${field.value}`;
        chickenDataDiv.appendChild(row);
    });
}

// Permitir búsqueda con Enter
document.getElementById('chickenId').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchChicken();
    }
});
