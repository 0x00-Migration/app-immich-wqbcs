var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
import { compareSync, hash } from 'bcrypt';
import jwt from 'jsonwebtoken';
import { createHash, createPublicKey, createVerify, randomBytes, randomUUID } from 'node:crypto';
import { createReadStream } from 'node:fs';
let CryptoRepository = class CryptoRepository {
    randomUUID() {
        return randomUUID();
    }
    randomBytes(size) {
        return randomBytes(size);
    }
    hashBcrypt(data, saltOrRounds) {
        return hash(data, saltOrRounds);
    }
    compareBcrypt(data, encrypted) {
        return compareSync(data, encrypted);
    }
    hashSha256(value) {
        return createHash('sha256').update(value).digest();
    }
    verifySha256(value, encryptedValue, publicKey) {
        const publicKeyBuffer = Buffer.from(publicKey, 'base64');
        const cryptoPublicKey = createPublicKey({
            key: publicKeyBuffer,
            type: 'spki',
            format: 'pem',
        });
        const verifier = createVerify('SHA256');
        verifier.update(value);
        verifier.end();
        const encryptedValueBuffer = Buffer.from(encryptedValue, 'base64');
        return verifier.verify(cryptoPublicKey, encryptedValueBuffer);
    }
    hashSha1(value) {
        return createHash('sha1').update(value).digest();
    }
    hashFile(filepath) {
        return new Promise((resolve, reject) => {
            const hash = createHash('sha1');
            const stream = createReadStream(filepath);
            stream.on('error', (error) => reject(error));
            stream.on('data', (chunk) => hash.update(chunk));
            stream.on('end', () => resolve(hash.digest()));
        });
    }
    randomBytesAsText(bytes) {
        return randomBytes(bytes).toString('base64').replaceAll(/\W/g, '');
    }
    signJwt(payload, secret, options) {
        return jwt.sign(payload, secret, { algorithm: 'HS256', ...options });
    }
    verifyJwt(token, secret) {
        return jwt.verify(token, secret, { algorithms: ['HS256'] });
    }
};
CryptoRepository = __decorate([
    Injectable()
], CryptoRepository);
export { CryptoRepository };
//# sourceMappingURL=crypto.repository.js.map