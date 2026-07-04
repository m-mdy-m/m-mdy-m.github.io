---
title: "cdin"
description: "A lightweight, Vim-modal text editor I wrote in C and Lua — started because my machine couldn't run anything heavier."
mood: technical
tags: ["c", "lua", "sdl3", "vim", "editor", "open-source"]
---

# cdin

[github.com/m-mdy-m/cdin](https://github.com/m-mdy-m/cdin)

---

I had a machine that couldn't run VS Code without choking. So I went looking for something light, found [lite](https://github.com/rxi/lite), and started using it. Then I started modifying it. Then I forked it. About a year later, that fork has grown into something I actually use daily.

That's cdin.

---

## What it is

A text editor. Small. Keyboard-driven. Built on a clean architecture: a thin C runtime at the bottom (window, renderer, SDL), and a full Lua editor layer on top. Every document, view, command, keymap, and plugin is Lua living in `data/`. If you can read Lua, you can read — and change — the entire editor without touching the compiler.

Vim-modal editing is built in and on by default. Normal mode from the start. Motions, operators, visual mode, the Ex command line — `:w`, `:q`, `:e`, `:!cmd`, file operations, shell integration. The `m` key opens a context-sensitive file manager menu. The status bar always shows the current mode.

---

## Why I built it

The honest reason: necessity. My old machine couldn't handle anything mainstream. lite was the lightest thing I could find that wasn't purely a toy. It had a smart architecture — the C/Lua split meant I could change editor behavior without a compile step — and a small enough codebase that I could actually read it.

So I started hacking on it. Added Vim modal editing (the thing I missed most). Migrated from SDL2 to SDL3. Rewrote the plugin system to use subdirectories. Ended up rewriting most of it, piece by piece, until it became its own thing.

---

## Technical decisions worth noting

**The C/Lua split is the good idea.** The C layer is maybe 3000 lines. It handles the window, the SDL event loop, font rasterization (stb_truetype, vendored), and the software renderer with a cell-based cache that skips unchanged screen regions. It knows nothing about documents or keybindings. That's all Lua.

**SDL3 instead of SDL2.** lite used SDL2. I migrated to SDL3 early. The hit-test API is cleaner, and the custom title bar (cdin draws its own minimize/maximize/close buttons) works better with it.

**No GPU dependency.** The renderer is software-only. It draws into an SDL surface, cached at the cell level. An idle editor redraws almost nothing.

**Plugins are just Lua files.** Drop a `.lua` file into `data/plugins/` and it loads at startup. No API to register against — plugins patch the same tables the core uses. Vim mode is itself just a plugin: `vimode.lua`, `ex.lua`, `fmenu.lua`, `shell.lua`.

---

## Structure

```
src/          C runtime: SDL3 window, software renderer, Lua embedding
data/core/    Lua editor core: documents, views, commands, keymap, syntax
data/plugins/ treeview, autocomplete, vim mode, language syntax, project search
data/user/    your config and color themes (a single init.lua)
```

Everything in `data/` is loaded at runtime. The binary is just the shell.

---

## Current state

v0.1.0-beta.1. Functional day-to-day — I use it — but still early. APIs may shift. Some things are stubs in the docs. No LSP yet, no multiple cursors, Visual mode is character-wise only.

Works on Linux, macOS, and Windows (MinGW). Building needs gcc, make, SDL3, and Lua 5.4.

---

```sh
git clone https://github.com/m-mdy-m/cdin.git
cd cdin && make
./build/linux-release/cdin path/to/project
```

---

If you want something minimal that you can actually understand and change — give it a try.
