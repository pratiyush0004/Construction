/**
 * Seed Data Script
 * Populates database with initial data for testing
 * Run with: npm run seed
 */

const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Admin = require('../models/Admin');
const Service = require('../models/Service');
const Material = require('../models/Material');
const Project = require('../models/Project');
const config = require('../config/env');

// Sample data
const adminData = {
    username: config.ADMIN_USERNAME,
    password: config.ADMIN_PASSWORD
};
// Create Services
const servicesData = [
    {
        title: 'Railway Station Construction',
        description: 'Complete railway station construction including platforms, waiting halls, booking offices, and all associated infrastructure. Expertise in modernization and expansion of existing railway stations with minimal disruption to operations. Government approved contractor with 30+ years of experience.',
        icon: '🚉',
        features: [
            'Platform construction and extension',
            'Station building and waiting halls',
            'Ticketing and booking offices',
            'Foot over bridges connectivity',
            'Station modernization projects',
            'Signaling and electrical work coordination'
        ],
        active: true,
        order: 1
    },
    {
        title: 'Bridges & Foot Over Bridges (FOB)',
        description: 'Specialized construction of railway foot over bridges, road over bridges (ROB), and road under bridges (RUB). Expert in providing safe pedestrian and vehicular connectivity across railway lines with strict adherence to railway safety standards.',
        icon: '🌉',
        features: [
            'Foot over bridges (FOB) construction',
            'Road over bridges (ROB)',
            'Road under bridges (RUB)',
            'Pedestrian subway construction',
            'Bridge strengthening and repair',
            'Anti-corrosion treatment'
        ],
        active: true,
        order: 2
    },
    {
        title: 'Road Construction & Infrastructure',
        description: 'Government approved road construction including highways, approach roads to railway stations, internal colony roads, and urban infrastructure development. Expertise in both new construction and renovation of existing road networks.',
        icon: '🛣️',
        features: [
            'Highway and approach road construction',
            'Railway colony internal roads',
            'Concrete and asphalt road laying',
            'Drainage and culvert construction',
            'Road widening and improvement',
            'Traffic management during construction'
        ],
        active: true,
        order: 3
    },
    {
        title: 'Railway Colonies & Residential Projects',
        description: 'Construction of railway employee residential colonies including quarters, bungalows, and community facilities. Complete civil construction services for government housing projects with quality assurance and timely delivery.',
        icon: '🏘️',
        features: [
            'Railway staff quarters construction',
            'Officers bungalows and residences',
            'Community halls and facilities',
            'Water supply and sewage systems',
            'Electrical infrastructure',
            'Landscaping and boundary walls'
        ],
        active: true,
        order: 4
    },
    {
        title: 'Government Renovation & Repair Works',
        description: 'Specialized renovation and repair services for railway and government buildings. Expert in restoration work, structural repairs, waterproofing, and upgradation of aging infrastructure while maintaining operational continuity.',
        icon: '🔧',
        features: [
            'Building renovation and restoration',
            'Structural strengthening',
            'Roof repair and waterproofing',
            'Electrical and plumbing upgrades',
            'Painting and finishing works',
            'Heritage structure conservation'
        ],
        active: true,
        order: 5
    },
    {
        title: 'Civil Engineering Consultancy',
        description: 'Expert civil engineering consultancy services for government projects including tender documentation, project estimation, quality control, and site supervision. Leveraging 30+ years of experience in government contracting.',
        icon: '📋',
        features: [
            'Project planning and estimation',
            'Tender preparation and bidding',
            'Quality assurance and testing',
            'Site supervision and management',
            'Material procurement guidance',
            'Compliance and documentation'
        ],
        active: true,
        order: 6
    }
];

const materialsData = [
    {
        name: 'Portland Cement (OPC 53 Grade)',
        category: 'cement',
        description: 'High-quality Ordinary Portland Cement suitable for all types of construction. Meets IS 12269 standards with excellent strength and durability.',
        price: 350,
        unit: 'bag',
        inStock: true,
        stock: 5000,
        featured: true
    },
    {
        name: 'Red Clay Bricks',
        category: 'bricks',
        description: 'Traditional red clay bricks with uniform size and high compressive strength. Perfect for wall construction and structural work.',
        price: 8,
        unit: 'piece',
        inStock: true,
        stock: 50000,
        featured: true
    },
    {
        name: 'River Sand (M-Sand)',
        category: 'sand',
        description: 'Premium quality manufactured sand ideal for concrete mixing and plastering. Clean, graded, and eco-friendly alternative to river sand.',
        price: 800,
        unit: 'ton',
        inStock: true,
        stock: 200,
        featured: false
    },
    {
        name: 'TMT Steel Bars (Fe 500 Grade)',
        category: 'steel',
        description: 'High-strength TMT steel bars with superior ductility and weldability. Earthquake resistant and corrosion resistant.',
        price: 55,
        unit: 'kg',
        inStock: true,
        stock: 10000,
        featured: true
    },
    {
        name: '20mm Aggregate (Crushed Stone)',
        category: 'aggregates',
        description: 'Crushed stone aggregate for concrete mixing. Clean, graded, and tested for strength. Suitable for all construction purposes.',
        price: 1200,
        unit: 'ton',
        inStock: true,
        stock: 150,
        featured: false
    },
    {
        name: 'Vitrified Floor Tiles (600x600mm)',
        category: 'tiles',
        description: 'Premium vitrified tiles with glossy finish. Stain resistant, easy to maintain, and available in various designs.',
        price: 45,
        unit: 'sq.ft',
        inStock: true,
        stock: 8000,
        featured: true
    }
];

