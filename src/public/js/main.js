document.addEventListener('DOMContentLoaded', () => {
    const uploadForm = document.getElementById('upload-form');
    const invoiceImageInput = document.getElementById('invoice-image');
    const resultContainer = document.getElementById('result-container');

    uploadForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        
        const formData = new FormData();
        formData.append('image', invoiceImageInput.files[0]);

        try {
            const response = await fetch('/api/invoice/upload', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const result = await response.json();
            displayResult(result);
        } catch (error) {
            console.error('Error uploading image:', error);
            resultContainer.innerHTML = '<p class="text-red-500">Error uploading image. Please try again.</p>';
        }
    });

    function displayResult(result) {
        resultContainer.innerHTML = `
            <h2 class="text-lg font-bold">Parsed Invoice Data:</h2>
            <pre>${JSON.stringify(result, null, 2)}</pre>
        `;
    }
});