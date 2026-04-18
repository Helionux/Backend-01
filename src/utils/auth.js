const crypto = require('crypto');

const TOKEN_EXPIRATION_SECONDS = 60 * 60 * 24;

const toBase64Url = (value) => Buffer.from(value).toString('base64url');

const fromBase64Url = (value) => Buffer.from(value, 'base64url').toString('utf8');

const createSignature = (payload, secret) => {
    return crypto.createHmac('sha256', secret).update(payload).digest('base64url');
};

const hashPassword = (password) => {
    const salt = crypto.randomBytes(16).toString('hex');
    const hashedPassword = crypto.scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${hashedPassword}`;
};

const comparePassword = (password, storedPassword) => {
    const [salt, hashedPassword] = storedPassword.split(':');
    const derivedKey = crypto.scryptSync(password, salt, 64);
    const storedKey = Buffer.from(hashedPassword, 'hex');

    if (derivedKey.length !== storedKey.length) {
        return false;
    }

    return crypto.timingSafeEqual(derivedKey, storedKey);
};

const signToken = (user) => {
    const secret = process.env.JWT_SECRET || 'library-secret-key';
    const header = toBase64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = toBase64Url(JSON.stringify({
        sub: user._id.toString(),
        email: user.email,
        role: user.role,
        exp: Math.floor(Date.now() / 1000) + TOKEN_EXPIRATION_SECONDS
    }));
    const signature = createSignature(`${header}.${payload}`, secret);

    return `${header}.${payload}.${signature}`;
};

const verifyToken = (token) => {
    const secret = process.env.JWT_SECRET || 'library-secret-key';
    const [header, payload, signature] = token.split('.');

    if (!header || !payload || !signature) {
        throw new Error('Token invalide');
    }

    const expectedSignature = createSignature(`${header}.${payload}`, secret);
    if (signature !== expectedSignature) {
        throw new Error('Signature invalide');
    }

    const decodedPayload = JSON.parse(fromBase64Url(payload));
    if (decodedPayload.exp < Math.floor(Date.now() / 1000)) {
        throw new Error('Token expire');
    }

    return decodedPayload;
};

const sanitizeUser = (user) => {
    const userObject = user.toObject ? user.toObject() : { ...user };
    delete userObject.password;
    return userObject;
};

module.exports = {
    hashPassword,
    comparePassword,
    signToken,
    verifyToken,
    sanitizeUser
};
