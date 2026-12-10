# Changelog

All notable changes to the LocTex project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.1] - 2026-12-10

### Fixed
- **PDF Scroll Preservation on Recompile**: Kept rendered PDF pages mounted during same-project recompiles and restored the saved `scrollTop` (clamped to the new document height) once pages resize, preventing the preview from jumping back to page 1 on save/recompile.

---

## [1.2.0] - 2026-11-30

### Changed
- **Docker & Web-First `main` Branch**: Moved the Electron desktop shell, `electron-builder` packaging config, and desktop icon assets to the dedicated `feat/electron-desktop` branch to keep `main` focused on the Docker Compose and web deployment.
- **Documentation**: Updated `README.md` with Docker-first quick start instructions, accurate dual-process local dev commands (`npm run server` + `npm run dev`), and branch overview.
- **Database Isolation Tests**: Migrated the `LOCTEX_DATA_DIR` SQLite isolation test into `tests/db.test.ts`.

### Removed
- **Electron Dependencies & Coupling**: Removed `electron`, `electron-builder`, `electron/*`, `electron-builder.json`, `scripts/generate-ico.cjs`, `resources/icon.ico`, `ElectronAPI` type declarations, and Electron window-control hooks from `DashboardHeader.tsx` and `HeaderPill.tsx` on `main`.

---

## [1.1.0] - 2026-11-12

### Added
- **Line Wrapping in Editor Pane**: Added `EditorView.lineWrapping` to CodeMirror extension configuration, preventing horizontal runaway text and improving long mathematical proof readability.
- **Diagnostic File Provenance Guard**: Added `isProjectFile` check to error parser and Ollama Qwen service to separate user project files from TeX distribution internal packages (e.g., `tikzlibrarypositioning.code.tex`).
- **Preamble Invariant Protection**: Enforced invariant validation ensuring AI search/replace patches cannot inject duplicate `\documentclass` commands into existing documents.
- **Comprehensive AI Diff & Invariant Test Suite**: Added `tests/ai-repair-invariants.test.ts` covering error rejection, no-prepend fallbacks, and boundary protection.

### Fixed
- **Runtime-Aware Window Controls**: Replaced hardcoded traffic-light window controls (Close, Minimize, Maximize) with runtime checks that only render when running inside Electron desktop environment, keeping browser view clean and functional.
- **Top Bar Centering**: Centered the top status pill and document action toolbar using absolute horizontal translation (`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2`).
- **Split-Pane Container Calculations**: Replaced hardcoded viewport width subtraction with dynamic container bounding rect calculations (`getBoundingClientRect()`) for smooth editor and PDF preview resizing.
- **AI Atomic Diff Patching**: Prohibited empty/unanchored search strings in `applySearchReplacePatch`, preventing unintended full-document prepends or overwrites.

---

## [1.0.0] - 2026-11-11

### Initial Release
- Offline-first LaTeX research studio with local Docker Compose and desktop support.
- Local Ollama AI copilot with Qwen 2.5 Coder integration.
- Bidirectional SyncTeX jump navigation between editor and PDF viewer.
- Deterministic heuristic auto-repair for common LaTeX compilation errors.
