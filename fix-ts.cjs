const fs = require('fs');
const path = require('path');

const filesToFix = [
  {
    path: 'src/components/books/BookCard.tsx',
    replaces: [
      { from: "import { Book }", to: "import type { Book }" },
      { from: "useTiltEffect(cardRef);", to: "useTiltEffect(cardRef as unknown as React.RefObject<HTMLElement>);" }
    ]
  },
  {
    path: 'src/components/layout/Footer.tsx',
    replaces: [
      { from: "import { Book, Instagram, Twitter, Facebook } from 'lucide-react';", to: "" },
      { from: "<Instagram size={18} />", to: "<span>IG</span>" },
      { from: "<Twitter size={18} />", to: "<span>TW</span>" },
      { from: "<Facebook size={18} />", to: "<span>FB</span>" }
    ]
  },
  {
    path: 'src/components/layout/HeroSection.tsx',
    replaces: [
      { from: "import React from 'react';\n", to: "" }
    ]
  },
  {
    path: 'src/components/layout/Navbar.tsx',
    replaces: [
      { from: "import React, { useState, useEffect } from 'react';", to: "import { useState, useEffect } from 'react';" }
    ]
  },
  {
    path: 'src/features/catalog/CategoriesSection.tsx',
    replaces: [
      { from: "import React from 'react';\n", to: "" }
    ]
  },
  {
    path: 'src/features/catalog/ExperienceSection.tsx',
    replaces: [
      { from: "import React from 'react';\n", to: "" }
    ]
  },
  {
    path: 'src/features/reviews/TestimonialsSection.tsx',
    replaces: [
      { from: "import React from 'react';\n", to: "" }
    ]
  },
  {
    path: 'src/hooks/useTiltEffect.ts',
    replaces: [
      { from: "import { useEffect, RefObject } from 'react';", to: "import { useEffect } from 'react';\nimport type { RefObject } from 'react';" },
      { from: "const x = ", to: "const _x = " },
      { from: "const y = ", to: "const _y = " }
    ]
  },
  {
    path: 'src/interfaces/book.repository.ts',
    replaces: [
      { from: "import { Book }", to: "import type { Book }" }
    ]
  },
  {
    path: 'src/services/api/book.service.ts',
    replaces: [
      { from: "import { Book }", to: "import type { Book }" },
      { from: "import { BookRepository }", to: "import type { BookRepository }" }
    ]
  }
];

filesToFix.forEach(f => {
  const fullPath = path.join('c:/A-Jun/Codex/Proyects/Lumine-Mind', f.path);
  if (fs.existsSync(fullPath)) {
    let content = fs.readFileSync(fullPath, 'utf8');
    f.replaces.forEach(r => {
      content = content.replace(r.from, r.to);
    });
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log(`Fixed ${f.path}`);
  }
});
