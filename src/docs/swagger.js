const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API Bibliotheque',
            version: '1.0.0',
            description: "Documentation Swagger de l'API de gestion d'une bibliotheque"
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Serveur local'
            }
        ],
        tags: [
            { name: 'Health', description: "Etat de l'API" },
            { name: 'Auth', description: 'Authentification et profil' },
            { name: 'Books', description: 'Gestion des livres' },
            { name: 'Categories', description: 'Gestion des categories' },
            { name: 'Emprunts', description: 'Gestion des emprunts' },
            { name: 'Users', description: 'Gestion des utilisateurs' }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            },
            schemas: {
                HealthResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: true },
                        message: { type: 'string', example: 'API bibliotheque operationnelle' }
                    }
                },
                UserPublic: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string', example: '680140f73bb0d96258f5d2f0' },
                        firstName: { type: 'string', example: 'Jean' },
                        lastName: { type: 'string', example: 'Dupont' },
                        email: { type: 'string', example: 'jean@gmail.com' },
                        phone: { type: 'string', example: '690000000' },
                        role: { type: 'string', example: 'reader' },
                        isActive: { type: 'boolean', example: true },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' }
                    }
                },
                UserCreateRequest: {
                    type: 'object',
                    required: ['firstName', 'lastName', 'email', 'password'],
                    properties: {
                        firstName: { type: 'string', example: 'Jean' },
                        lastName: { type: 'string', example: 'Dupont' },
                        email: { type: 'string', example: 'jean@gmail.com' },
                        password: { type: 'string', example: '12345678' },
                        phone: { type: 'string', example: '690000000' },
                        role: {
                            type: 'string',
                            enum: ['reader', 'librarian', 'admin'],
                            example: 'reader'
                        }
                    }
                },
                RegisterRequest: {
                    type: 'object',
                    required: ['firstName', 'lastName', 'email', 'password'],
                    properties: {
                        firstName: { type: 'string', example: 'Paul' },
                        lastName: { type: 'string', example: 'Nana' },
                        email: { type: 'string', example: 'paul@gmail.com' },
                        password: { type: 'string', example: '12345678' },
                        phone: { type: 'string', example: '690000000' }
                    }
                },
                LoginRequest: {
                    type: 'object',
                    required: ['email', 'password'],
                    properties: {
                        email: { type: 'string', example: 'paul@gmail.com' },
                        password: { type: 'string', example: '12345678' }
                    }
                },
                AuthSuccessResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: true },
                        message: { type: 'string', example: 'Connexion reussie' },
                        token: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
                        data: {
                            $ref: '#/components/schemas/UserPublic'
                        }
                    }
                },
                Category: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string', example: '680141ca3bb0d96258f5d2f8' },
                        name: { type: 'string', example: 'Informatique' },
                        description: { type: 'string', example: 'Livres techniques et programmation' },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' }
                    }
                },
                CategoryRequest: {
                    type: 'object',
                    required: ['name'],
                    properties: {
                        name: { type: 'string', example: 'Informatique' },
                        description: { type: 'string', example: 'Livres techniques et programmation' }
                    }
                },
                Book: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string', example: '680142283bb0d96258f5d301' },
                        title: { type: 'string', example: 'Node.js pour debutants' },
                        author: { type: 'string', example: 'Marc Tchiotsop' },
                        description: { type: 'string', example: 'Introduction a Node.js et Express' },
                        isbn: { type: 'string', example: '9781234567890' },
                        publishedYear: { type: 'integer', example: 2024 },
                        totalCopies: { type: 'integer', example: 5 },
                        availableCopies: { type: 'integer', example: 5 },
                        category: {
                            oneOf: [
                                { type: 'string', example: '680141ca3bb0d96258f5d2f8' },
                                { $ref: '#/components/schemas/Category' }
                            ]
                        },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' }
                    }
                },
                BookRequest: {
                    type: 'object',
                    required: ['title', 'author', 'description', 'isbn', 'totalCopies', 'availableCopies'],
                    properties: {
                        title: { type: 'string', example: 'Node.js pour debutants' },
                        author: { type: 'string', example: 'Marc Tchiotsop' },
                        description: { type: 'string', example: 'Introduction a Node.js et Express' },
                        isbn: { type: 'string', example: '9781234567890' },
                        publishedYear: { type: 'integer', example: 2024 },
                        category: { type: 'string', example: '680141ca3bb0d96258f5d2f8' },
                        totalCopies: { type: 'integer', example: 5 },
                        availableCopies: { type: 'integer', example: 5 }
                    }
                },
                Emprunt: {
                    type: 'object',
                    properties: {
                        _id: { type: 'string', example: '680142f43bb0d96258f5d30a' },
                        user: {
                            oneOf: [
                                { type: 'string', example: '680140f73bb0d96258f5d2f0' },
                                { $ref: '#/components/schemas/UserPublic' }
                            ]
                        },
                        book: {
                            oneOf: [
                                { type: 'string', example: '680142283bb0d96258f5d301' },
                                { $ref: '#/components/schemas/Book' }
                            ]
                        },
                        borrowedAt: { type: 'string', format: 'date-time' },
                        dueDate: { type: 'string', format: 'date-time' },
                        returnedAt: { type: 'string', format: 'date-time', nullable: true },
                        status: {
                            type: 'string',
                            enum: ['borrowed', 'returned', 'late'],
                            example: 'borrowed'
                        },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' }
                    }
                },
                EmpruntRequest: {
                    type: 'object',
                    required: ['user', 'book', 'dueDate'],
                    properties: {
                        user: { type: 'string', example: '680140f73bb0d96258f5d2f0' },
                        book: { type: 'string', example: '680142283bb0d96258f5d301' },
                        dueDate: { type: 'string', format: 'date-time', example: '2026-05-01T00:00:00.000Z' }
                    }
                },
                GenericMessageResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: true },
                        message: { type: 'string', example: 'Operation effectuee avec succes' }
                    }
                },
                ErrorResponse: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: false },
                        message: { type: 'string', example: 'Acces non autorise' },
                        error: { type: 'string', example: 'Token invalide' }
                    }
                }
            }
        },
        paths: {
            '/api/health': {
                get: {
                    tags: ['Health'],
                    summary: "Verifier l'etat de l'API",
                    responses: {
                        200: {
                            description: 'API disponible',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/HealthResponse' }
                                }
                            }
                        }
                    }
                }
            },
            '/api/auth/register': {
                post: {
                    tags: ['Auth'],
                    summary: 'Inscrire un utilisateur reader',
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/RegisterRequest' }
                            }
                        }
                    },
                    responses: {
                        201: {
                            description: 'Inscription reussie',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/AuthSuccessResponse' }
                                }
                            }
                        },
                        400: { description: 'Requete invalide' },
                        403: { description: 'Role interdit a l inscription publique' },
                        409: { description: 'Email deja utilise' }
                    }
                }
            },
            '/api/auth/login': {
                post: {
                    tags: ['Auth'],
                    summary: 'Se connecter et recuperer un token',
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/LoginRequest' }
                            }
                        }
                    },
                    responses: {
                        200: {
                            description: 'Connexion reussie',
                            content: {
                                'application/json': {
                                    schema: { $ref: '#/components/schemas/AuthSuccessResponse' }
                                }
                            }
                        },
                        401: { description: 'Identifiants invalides' },
                        403: { description: 'Compte desactive' }
                    }
                }
            },
            '/api/auth/me': {
                get: {
                    tags: ['Auth'],
                    summary: 'Recuperer le profil courant',
                    security: [{ bearerAuth: [] }],
                    responses: {
                        200: {
                            description: 'Profil utilisateur',
                            content: {
                                'application/json': {
                                    schema: {
                                        type: 'object',
                                        properties: {
                                            success: { type: 'boolean', example: true },
                                            data: { $ref: '#/components/schemas/UserPublic' }
                                        }
                                    }
                                }
                            }
                        },
                        401: { description: 'Non authentifie' }
                    }
                }
            },
            '/api/auth/admin-only': {
                get: {
                    tags: ['Auth'],
                    summary: 'Route de test reservee aux admins',
                    security: [{ bearerAuth: [] }],
                    responses: {
                        200: { description: 'Acces admin autorise' },
                        401: { description: 'Non authentifie' },
                        403: { description: 'Role insuffisant' }
                    }
                }
            },
            '/api/books': {
                get: {
                    tags: ['Books'],
                    summary: 'Lister les livres',
                    security: [{ bearerAuth: [] }],
                    responses: {
                        200: {
                            description: 'Liste des livres',
                            content: {
                                'application/json': {
                                    schema: {
                                        type: 'object',
                                        properties: {
                                            success: { type: 'boolean', example: true },
                                            data: {
                                                type: 'array',
                                                items: { $ref: '#/components/schemas/Book' }
                                            }
                                        }
                                    }
                                }
                            }
                        },
                        401: { description: 'Non authentifie' }
                    }
                },
                post: {
                    tags: ['Books'],
                    summary: 'Creer un livre',
                    security: [{ bearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/BookRequest' }
                            }
                        }
                    },
                    responses: {
                        201: { description: 'Livre cree' },
                        400: { description: 'Donnees invalides' },
                        401: { description: 'Non authentifie' },
                        403: { description: 'Role insuffisant' }
                    }
                }
            },
            '/api/books/{id}': {
                get: {
                    tags: ['Books'],
                    summary: 'Recuperer un livre par id',
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            in: 'path',
                            name: 'id',
                            required: true,
                            schema: { type: 'string' }
                        }
                    ],
                    responses: {
                        200: { description: 'Livre trouve' },
                        401: { description: 'Non authentifie' },
                        404: { description: 'Livre introuvable' }
                    }
                },
                put: {
                    tags: ['Books'],
                    summary: 'Mettre a jour un livre',
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            in: 'path',
                            name: 'id',
                            required: true,
                            schema: { type: 'string' }
                        }
                    ],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/BookRequest' }
                            }
                        }
                    },
                    responses: {
                        200: { description: 'Livre mis a jour' },
                        400: { description: 'Donnees invalides' },
                        401: { description: 'Non authentifie' },
                        403: { description: 'Role insuffisant' },
                        404: { description: 'Livre introuvable' }
                    }
                },
                delete: {
                    tags: ['Books'],
                    summary: 'Supprimer un livre',
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            in: 'path',
                            name: 'id',
                            required: true,
                            schema: { type: 'string' }
                        }
                    ],
                    responses: {
                        200: { description: 'Livre supprime' },
                        401: { description: 'Non authentifie' },
                        403: { description: 'Role insuffisant' },
                        404: { description: 'Livre introuvable' }
                    }
                }
            },
            '/api/categories': {
                get: {
                    tags: ['Categories'],
                    summary: 'Lister les categories',
                    security: [{ bearerAuth: [] }],
                    responses: {
                        200: { description: 'Liste des categories' },
                        401: { description: 'Non authentifie' }
                    }
                },
                post: {
                    tags: ['Categories'],
                    summary: 'Creer une categorie',
                    security: [{ bearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/CategoryRequest' }
                            }
                        }
                    },
                    responses: {
                        201: { description: 'Categorie creee' },
                        400: { description: 'Donnees invalides' },
                        401: { description: 'Non authentifie' },
                        403: { description: 'Role insuffisant' }
                    }
                }
            },
            '/api/categories/{id}': {
                get: {
                    tags: ['Categories'],
                    summary: 'Recuperer une categorie par id',
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            in: 'path',
                            name: 'id',
                            required: true,
                            schema: { type: 'string' }
                        }
                    ],
                    responses: {
                        200: { description: 'Categorie trouvee' },
                        401: { description: 'Non authentifie' },
                        404: { description: 'Categorie introuvable' }
                    }
                },
                put: {
                    tags: ['Categories'],
                    summary: 'Mettre a jour une categorie',
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            in: 'path',
                            name: 'id',
                            required: true,
                            schema: { type: 'string' }
                        }
                    ],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/CategoryRequest' }
                            }
                        }
                    },
                    responses: {
                        200: { description: 'Categorie mise a jour' },
                        400: { description: 'Donnees invalides' },
                        401: { description: 'Non authentifie' },
                        403: { description: 'Role insuffisant' },
                        404: { description: 'Categorie introuvable' }
                    }
                },
                delete: {
                    tags: ['Categories'],
                    summary: 'Supprimer une categorie',
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            in: 'path',
                            name: 'id',
                            required: true,
                            schema: { type: 'string' }
                        }
                    ],
                    responses: {
                        200: { description: 'Categorie supprimee' },
                        401: { description: 'Non authentifie' },
                        403: { description: 'Role insuffisant' },
                        404: { description: 'Categorie introuvable' }
                    }
                }
            },
            '/api/emprunts': {
                get: {
                    tags: ['Emprunts'],
                    summary: 'Lister les emprunts',
                    security: [{ bearerAuth: [] }],
                    responses: {
                        200: { description: 'Liste des emprunts' },
                        401: { description: 'Non authentifie' },
                        403: { description: 'Role insuffisant' }
                    }
                },
                post: {
                    tags: ['Emprunts'],
                    summary: 'Creer un emprunt',
                    security: [{ bearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/EmpruntRequest' }
                            }
                        }
                    },
                    responses: {
                        201: { description: 'Emprunt cree' },
                        400: { description: 'Donnees invalides ou livre indisponible' },
                        401: { description: 'Non authentifie' },
                        403: { description: 'Role insuffisant' },
                        404: { description: 'Utilisateur ou livre introuvable' }
                    }
                }
            },
            '/api/emprunts/{id}/return': {
                put: {
                    tags: ['Emprunts'],
                    summary: 'Retourner un livre emprunte',
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            in: 'path',
                            name: 'id',
                            required: true,
                            schema: { type: 'string' }
                        }
                    ],
                    responses: {
                        200: { description: 'Livre retourne' },
                        400: { description: 'Livre deja retourne' },
                        401: { description: 'Non authentifie' },
                        403: { description: 'Role insuffisant' },
                        404: { description: 'Emprunt introuvable' }
                    }
                }
            },
            '/api/users': {
                get: {
                    tags: ['Users'],
                    summary: 'Lister les utilisateurs',
                    security: [{ bearerAuth: [] }],
                    responses: {
                        200: { description: 'Liste des utilisateurs' },
                        401: { description: 'Non authentifie' },
                        403: { description: 'Role admin requis' }
                    }
                },
                post: {
                    tags: ['Users'],
                    summary: 'Creer un utilisateur',
                    security: [{ bearerAuth: [] }],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/UserCreateRequest' }
                            }
                        }
                    },
                    responses: {
                        201: { description: 'Utilisateur cree' },
                        400: { description: 'Donnees invalides' },
                        401: { description: 'Non authentifie' },
                        403: { description: 'Role admin requis' }
                    }
                }
            },
            '/api/users/{id}': {
                get: {
                    tags: ['Users'],
                    summary: 'Recuperer un utilisateur par id',
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            in: 'path',
                            name: 'id',
                            required: true,
                            schema: { type: 'string' }
                        }
                    ],
                    responses: {
                        200: { description: 'Utilisateur trouve' },
                        401: { description: 'Non authentifie' },
                        403: { description: 'Role admin requis' },
                        404: { description: 'Utilisateur introuvable' }
                    }
                },
                put: {
                    tags: ['Users'],
                    summary: 'Mettre a jour un utilisateur',
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            in: 'path',
                            name: 'id',
                            required: true,
                            schema: { type: 'string' }
                        }
                    ],
                    requestBody: {
                        required: true,
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/UserCreateRequest' }
                            }
                        }
                    },
                    responses: {
                        200: { description: 'Utilisateur mis a jour' },
                        400: { description: 'Donnees invalides' },
                        401: { description: 'Non authentifie' },
                        403: { description: 'Role admin requis' },
                        404: { description: 'Utilisateur introuvable' }
                    }
                },
                delete: {
                    tags: ['Users'],
                    summary: 'Supprimer un utilisateur',
                    security: [{ bearerAuth: [] }],
                    parameters: [
                        {
                            in: 'path',
                            name: 'id',
                            required: true,
                            schema: { type: 'string' }
                        }
                    ],
                    responses: {
                        200: { description: 'Utilisateur supprime' },
                        401: { description: 'Non authentifie' },
                        403: { description: 'Role admin requis' },
                        404: { description: 'Utilisateur introuvable' }
                    }
                }
            }
        }
    },
    apis: []
};

module.exports = swaggerJsdoc(options);
