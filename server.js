const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

const DB_POSTS = [
    {
        id: 1,
        title: "Building Scalable Data Pipelines with Apache Airflow",
        excerpt: "Learn how to design and implement robust ETL workflows that can handle millions of records efficiently using Apache Airflow and best practices.",
        date: "March 15, 2026",
        readTime: "8 min read",
        category: "Data Engineering",
        tags: ["Apache Airflow", "ETL", "Python", "AWS"]
    },
    {
        id: 2,
        title: "Kubernetes Best Practices for Production Deployments",
        excerpt: "A comprehensive guide to deploying and managing containerized applications in Kubernetes with focus on security, scalability, and reliability.",
        date: "March 10, 2026",
        readTime: "12 min read",
        category: "DevOps",
        tags: ["Kubernetes", "Docker", "Cloud Native", "DevOps"]
    },
    {
        id: 3,
        title: "Infrastructure as Code: Terraform vs CloudFormation",
        excerpt: "An in-depth comparison of popular IaC tools, exploring their strengths, use cases, and how to choose the right one for your infrastructure needs.",
        date: "March 5, 2026",
        readTime: "10 min read",
        category: "DevOps",
        tags: ["Terraform", "CloudFormation", "IaC", "AWS"]
    }
];

app.get('/', (req, res) => {
    res.json({ status: "System Online", environment: "Vercel Serverless", service: "Data DevOps Portfolio API" });
});

app.get('/api/posts', (req, res) => {
    res.json(DB_POSTS);
});

app.get('/api/posts/:id', (req, res) => {
    const postId = parseInt(req.params.id);
    const post = DB_POSTS.find(p => p.id === postId);
    
    if (post) {
        res.json(post);
    } else {
        res.status(404).json({ error: "Post not found" });
    }
});

if (require.main === module) {
    const PORT = process.env.PORT || 8000;
    app.listen(PORT, () => {
        console.log(`Local development server executing on port ${PORT}`);
    });
}

module.exports = app;