from PIL import Image, ImageDraw, ImageFont
import os

# Создаём папку для изображений
os.makedirs('/workspaces/site-/images', exist_ok=True)

# Категории и продукты
products = {
    'jackets': [
        ('jacket1.jpg', 'Jacket'),
        ('hoodie1.jpg', 'Hoodie'),
        ('tshirt1.jpg', 'T-Shirt'),
        ('longsleeve1.jpg', 'Long Sleeve'),
        ('tank1.jpg', 'Tank Top'),
        ('zipper1.jpg', 'Zipper Jacket')
    ],
    'pants': [
        ('sportpants1.jpg', 'Sports Pants'),
        ('jeans1.jpg', 'Jeans'),
        ('shorts1.jpg', 'Shorts'),
        ('denimshorts1.jpg', 'Denim Shorts'),
        ('cargo1.jpg', 'Cargo Pants'),
        ('baggy1.jpg', 'Baggy Pants')
    ],
    'shoes': [
        ('running1.jpg', 'Running Shoes'),
        ('winter1.jpg', 'Winter Boots'),
        ('sneakers1.jpg', 'Sneakers'),
        ('boots1.jpg', 'Boots'),
        ('casual1.jpg', 'Casual Shoes'),
        ('running2.jpg', 'Fast Running Shoes')
    ]
}

colors = {
    'jackets': (50, 50, 50),
    'pants': (80, 80, 80),
    'shoes': (100, 100, 100)
}

for category, items in products.items():
    color = colors[category]
    for filename, label in items:
        img = Image.new('RGB', (500, 500), color=color)
        draw = ImageDraw.Draw(img)
        
        # Добавляем текст
        text = label
        bbox = draw.textbbox((0, 0), text)
        text_width = bbox[2] - bbox[0]
        text_height = bbox[3] - bbox[1]
        
        x = (500 - text_width) // 2
        y = (500 - text_height) // 2
        
        draw.text((x, y), text, fill=(255, 255, 255))
        img.save(f'/workspaces/site-/images/{filename}')
        print(f'Created {filename}')

print('All images created!')
