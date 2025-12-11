const imageSources = [

    'inline_data_0',

    'inline_data_1',

    'inline_data_2',

    'inline_data_3'

];

let currentIndex = 0;

document.addEventListener('DOMContentLoaded', () => {

    const stockChartImg = document.getElementById('stockChart');

    const nextChartBtn = document.getElementById('nextChartBtn');

    if (stockChartImg && nextChartBtn) {

       

        stockChartImg.src = imageSources[currentIndex];

        nextChartBtn.addEventListener('click', () => {

            currentIndex = (currentIndex + 1) % imageSources.length;

            stockChartImg.src = imageSources[currentIndex];

        });

    } else {

        console.error('Image element with ID "stockChart" or button element with ID "nextChartBtn" not found.');

    }

});