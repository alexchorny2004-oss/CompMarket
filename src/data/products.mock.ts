export type ProductType = "laptop" | "pc" | "monoblock";

export interface Product {
    id: number;
    title: string;
    type: ProductType;
    brand: string;
    price: number;
    image: string;
    processor: string;
    ram: string;
    storage: string;
    gpu: string;
    display: string;
    os: string;
    inStock: boolean;
    rating: number;
    description: string;
}

export const productsMock: Product[] = [
    {
        id: 1,
        title: "Lenovo IdeaPad Gaming 3 15ACH6",
        type: "laptop",
        brand: "Lenovo",
        price: 37999,
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=900&q=80",
        processor: "AMD Ryzen 5 5600H",
        ram: "16 GB DDR4",
        storage: "512 GB SSD",
        gpu: "NVIDIA GeForce RTX 3050",
        display: "15.6\" Full HD 120 Hz",
        os: "Windows 11 Home",
        inStock: true,
        rating: 4.7,
        description: "Ігровий ноутбук для навчання, роботи та сучасних мережевих ігор."
    },
    {
        id: 2,
        title: "ASUS TUF F15 FX507",
        type: "laptop",
        brand: "ASUS",
        price: 48999,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&q=80",
        processor: "Intel Core i7-12700H",
        ram: "16 GB DDR5",
        storage: "1 TB SSD",
        gpu: "NVIDIA GeForce RTX 4060",
        display: "15.6\" Full HD 144 Hz",
        os: "Windows 11 Home",
        inStock: true,
        rating: 4.8,
        description: "Продуктивний ноутбук із запасом потужності для ігор, рендеру та багатозадачності."
    },
    {
        id: 3,
        title: "Acer Aspire 5 A515",
        type: "laptop",
        brand: "Acer",
        price: 26999,
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=900&q=80",
        processor: "Intel Core i5-1240P",
        ram: "16 GB DDR4",
        storage: "512 GB SSD",
        gpu: "Intel Iris Xe Graphics",
        display: "15.6\" Full HD IPS",
        os: "Windows 11 Home",
        inStock: false,
        rating: 4.4,
        description: "Універсальний офісний ноутбук для щоденних задач, відеозв'язку та роботи з документами."
    },
    {
        id: 4,
        title: "HP Pavilion 14",
        type: "laptop",
        brand: "HP",
        price: 29999,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&q=80",
        processor: "Intel Core i5-1335U",
        ram: "16 GB LPDDR4x",
        storage: "512 GB SSD",
        gpu: "Intel Iris Xe Graphics",
        display: "14\" Full HD IPS",
        os: "Windows 11 Home",
        inStock: true,
        rating: 4.5,
        description: "Компактний ноутбук для мобільної роботи, навчання та онлайн-конференцій."
    },
    {
        id: 5,
        title: "Apple MacBook Air 13 M2",
        type: "laptop",
        brand: "Apple",
        price: 54999,
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=900&q=80",
        processor: "Apple M2",
        ram: "16 GB Unified",
        storage: "512 GB SSD",
        gpu: "Apple 10-core GPU",
        display: "13.6\" Liquid Retina",
        os: "macOS",
        inStock: true,
        rating: 4.9,
        description: "Легкий ноутбук із високою автономністю для розробки, дизайну та навчальних проєктів."
    },
    {
        id: 6,
        title: "CompMarket Office PC Start",
        type: "pc",
        brand: "CompMarket",
        price: 24999,
        image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=900&q=80",
        processor: "Intel Core i5-12400",
        ram: "16 GB DDR4",
        storage: "1 TB SSD",
        gpu: "Intel UHD 730",
        display: "Підтримка до 2 моніторів 4K",
        os: "Windows 11 Pro",
        inStock: true,
        rating: 4.3,
        description: "Надійний системний блок для офісу, бухгалтерії та роботи з веб-сервісами."
    },
    {
        id: 7,
        title: "MSI MAG Infinite S3",
        type: "pc",
        brand: "MSI",
        price: 63999,
        image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=900&q=80",
        processor: "Intel Core i7-13700F",
        ram: "32 GB DDR5",
        storage: "1 TB SSD",
        gpu: "NVIDIA GeForce RTX 4070",
        display: "Підтримка 4K та 144 Hz",
        os: "Windows 11 Home",
        inStock: true,
        rating: 4.8,
        description: "Ігровий ПК для кіберспорту, стримінгу та роботи з графічними застосунками."
    },
    {
        id: 8,
        title: "Dell OptiPlex 7010 Tower",
        type: "pc",
        brand: "Dell",
        price: 32999,
        image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=900&q=80",
        processor: "Intel Core i5-13500",
        ram: "16 GB DDR5",
        storage: "512 GB SSD + 1 TB HDD",
        gpu: "Intel UHD 770",
        display: "Підтримка 3 моніторів",
        os: "Windows 11 Pro",
        inStock: false,
        rating: 4.4,
        description: "Корпоративний ПК з акцентом на стабільність, безпеку та мережеву інтеграцію."
    },
    {
        id: 9,
        title: "ASUS ROG Strix G13",
        type: "pc",
        brand: "ASUS",
        price: 69999,
        image: "https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=900&q=80",
        processor: "AMD Ryzen 7 7700X",
        ram: "32 GB DDR5",
        storage: "1 TB SSD",
        gpu: "NVIDIA GeForce RTX 4070 Super",
        display: "Підтримка 2K 165 Hz",
        os: "Windows 11 Home",
        inStock: true,
        rating: 4.9,
        description: "Потужний геймерський ПК для мережевих шутерів, VR і творчих задач."
    },
    {
        id: 10,
        title: "HP ProOne 440 G9",
        type: "monoblock",
        brand: "HP",
        price: 41999,
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=900&q=80",
        processor: "Intel Core i5-12500",
        ram: "16 GB DDR4",
        storage: "512 GB SSD",
        gpu: "Intel UHD 770",
        display: "23.8\" Full HD IPS",
        os: "Windows 11 Pro",
        inStock: true,
        rating: 4.6,
        description: "Моноблок для офісу та навчання з великим екраном і мінімумом кабелів."
    },
    {
        id: 11,
        title: "Lenovo IdeaCentre AIO 3",
        type: "monoblock",
        brand: "Lenovo",
        price: 35999,
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&q=80",
        processor: "AMD Ryzen 5 7530U",
        ram: "16 GB DDR4",
        storage: "512 GB SSD",
        gpu: "AMD Radeon Graphics",
        display: "24\" Full HD",
        os: "Windows 11 Home",
        inStock: true,
        rating: 4.5,
        description: "Стильний моноблок для дому та дистанційної роботи з тихою системою охолодження."
    },
    {
        id: 12,
        title: "Acer Aspire C27",
        type: "monoblock",
        brand: "Acer",
        price: 38999,
        image: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=900&q=80",
        processor: "Intel Core i7-1260P",
        ram: "16 GB DDR4",
        storage: "1 TB SSD",
        gpu: "Intel Iris Xe Graphics",
        display: "27\" Full HD IPS",
        os: "Windows 11 Home",
        inStock: false,
        rating: 4.4,
        description: "Моноблок з великим дисплеєм для мультимедіа, навчання та роботи в офісі."
    }
];