const projectsData = [
    {
        title: 'Railway Station Modernization - Zone A',
        description: 'Complete modernization of major railway station including new platforms, extended foot over bridge, modern waiting halls, and upgraded facilities. Project completed within 18 months with minimal disruption to train operations. Included installation of LED signage, modern toilets, drinking water facilities, and improved passenger amenities.',
        category: 'railway',
        location: 'Central Railway Zone',
        client: 'Indian Railways',
        duration: '18 months',
        completedDate: new Date('2023-03-15'),
        images: [
            'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=600&h=400&fit=crop'
        ],
        featured: true
    },
    {
        title: 'Foot Over Bridge Construction - Station Junction',
        description: '150-meter steel foot over bridge connecting platforms with lifetime coating and anti-skid flooring. Designed for 5000+ daily users with ramps for differently-abled persons. Features include proper lighting, CCTV coverage, and emergency exits. Completed ahead of schedule with excellent quality ratings from railway authorities.',
        category: 'bridges',
        location: 'Western Railway',
        client: 'Railway Board',
        duration: '10 months',
        completedDate: new Date('2023-08-20'),
        images: [
            'https://images.unsplash.com/photo-1545992173-5a2c14c2a2e9?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop'
        ],
        featured: true
    },
    {
        title: 'Railway Colony Residential Complex',
        description: '120 quarters railway residential colony with complete infrastructure including internal roads, drainage, water supply, sewage treatment plant, and community facilities. Green building concepts incorporated with rainwater harvesting and solar street lights. Community hall, playground, and landscaped gardens included.',
        category: 'residential',
        location: 'Railway Colony, Sector 12',
        client: 'Railway Housing Board',
        duration: '24 months',
        completedDate: new Date('2022-11-30'),
        images: [
            'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&h=400&fit=crop',
            'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&h=400&fit=crop'
        ],
        featured: true
    },
    {
        title: 'Road Over Bridge (ROB) Construction',
        description: 'Four-lane road over bridge across railway tracks providing seamless connectivity and eliminating level crossing. 200-meter span with approach roads on both sides. Advanced construction techniques used to ensure zero disruption to railway traffic during construction.',
        category: 'bridges',
        location: 'National Highway Junction',
        client: 'Public Works Department',
        duration: '16 months',
        completedDate: new Date('2023-05-10'),
        images: [
            'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop'
        ],
        featured: false
    },
    {
        title: 'Government Office Building Renovation',
        description: 'Complete renovation of 60-year-old railway divisional office building including structural strengthening, modern interiors, electrical rewiring, new plumbing, HVAC installation, and facade improvement. Heritage elements preserved while upgrading to modern standards.',
        category: 'renovation',
        location: 'Railway Division Office',
        client: 'Railway Administration',
        duration: '8 months',
        completedDate: new Date('2023-01-15'),
        images: [
            'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=400&fit=crop'
        ],
        featured: false
    },
    {
        title: 'Approach Road & Drainage System',
        description: '5 km approach road to new railway station with complete storm water drainage system, street lighting, and landscaping. Concrete road with proper camber and drainage ensuring all-weather connectivity.',
        category: 'roads',
        location: 'New Railway Station Access',
        client: 'State PWD & Railways',
        duration: '12 months',
        completedDate: new Date('2022-09-20'),
        images: [
            'https://images.unsplash.com/photo-1598610941959-97e41b39bb5c?w=600&h=400&fit=crop'
        ],
        featured: false
    }
];

// Seed function
const seedDatabase = async () => {
    try {
        console.log('🌱 Starting database seeding...\n');

        // Clear existing data
        console.log('🗑️  Clearing existing data...');
        await Admin.deleteMany({});
        await Service.deleteMany({});
        await Material.deleteMany({});
        await Project.deleteMany({});
        console.log('✅ Existing data cleared\n');

        // Create admin
        console.log('👤 Creating admin user...');
        const admin = await Admin.create(adminData);
        console.log(`✅ Admin created: ${admin.username}\n`);

        // Create services
        console.log('🛠️  Creating services...');
        const services = await Service.insertMany(servicesData);
        console.log(`✅ ${services.length} services created\n`);

        // Create materials
        console.log('🧱 Creating materials...');
        const materials = await Material.insertMany(materialsData);
        console.log(`✅ ${materials.length} materials created\n`);

        // Create projects
        console.log('🏗️  Creating projects...');
        const projects = await Project.insertMany(projectsData);
        console.log(`✅ ${projects.length} projects created\n`);

        console.log('🎉 ============================================');
        console.log('✅ Database seeded successfully!');
        console.log('🎉 ============================================');
        console.log('\n📝 Login credentials:');
        console.log(`   Username: ${adminData.username}`);
        console.log(`   Password: ${adminData.password}`);
        console.log('🎉 ============================================\n');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error.message);
        process.exit(1);
    }
};

// Connect to database and seed
connectDB().then(() => {
    seedDatabase();
});
