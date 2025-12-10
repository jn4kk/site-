from PIL import Image, ImageDraw, ImageFont
import os

os.makedirs('/workspaces/site-/images', exist_ok=True)

# Цвета для разных типов товаров
colors = {
    'jacket': [(50, 50, 50), (30, 30, 30), (60, 60, 60)],  # Серые оттенки для курток
    'hoodie': [(70, 40, 20), (80, 50, 30), (90, 60, 40)],  # Коричневые
    'tshirt': [(255, 100, 100), (200, 80, 80), (220, 100, 100)],  # Красные
    'longsleeve': [(100, 150, 200), (80, 130, 180), (120, 160, 210)],  # Синие
    'tank': [(255, 200, 100), (240, 180, 80), (255, 220, 120)],  # Оранжевые
    'zipper': [(50, 100, 50), (40, 80, 40), (60, 120, 60)],  # Зелёные
    'pants': [(40, 40, 80), (30, 30, 60), (50, 50, 100)],  # Тёмно-синие
    'jeans': [(60, 60, 100), (50, 50, 80), (70, 70, 120)],  # Деним
    'shorts': [(100, 80, 60), (90, 70, 50), (110, 90, 70)],  # Бежевые
    'shoes': [(0, 0, 0), (20, 20, 20), (40, 40, 40)]  # Чёрные
}

products = {
    'jacket1.jpg': ('jacket', '#2D2D2D', 'Куртка'),
    'hoodie1.jpg': ('hoodie', '#4A3728', 'Худи'),
    'tshirt1.jpg': ('tshirt', '#FF6B6B', 'Футболка'),
    'longsleeve1.jpg': ('longsleeve', '#6B9BD1', 'Лонгслив'),
    'tank1.jpg': ('tank', '#FFB84D', 'Майка'),
    'zipper1.jpg': ('zipper', '#4A764A', 'Молния'),
    'sportpants1.jpg': ('pants', '#1E1E3F', 'Спорт-брюки'),
    'jeans1.jpg': ('jeans', '#3C3C64', 'Джинсы'),
    'shorts1.jpg': ('shorts', '#6B5C48', 'Шорты'),
    'denimshorts1.jpg': ('jeans', '#4A4A7A', 'Дenim-шорты'),
    'cargo1.jpg': ('pants', '#2D2D3F', 'Карго'),
    'baggy1.jpg': ('pants', '#1A1A2E', 'Мешковатые'),
    'running1.jpg': ('shoes', '#1a1a1a', 'Беговые'),
    'winter1.jpg': ('shoes', '#2d2d2d', 'Зимние'),
    'sneakers1.jpg': ('shoes', '#0a0a0a', 'Кроссовки'),
    'boots1.jpg': ('shoes', '#1f1f1f', 'Ботинки'),
    'casual1.jpg': ('shoes', '#2a2a2a', 'Повседневные'),
    'running2.jpg': ('shoes', '#151515', 'Быстрые'),
}

for filename, (category, color_hex, label) in products.items():
    # Создаём изображение 400x500px
    img = Image.new('RGB', (400, 500), color_hex)
    draw = ImageDraw.Draw(img)
    
    # Рисуем градиент-подобный эффект (несколько линий разных оттенков)
    from PIL import ImageFilter
    
    # Добавляем форму одежды/обуви как примитивы
    if category == 'jacket':
        # Рисуем форму куртки (прямоугольник с рукавами)
        draw.ellipse([60, 80, 340, 180], fill=(80, 80, 80), outline=(100, 100, 100))
        draw.rectangle([20, 120, 80, 300], fill=(90, 90, 90), outline=(110, 110, 110))
        draw.rectangle([320, 120, 380, 300], fill=(90, 90, 90), outline=(110, 110, 110))
        draw.rectangle([80, 180, 320, 400], fill=(60, 60, 60), outline=(80, 80, 80))
        # Молния по центру
        draw.line([(200, 200), (200, 380)], fill=(150, 150, 150), width=3)
    elif category == 'hoodie':
        # Рисуем худи
        draw.ellipse([80, 60, 320, 160], fill=(150, 90, 50), outline=(180, 120, 80))
        draw.rectangle([50, 150, 350, 450], fill=(140, 80, 40), outline=(170, 110, 70))
        # Карман кенгуру
        draw.rectangle([140, 200, 260, 280], fill=(110, 60, 20), outline=(140, 80, 40))
    elif category in ['tshirt', 'longsleeve', 'tank']:
        # Рисуем футболку
        draw.ellipse([100, 60, 300, 140], fill=(255, 150, 150), outline=(255, 180, 180))
        draw.rectangle([80, 140, 320, 400], fill=(255, 130, 130), outline=(255, 160, 160))
        if category == 'longsleeve':
            draw.rectangle([20, 150, 80, 350], fill=(255, 150, 150))
            draw.rectangle([320, 150, 380, 350], fill=(255, 150, 150))
        elif category == 'tank':
            pass  # Без рукавов
    elif category == 'pants' or category == 'jeans':
        # Рисуем брюки
        draw.rectangle([80, 100, 200, 450], fill=(50, 50, 100) if category == 'jeans' else (50, 100, 50))
        draw.rectangle([200, 100, 320, 450], fill=(40, 40, 90) if category == 'jeans' else (40, 90, 40))
        # Линия между штанинами
        draw.line([(200, 100), (200, 450)], fill=(80, 80, 120) if category == 'jeans' else (80, 140, 80), width=2)
    elif category == 'shoes':
        # Рисуем обувь
        draw.ellipse([100, 150, 300, 250], fill=(40, 40, 40), outline=(80, 80, 80))
        draw.rectangle([80, 240, 320, 380], fill=(30, 30, 30), outline=(70, 70, 70))
        draw.polygon([(120, 380), (280, 380), (300, 420), (100, 420)], fill=(20, 20, 20))
    
    # Добавляем текст
    try:
        # Пытаемся найти шрифт
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 20)
        label_font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 16)
    except:
        font = ImageFont.load_default()
        label_font = ImageFont.load_default()
    
    # Рисуем название товара внизу
    text_width = draw.textlength(label, font=label_font)
    x = (400 - text_width) // 2
    draw.text((x, 430), label, fill=(200, 200, 200), font=label_font)
    
    # Сохраняем изображение
    img.save(f'/workspaces/site-/images/{filename}')
    print(f'✓ Created {filename}')

print('All realistic images created!')
