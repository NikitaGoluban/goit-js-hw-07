const categoriesList = document.querySelector('#categories');
const categoriesItems = categoriesList.querySelectorAll('.item');

// Number of categories
console.log(`Number of categories: ${categoriesItems.length}`);

// Details of each category
categoriesItems.forEach(item => {
    const title = item.querySelector('h2').textContent;
    const elementsCount = item.querySelectorAll('li').length;

    console.log(`Category: ${title}`);
    console.log(`Elements: ${elementsCount}`);  
})

