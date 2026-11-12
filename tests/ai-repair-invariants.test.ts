import { describe, it, expect } from 'vitest';
import { OllamaQwenService } from '../server/services/ollama-service.ts';
import { LaTeXErrorParser } from '../server/compiler/error-parser.ts';

describe('AI Repair & Diff Invariants', () => {
  it('rejects unanchored/empty search strings and never prepends to document', () => {
    const doc = '\\documentclass{article}\n\\begin{document}\nHello World\n\\end{document}';
    const patch = { search: '', replace: '\\documentclass[12pt]{article}' };
    const res = OllamaQwenService.applySearchReplacePatch(doc, patch);

    expect(res.applied).toBe(false);
    expect(res.patchedContent).toBe(doc);
    expect(res.patchedContent.startsWith('\\documentclass[12pt]{article}')).toBe(false);
  });

  it('rejects patches that would inject duplicate documentclass commands', () => {
    const doc = '\\documentclass{article}\n\\usepackage{amsmath}\n\\begin{document}\n$x=1$\n\\end{document}';
    const patch = {
      search: '\\usepackage{amsmath}',
      replace: '\\usepackage{amsmath}\n\\documentclass{article}',
    };
    const res = OllamaQwenService.applySearchReplacePatch(doc, patch);

    expect(res.applied).toBe(false);
    expect(res.patchedContent).toBe(doc);
  });

  it('identifies system library / package files and isolates them from project slicing', () => {
    expect(LaTeXErrorParser.isSystemPackageFile('tikzlibrarypositioning.code.tex')).toBe(true);
    expect(LaTeXErrorParser.isSystemPackageFile('/usr/share/texlive/texmf-dist/tex/latex/base/article.cls')).toBe(true);
    expect(LaTeXErrorParser.isSystemPackageFile('C:\\miktex\\tex\\latex\\amsmath\\amsmath.sty')).toBe(true);
    expect(LaTeXErrorParser.isSystemPackageFile('main.tex')).toBe(false);
    expect(LaTeXErrorParser.isSystemPackageFile('chapters/intro.tex')).toBe(false);
    expect(LaTeXErrorParser.isSystemPackageFile('references.bib')).toBe(false);
  });

  it('safely handles fixDiagnostic when error file is an external package without modifying project content', async () => {
    const service = new OllamaQwenService();
    const doc = '\\documentclass{article}\n\\usepackage{tikz}\n\\usetikzlibrary{shapes,arrows,positioning,calc}\n\\begin{document}\nHello\n\\end{document}';

    const req = {
      diagnostic: {
        id: 'err-pkg',
        file: 'tikzlibrarypositioning.code.tex',
        line: 55,
        message: 'LaTeX Error: Two \\documentclass or \\documentstyle commands.',
        severity: 'error' as const,
      },
      fileContent: doc,
    };

    const res = await service.fixDiagnostic(req);
    expect(res.success).toBe(false);
    expect(res.patchedContent).toBe(doc);
    expect(res.explanation).toContain('tikzlibrarypositioning.code.tex');
    expect(res.explanation).toContain('external package');
  });

  it('correctly applies bounded atomic replacements when target line exists', () => {
    const doc = '\\documentclass{article}\n\\begin{document}\n\\sectioin{Introduction}\n\\end{document}';
    const patch = {
      search: '\\sectioin{Introduction}',
      replace: '\\section{Introduction}',
    };
    const res = OllamaQwenService.applySearchReplacePatch(doc, patch);

    expect(res.applied).toBe(true);
    expect(res.patchedContent).toContain('\\section{Introduction}');
    expect(res.patchedContent).not.toContain('\\sectioin{Introduction}');
  });
});
