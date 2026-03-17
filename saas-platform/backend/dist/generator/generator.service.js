"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeneratorService = void 0;
const common_1 = require("@nestjs/common");
let GeneratorService = class GeneratorService {
    generateSubdomain(name) {
        return name
            .toLowerCase()
            .replace(/\s+/g, '')
            .replace(/[^a-z0-9]/g, '');
    }
    generateDefaultPages(category) {
        if (category === 'salon') {
            return [
                { title: 'Home', slug: '/' },
                { title: 'Services', slug: '/services' },
                { title: 'Gallery', slug: '/gallery' },
                { title: 'Contact', slug: '/contact' }
            ];
        }
        if (category === 'restaurant') {
            return [
                { title: 'Home', slug: '/' },
                { title: 'Menu', slug: '/menu' },
                { title: 'Gallery', slug: '/gallery' },
                { title: 'Contact', slug: '/contact' }
            ];
        }
        return [
            { title: 'Home', slug: '/' },
            { title: 'About', slug: '/about' },
            { title: 'Contact', slug: '/contact' }
        ];
    }
};
exports.GeneratorService = GeneratorService;
exports.GeneratorService = GeneratorService = __decorate([
    (0, common_1.Injectable)()
], GeneratorService);
//# sourceMappingURL=generator.service.js.map