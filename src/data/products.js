export const categories = [
    { id: 'all', name: 'ทั้งหมด' },
    { id: 'electronics', name: 'อิเล็กทรอนิกส์' },
    { id: 'clothing', name: 'เสื้อผ้า' },
    { id: 'books', name: 'หนังสือ' },
    { id: 'furniture', name: 'เฟอร์นิเจอร์' }
];

export const products = [
    {
        id: 1,
        name: 'iPhone 15 Pro',
        category: 'electronics',
        price: 45900,
        originalPrice: 49900,
        discount: 8,
        image: 'https://placehold.co/300x300/007bff/ffffff?text=iPhone+15',
        description: 'สมาร์ทโฟนล่าสุดจาก Apple',
        inStock: true,
        rating: 4.8
    },
    {
        id: 2,
        name: 'เสื้อยืดผ้าฝ้าย',
        category: 'clothing',
        price: 299,
        originalPrice: 399,
        discount: 25,
        image: 'https://placehold.co/300x300/ffc107/000000?text=T-Shirt',
        description: 'เสื้อยืดผ้าฝ้าย 100% นุ่มสบาย',
        inStock: true,
        rating: 4.2
    },
    {
        id: 3,
        name: 'หนังสือ React.js Guide',
        category: 'books',
        price: 650,
        originalPrice: 750,
        discount: 13,
        image: 'https://placehold.co/300x300/17a2b8/ffffff?text=React+Book',
        description: 'คู่มือเรียนรู้ React.js ฉบับสมบูรณ์',
        inStock: false,
        rating: 4.7
    },
    {
        id: 4,
        name: 'เก้าอี้สำนักงาน',
        category: 'furniture',
        price: 3200,
        originalPrice: 3500,
        discount: 8,
        image: 'https://placehold.co/300x300/6f42c1/ffffff?text=Chair',
        description: 'เก้าอี้สำนักงานนั่งสบาย ปรับระดับได้',
        inStock: true,
        rating: 4.5
    },
    {
        id: 5,
        name: 'โน๊ตบุ๊ค Dell XPS',
        category: 'electronics',
        price: 55900,
        originalPrice: 59900,
        discount: 7,
        image: 'https://placehold.co/300x300/28a745/ffffff?text=Dell+XPS',
        description: 'โน๊ตบุ๊คประสิทธิภาพสูงสำหรับงานทั่วไป',
        inStock: true,
        rating: 4.9
    },
    {
        id: 6,
        name: 'กางเกงยีนส์',
        category: 'clothing',
        price: 1200,
        originalPrice: 1500,
        discount: 20,
        image: 'https://placehold.co/300x300/dc3545/ffffff?text=Jeans',
        description: 'กางเกงยีนส์สวย ทนทาน ใส่สบาย',
        inStock: false,
        rating: 4.1
    }
];
