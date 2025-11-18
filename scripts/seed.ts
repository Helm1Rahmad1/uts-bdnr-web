import mongoose from 'mongoose'
import bcrypt from 'bcrypt'

// Models
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  passwordHash: String,
  role: String,
  phone: String,
  avatar: String,
  createdAt: { type: Date, default: Date.now },
})

const categorySchema = new mongoose.Schema({
  name: String,
  slug: String,
  description: String,
  icon: String,
  createdAt: { type: Date, default: Date.now },
})

const brandSchema = new mongoose.Schema({
  name: String,
  slug: String,
  logo: String,
  description: String,
  createdAt: { type: Date, default: Date.now },
})

const productSchema = new mongoose.Schema({
  name: String,
  slug: String,
  description: String,
  images: [String],
  category: mongoose.Schema.Types.ObjectId,
  brand: mongoose.Schema.Types.ObjectId,
  sizes: [String],
  condition: String,
  price: Number,
  originalPrice: Number,
  stock: Number,
  sold: Number,
  avgRating: Number,
  ratingCount: Number,
  tags: [String],
  featured: Boolean,
  isActive: Boolean,
  createdAt: { type: Date, default: Date.now },
})

const User = mongoose.model('User', userSchema)
const Category = mongoose.model('Category', categorySchema)
const Brand = mongoose.model('Brand', brandSchema)
const Product = mongoose.model('Product', productSchema)

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI as string)
    console.log('Connected to MongoDB')

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Brand.deleteMany({}),
      Product.deleteMany({}),
    ])
    console.log('Cleared existing data')

    // Create users
    const hashedPassword = await bcrypt.hash('password123', 10)
    const users = await User.insertMany([
      {
        name: 'Admin User',
        email: 'admin@thriftstyle.com',
        passwordHash: hashedPassword,
        role: 'admin',
        phone: '555-0001',
      },
      {
        name: 'John Doe',
        email: 'john@example.com',
        passwordHash: hashedPassword,
        role: 'user',
        phone: '555-0002',
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        passwordHash: hashedPassword,
        role: 'user',
        phone: '555-0003',
      },
    ])
    console.log(`Created ${users.length} users`)

    // Create categories
    const categories = await Category.insertMany([
      {
        name: 'Tops',
        slug: 'tops',
        description: 'T-shirts, blouses, shirts and more',
        icon: '👔',
      },
      {
        name: 'Bottoms',
        slug: 'bottoms',
        description: 'Jeans, pants, skirts and shorts',
        icon: '👖',
      },
      {
        name: 'Dresses',
        slug: 'dresses',
        description: 'Casual and formal dresses',
        icon: '👗',
      },
      {
        name: 'Outerwear',
        slug: 'outerwear',
        description: 'Jackets, coats and sweaters',
        icon: '🧥',
      },
      {
        name: 'Accessories',
        slug: 'accessories',
        description: 'Bags, belts, scarves and more',
        icon: '👜',
      },
    ])
    console.log(`Created ${categories.length} categories`)

    // Create brands
    const brands = await Brand.insertMany([
      { name: 'Zara', slug: 'zara', description: 'Spanish fashion retailer' },
      { name: 'H&M', slug: 'hm', description: 'Swedish fashion brand' },
      { name: 'Uniqlo', slug: 'uniqlo', description: 'Japanese casual wear' },
      { name: 'Nike', slug: 'nike', description: 'Sports and athletic wear' },
      { name: 'Adidas', slug: 'adidas', description: 'Sports footwear and apparel' },
      { name: 'Levi\'s', slug: 'levis', description: 'Classic denim brand' },
      { name: 'Gap', slug: 'gap', description: 'American casual wear' },
      { name: 'Vintage Collection', slug: 'vintage', description: 'Curated vintage items' },
    ])
    console.log(`Created ${brands.length} brands`)

    // Create products
    const products = [
      {
        name: 'Vintage Levi\'s 501 Jeans',
        slug: 'vintage-levis-501-jeans',
        description: 'Classic 1990s Levi\'s 501 jeans in perfect condition. High-waisted, straight fit, iconic style.',
        images: ['/vintage-levis-jeans.jpg'],
        category: categories[1]._id,
        brand: brands[5]._id,
        sizes: ['28', '30', '32', '34', '36'],
        condition: 'like-new',
        price: 49.99,
        originalPrice: 89.99,
        stock: 5,
        sold: 12,
        avgRating: 4.8,
        ratingCount: 15,
        tags: ['vintage', 'denim', 'classic'],
        featured: true,
        isActive: true,
      },
      {
        name: 'Zara Oversized Blazer',
        slug: 'zara-oversized-blazer',
        description: 'Modern oversized blazer in navy blue. Perfect for both casual and formal occasions.',
        images: ['/navy-blazer.png'],
        category: categories[3]._id,
        brand: brands[0]._id,
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        condition: 'good',
        price: 59.99,
        stock: 8,
        sold: 3,
        avgRating: 4.5,
        ratingCount: 8,
        tags: ['blazer', 'professional', 'casual'],
        featured: true,
        isActive: true,
      },
      {
        name: 'H&M White Linen Shirt',
        slug: 'hm-white-linen-shirt',
        description: 'Lightweight white linen shirt, perfect for summer. Breathable and comfortable.',
        images: ['/white-linen-shirt.png'],
        category: categories[0]._id,
        brand: brands[1]._id,
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        condition: 'new',
        price: 34.99,
        stock: 15,
        sold: 6,
        avgRating: 4.6,
        ratingCount: 12,
        tags: ['summer', 'casual', 'linen'],
        featured: true,
        isActive: true,
      },
      {
        name: 'Vintage Floral Sundress',
        slug: 'vintage-floral-sundress',
        description: '1980s floral print sundress with adjustable straps. Vibrant colors and perfect condition.',
        images: ['/floral-sundress-vintage.jpg'],
        category: categories[2]._id,
        brand: brands[7]._id,
        sizes: ['S', 'M', 'L'],
        condition: 'like-new',
        price: 45.99,
        originalPrice: 75.00,
        stock: 3,
        sold: 8,
        avgRating: 4.9,
        ratingCount: 18,
        tags: ['vintage', 'floral', 'summer'],
        featured: true,
        isActive: true,
      },
      {
        name: 'Nike Air Max 90',
        slug: 'nike-air-max-90',
        description: 'Classic Nike Air Max 90 sneakers. Iconic design, comfortable fit. Pre-owned condition.',
        images: ['/nike-air-max-90.jpg'],
        category: categories[0]._id,
        brand: brands[3]._id,
        sizes: ['6', '7', '8', '9', '10', '11', '12'],
        condition: 'good',
        price: 79.99,
        originalPrice: 130.00,
        stock: 7,
        sold: 9,
        avgRating: 4.7,
        ratingCount: 14,
        tags: ['sneakers', 'nike', 'casual'],
        featured: true,
        isActive: true,
      },
      {
        name: 'Adidas Trefoil Hoodie',
        slug: 'adidas-trefoil-hoodie',
        description: 'Comfortable Adidas hoodie with iconic trefoil logo. Great for everyday wear.',
        images: ['/adidas-hoodie.jpg'],
        category: categories[3]._id,
        brand: brands[4]._id,
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        condition: 'good',
        price: 49.99,
        originalPrice: 85.00,
        stock: 12,
        sold: 4,
        avgRating: 4.4,
        ratingCount: 7,
        tags: ['hoodie', 'casual', 'sporty'],
        featured: false,
        isActive: true,
      },
      {
        name: 'Gap Striped T-Shirt',
        slug: 'gap-striped-t-shirt',
        description: 'Classic striped t-shirt from Gap. Blue and white stripes, perfect basic.',
        images: ['/striped-t-shirt.png'],
        category: categories[0]._id,
        brand: brands[6]._id,
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        condition: 'new',
        price: 19.99,
        stock: 25,
        sold: 11,
        avgRating: 4.3,
        ratingCount: 5,
        tags: ['basic', 'casual', 'striped'],
        featured: false,
        isActive: true,
      },
      {
        name: 'Uniqlo Chino Pants',
        slug: 'uniqlo-chino-pants',
        description: 'High-quality chino pants in khaki. Perfect for work or casual wear.',
        images: ['/khaki-chino-pants.png'],
        category: categories[1]._id,
        brand: brands[2]._id,
        sizes: ['28', '30', '32', '34', '36', '38'],
        condition: 'good',
        price: 44.99,
        stock: 10,
        sold: 5,
        avgRating: 4.6,
        ratingCount: 9,
        tags: ['casual', 'work', 'chino'],
        featured: false,
        isActive: true,
      },
      {
        name: 'Vintage Leather Belt',
        slug: 'vintage-leather-belt',
        description: 'Genuine leather belt with brass buckle. Timeless accessory in excellent condition.',
        images: ['/leather-belt.png'],
        category: categories[4]._id,
        brand: brands[7]._id,
        sizes: ['S', 'M', 'L'],
        condition: 'like-new',
        price: 29.99,
        originalPrice: 50.00,
        stock: 6,
        sold: 3,
        avgRating: 4.8,
        ratingCount: 6,
        tags: ['accessories', 'vintage', 'leather'],
        featured: false,
        isActive: true,
      },
      {
        name: 'Zara Mini Crossbody Bag',
        slug: 'zara-mini-crossbody-bag',
        description: 'Trendy mini crossbody bag in black leather. Perfect for daily use.',
        images: ['/crossbody-bag-black.jpg'],
        category: categories[4]._id,
        brand: brands[0]._id,
        sizes: ['One Size'],
        condition: 'good',
        price: 54.99,
        originalPrice: 89.99,
        stock: 4,
        sold: 7,
        avgRating: 4.5,
        ratingCount: 10,
        tags: ['bag', 'accessory', 'casual'],
        featured: false,
        isActive: true,
      },
      {
        name: '90s Cargo Pants',
        slug: '90s-cargo-pants',
        description: 'Authentic 90s cargo pants with multiple pockets. Great for that retro look.',
        images: ['/90s-cargo-pants.jpg'],
        category: categories[1]._id,
        brand: brands[7]._id,
        sizes: ['S', 'M', 'L', 'XL'],
        condition: 'fair',
        price: 39.99,
        stock: 5,
        sold: 2,
        avgRating: 4.2,
        ratingCount: 4,
        tags: ['vintage', 'cargo', '90s'],
        featured: false,
        isActive: true,
      },
      {
        name: 'Vintage Denim Jacket',
        slug: 'vintage-denim-jacket',
        description: 'Classic blue denim jacket, oversized fit. Perfect vintage piece with great character.',
        images: ['/classic-denim-jacket.png'],
        category: categories[3]._id,
        brand: brands[7]._id,
        sizes: ['S', 'M', 'L', 'XL'],
        condition: 'good',
        price: 64.99,
        originalPrice: 110.00,
        stock: 3,
        sold: 6,
        avgRating: 4.7,
        ratingCount: 13,
        tags: ['vintage', 'denim', 'jacket'],
        featured: false,
        isActive: true,
      },
    ]

    const createdProducts = await Product.insertMany(products)
    console.log(`Created ${createdProducts.length} products`)

    console.log('✓ Seed completed successfully!')
    process.exit(0)
  } catch (error) {
    console.error('Seed error:', error)
    process.exit(1)
  }
}

seed()
