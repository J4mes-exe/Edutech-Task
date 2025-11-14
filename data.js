// Vocabulary data for all categories with Unsplash images
const vocabulary = {
    colors: [
        { word: 'Red', image: 'https://upload.wikimedia.org/wikipedia/commons/b/b9/Solid_red.png' },
        { word: 'Blue', image: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Solid_blue.png' },
        { word: 'Yellow', image: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Solid_yellow.svg' },
        { word: 'Green', image: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Solid_green.png' },
        { word: 'Orange', image: 'https://upload.wikimedia.org/wikipedia/commons/d/d6/Solid_orange.svg' },
        { word: 'Purple', image: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Solid_purple.svg' },
        { word: 'Pink', image: 'https://upload.wikimedia.org/wikipedia/commons/6/6d/Solid_pink.svg' },
        { word: 'Brown', image: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/Solid_brown.svg' },
        { word: 'Black', image: 'https://upload.wikimedia.org/wikipedia/commons/2/21/Solid_black.svg' },
        { word: 'White', image: 'https://upload.wikimedia.org/wikipedia/commons/7/70/Solid_white.svg' },
        { word: 'Gray', image: 'https://upload.wikimedia.org/wikipedia/commons/b/b3/Solid_gray.png' },
    ],
    animals: [
        {word: 'Cat', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop'},
        {word: 'Dog', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop'},
        {word: 'Bird', image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400&h=400&fit=crop'},
        {word: 'Fish', image: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=400&h=400&fit=crop'},
        {word: 'Elephant', image: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=400&h=400&fit=crop'},
        {word: 'Lion', image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400&h=400&fit=crop'},
        {word: 'Rabbit', image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400&h=400&fit=crop'},
        {word: 'Bear', image: 'https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=400&h=400&fit=crop'},
        {word: 'Monkey', image: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?w=400&h=400&fit=crop'},
        {word: 'Tiger', image: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=400&h=400&fit=crop'},
        {word: 'Frog', image: 'https://images.unsplash.com/photo-1502780402662-acc01c084a25?w=400&h=400&fit=crop'},
    ],
    fruits: [
        {word: 'Apple', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop'},
        {word: 'Banana', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop'},
        {word: 'Orange', image: 'https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?w=400&h=400&fit=crop'},
        {word: 'Grapes', image: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Grapes%2C_Rostov-on-Don%2C_Russia.jpg?w=400&h=400&fit=crop'},
        {word: 'Strawberry', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop'},
        {word: 'Watermelon', image: 'https://cdn.britannica.com/99/143599-050-C3289491/Watermelon.jpg?w=400&h=400&fit=crop'},
        {word: 'Mango', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=400&fit=crop'},
        {word: 'Pineapple', image: 'https://images.unsplash.com/photo-1550828520-4cb496926fc9?w=400&h=400&fit=crop'},
        {word: 'Cherry', image: 'https://images.unsplash.com/photo-1528821128474-27f963b062bf?w=400&h=400&fit=crop'},
        {word: 'Peach', image: 'https://familytreefarms.com/wp-content/uploads/2021/03/PeachWhite.jpg?w=400&h=400&fit=crop'},
        {word: 'Lemon', image: 'https://images.unsplash.com/photo-1590502593747-42a996133562?w=400&h=400&fit=crop'},
        {word: 'Kiwi', image: 'https://images.unsplash.com/photo-1585059895524-72359e06133a?w=400&h=400&fit=crop'}
    ],
    places: [
        {word: 'School', image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=400&fit=crop'},
        {word: 'Home', image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=400&fit=crop'},
        {word: 'Park', image: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Halleyparknovember_b.jpg?w=400&h=400&fit=crop'},
        {word: 'Beach', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=400&fit=crop'},
        {word: 'Zoo', image: 'https://kids.earth.org/wp-content/uploads/2024/05/Untitled-1024-%C3%97-683px-45-900x600.jpg?w=400&h=400&fit=crop'},
        {word: 'Library', image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=400&h=400&fit=crop'},
        {word: 'Store', image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400&h=400&fit=crop'},
        {word: 'Hospital', image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=400&fit=crop'},
        {word: 'Farm', image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=400&h=400&fit=crop'},
        {word: 'Playground', image: 'https://s3-us-west-1.amazonaws.com/ehq-production-us-california/f40c5f18b3a36e49a6f5d3dd1d9526ce36e91002/original/1690314651/a70e88521a19164d83f4e559b6474274_thumbnail_image1.jpg?1690314651?w=400&h=400&fit=crop'},
        {word: 'Garden', image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&h=400&fit=crop'},
        {word: 'Restaurant', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=400&fit=crop'}
    ]
};

// Sentence templates for building exercises
const sentenceTemplates = {
    colors: [
        {template: 'The ___ is ___', answer: 'color'},
        {template: 'I like the color ___', answer: 'color'},
        {template: 'My favorite color is ___', answer: 'color'}
    ],
    animals: [
        {template: 'The ___ is cute', answer: 'animal'},
        {template: 'I see a ___', answer: 'animal'},
        {template: 'The ___ can run', answer: 'animal'}
    ],
    fruits: [
        {template: 'I eat a ___', answer: 'fruit'},
        {template: 'The ___ is sweet', answer: 'fruit'},
        {template: 'I love eating ___', answer: 'fruit'}
    ],
    places: [
        {template: 'I go to the ___', answer: 'place'},
        {template: 'We play at the ___', answer: 'place'},
        {template: 'The ___ is fun', answer: 'place'}
    ]
};