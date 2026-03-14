# Welcome to @dndhub/taxonomy 🎉

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![npm](https://img.shields.io/npm/v/@dndhub/taxonomy.svg)](https://www.npmjs.com/package/@dndhub/taxonomy)
[![GitHub Pages](https://img.shields.io/badge/docs-GitHub%20Pages-blue)](https://dndhubs.com/docs/taxonomy)
[![Contributions Welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg?style=flat)](CONTRIBUTING.md)

> **@dndhub/taxonomy** is the official foundational type library for the entire DNDHUB ecosystem. It provides the canonical TypeScript taxonomy (unions, and branded types) used by DOMSpec, adapters, error handling, Fluxr, Synai, and every other layer.

## 🚀 Quick Start & Download

### Install via npm (recommended)

```bash
npm install @dndhub/taxonomy
```

### Or with Yarn / pnpm

```bash
yarn add @dndhub/taxonomy
# or
pnpm add @dndhub/taxonomy
```

### Usage example

```typescript
import type {
  ResourceTaxonomy,
  CoreErrorCategory,
  ActionVerbStatusTaxonomy,
  BrowserNameTaxonomy
} from '@dndhub/taxonomy';

const resource: ResourceTaxonomy = 'synai';           // type-safe
const status: ActionVerbStatusTaxonomy = 'published';
const errorCat: CoreErrorCategory = 'validation';
const browser: BrowserNameTaxonomy = 'chrome';
```

All types are exported from the root and fully documented in [PUBLIC_API.md](./PUBLIC_API.md) (auto-generated).

---

## Start Here

### For developers
- Explore our public foundational repositories
- Start with [DOMSpec](https://github.com/dndhubs/domspec)
- Review package-level READMEs, contribution guides, and security policies
- Follow the architecture and naming patterns used across the ecosystem

### For founders and product teams
- Explore how DNDHUBS approaches reusable infrastructure
- Follow the evolution of platforms like Fluxr, GEOCoLab, Trakrr, and DataOrb
- Watch for open libraries that can be adopted independently

### For contributors
We welcome contributors interested in:
- architecture
- standards
- TypeScript libraries
- developer tooling
- integrations
- documentation
- AI-assisted engineering systems

Please check each repository for its local contribution and security guidelines before contributing.

---

## Featured Public Direction

We are especially interested in advancing:

- ecosystem standards
- structured platform manifests
- modular library design
- developer experience
- AI-ready documentation and architecture
- reusable infrastructure for modern digital products

---

## Sponsors

Support from sponsors helps us build and maintain open-source foundations, shared standards, tooling, and ecosystem infrastructure across DNDHUBS.

➡️ **Become a sponsor:** [View sponsorship packages](./SPONSORSHIP.md)  
➡️ **Sponsor on GitHub:** [github.com/sponsors/dndhubs](https://github.com/sponsors/dndhubs)  
➡️ **Sponsor on Open Collective:** [https://opencollective.com/dndhub](https://opencollective.com/dndhub)

---

## 📚 What is DNDHUBS?

Data & Digital Hubs ecosystem is an Open-source, marketplace for community-to-enterprise solutions, managed by DNDHUBS LIMITED (`https://dndhubs.com`), that provides:

- 📊 Comprehensive tools for web development
- 🔧 TypeScript-first approach
- 🌐 Industry-standard compliance (ISO, HL7, SCOR)

🤝 **Contributing**  
We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.  
Ways to Contribute:

- 🐛 Report bugs and issues
- 💡 Suggest new features
- 📖 Improve documentation
- 🧪 Write tests
- 🎨 Submit logo designs

📖 **Documentation**

- [Getting Started](https://github.com/dndhubs/taxonomy/wiki/Getting-Started)
- [Taxonomy Guide](https://github.com/dndhubs/taxonomy/wiki/Taxonomy)
- [Development Journey](https://github.com/dndhubs/taxonomy/wiki/Development-Journey)
- [API Reference](https://github.com/dndhubs/taxonomy/wiki/API-Reference) (see also [PUBLIC_API.md](./PUBLIC_API.md))

🏆 **Community**

- GitHub Discussions: Join the conversation at `https://github.com/dndhubs/taxonomy/discussions`
- Twitter/X: Follow [@dndhubs](https://x.com/dndhubs) for updates
- LinkedIn: DNDHUBS LIMITED Updates (`https://dndhubs.com`)

📊 **Project Status**

- ✅ Taxonomy v1.0 defined
- 🔄 Documentation in progress
- 🔄 Community building
- 📅 Official launch: August 2025

📝 **License**  
This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

🙏 **Acknowledgments**  
Special thanks to all contributors and the open-source community for making this project possible, managed by DNDHUBS LIMITED.

<p align="center">
  Made with ❤️ by the DNDHUBS DOMSpec Community
</p>
```