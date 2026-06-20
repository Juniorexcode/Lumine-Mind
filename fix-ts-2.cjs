const fs = require('fs');
const path = require('path');

const filesToFix = [
  {
    path: 'src/components/layout/HeroSection.tsx',
    replaces: [
      { from: "import React, { useEffect, useRef } from 'react';", to: "import { useEffect, useRef } from 'react';" },
      { from: "import React, { useRef, useEffect } from 'react';", to: "import { useRef, useEffect } from 'react';" },
      { from: "import React from 'react';", to: "" }
    ]
  },
  {
    path: 'src/components/layout/Navbar.tsx',
    replaces: [
      { from: "import React, { useState, useEffect } from 'react';", to: "import { useState, useEffect } from 'react';" },
      { from: "import React from 'react';", to: "" }
    ]
  },
  {
    path: 'src/features/catalog/ExperienceSection.tsx',
    replaces: [
      { from: "import React, { useRef } from 'react';", to: "import { useRef } from 'react';" },
      { from: "import React from 'react';", to: "" }
    ]
  },
  {
    path: 'src/hooks/useTiltEffect.ts',
    replaces: [
      { from: "import { useEffect } from 'react';\nimport type { RefObject } from 'react';", to: "import { useEffect, type RefObject } from 'react';" },
      { from: "const _x = ", to: "// const _x = " },
      { from: "const _y = ", to: "// const _y = " }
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
