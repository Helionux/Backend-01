const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./docs/swagger');
const authRoutes = require('./routes/auth.route');
const userRoutes = require('./routes/user.route');
const bookRoutes = require('./routes/book.route');
const categoryRoutes = require('./routes/category.route');
const empruntRoutes = require('./routes/emprunt.route');
const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

app.use(express.json());

app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API bibliotheque operationnelle'
    });
});

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/api/docs.json', (req, res) => {
    res.status(200).json(swaggerSpec);
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/emprunts', empruntRoutes);

app.use(errorMiddleware);

module.exports = app;
