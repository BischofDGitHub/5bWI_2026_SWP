import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import { v4 as uuidv4 } from 'uuid';
import { PokemonDAO } from './dao/PokemonDAO';
import { FakePokemonDAO } from './dao/FakePokemonDAO';
// import { RealPokemonDAO } from './dao/RealPokemonDAO';
import { toXML } from './utils/xmlConverter';
import { Pokemon } from './model/Pokemon';
import jwt from 'jsonwebtoken';


const JWT_SECRET = "your_jwt_secret"; // Hardcoded secret for now

const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(cookieParser());

// Initialize DAO
const dao: PokemonDAO = new FakePokemonDAO();
// const dao: PokemonDAO = new RealPokemonDAO(); // Uncomment to use RealPokemonDAO

// Middleware to handle userId cookie
const cookieMiddleware = (req: Request, res: Response, next: NextFunction) => {
    let userId = req.cookies.userId;

    if (!userId) {
        userId = uuidv4();
        // Set cookie to expire in 1 year
        res.cookie('userId', userId, { maxAge: 365 * 24 * 60 * 60 * 1000, httpOnly: true });
        console.log(`New user detected! Assigned userId: ${userId}`);
    } else {
        console.log(`Returning user: ${userId}`);
    }

    next();
};

app.use(cookieMiddleware);

// Helper to send response based on Accept header
const sendResponse = (res: Response, data: any, statusCode: number = 200) => {
    res.status(statusCode);
    res.format({
        'application/xml': () => {
            res.send(toXML(data));
        },
        'application/json': () => {
            res.json(data);
        },
        'default': () => {
            // Default to JSON if not specified
            res.json(data);
        }
    });
};

// JWT Authentication Middleware
const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        res.sendStatus(401); // Unauthorized
        return;
    }

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
        if (err) {
            res.sendStatus(403); // Forbidden
            return;
        }
        // req.user = user; // If we wanted to store user info
        next();
    });
};

// Routes

// Login Route
app.post('/login', (req: Request, res: Response) => {
    const { username, password } = req.body;

    if (username === 'admin' && password === 'password') {
        const user = { name: username };
        const accessToken = jwt.sign(user, JWT_SECRET, { expiresIn: '1h' });
        res.json({ accessToken: accessToken });
    } else {
        res.status(401).json({ message: "Invalid credentials" });
    }
});

// GET / - Serve HTML file
app.get('/', (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// GET /pokedex - Get all pokemon
app.get('/pokedex', async (req: Request, res: Response) => {
    const pokedex = await dao.getAll();
    sendResponse(res, pokedex);
});

app.get('/cookies', (req: Request, res: Response) => {
    // Cookies are simple objects, might need special handling for XML or just default JSON
    // The requirement was specific to Pokedex data, but "everywhere else" was mentioned.
    // For now, let's just return JSON for cookies as it's a debug endpoint, or attempt conversion.
    sendResponse(res, req.cookies);
});

// GET /pokedex/:id - Get specific pokemon
app.get('/pokedex/:id', async (req: Request, res: Response) => {
    const id = req.params.id;
    const pokemon = await dao.getById(id);

    if (pokemon) {
        sendResponse(res, pokemon);
    } else {
        // Error response handling
        res.status(404).format({
            'application/xml': () => res.send(`<Error>Pokemon not found</Error>`),
            'application/json': () => res.json({ message: "Pokemon not found" }),
            'default': () => res.json({ message: "Pokemon not found" })
        });
    }
});

// POST /pokedex - Add new pokemon
app.post('/pokedex', authenticateToken, async (req: Request, res: Response) => {
    const { name, type, level } = req.body;

    if (!name || !type || level === undefined) {
        res.status(400).json({ message: "Missing required fields: name, type, level" });
        return;
    }

    const newPokemon: Pokemon = {
        id: uuidv4(),
        name,
        type,
        level: Number(level)
    };

    await dao.create(newPokemon);
    sendResponse(res, newPokemon, 201);
});

// PUT /pokedex/:id - Update pokemon
app.put('/pokedex/:id', authenticateToken, async (req: Request, res: Response) => {
    const id = req.params.id;
    const { name, type, level } = req.body;

    const updated = await dao.update(id, { name, type, level: level !== undefined ? Number(level) : undefined });

    if (updated) {
        sendResponse(res, updated);
    } else {
        res.status(404).format({
            'application/xml': () => res.send(`<Error>Pokemon not found</Error>`),
            'application/json': () => res.json({ message: "Pokemon not found" }),
            'default': () => res.json({ message: "Pokemon not found" })
        });
    }
});

// DELETE /pokedex/:id - Delete pokemon
app.delete('/pokedex/:id', authenticateToken, async (req: Request, res: Response) => {
    const id = req.params.id;
    const deleted = await dao.delete(id);

    if (deleted) {
        res.status(200).format({
            'application/xml': () => res.send(`<Success>Pokemon deleted successfully</Success>`),
            'application/json': () => res.json({ message: "Pokemon deleted successfully" }),
            'default': () => res.json({ message: "Pokemon deleted successfully" })
        });
    } else {
        res.status(404).format({
            'application/xml': () => res.send(`<Error>Pokemon not found</Error>`),
            'application/json': () => res.json({ message: "Pokemon not found" }),
            'default': () => res.json({ message: "Pokemon not found" })
        });
    }
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
