# Accessibility Playground

## FlyRank Foundations Task

This project contains three interactive React + TypeScript components built from scratch without a component library:

- Modal Dialog
- Tabs
- Disclosure

The components follow the W3C ARIA Authoring Practices patterns and were tested using keyboard-only interaction.

## Keyboard Testing

### Modal
- Tab reaches the trigger and modal controls.
- Escape closes the modal.
- Tab and Shift+Tab stay within the modal.
- Focus returns to the trigger after closing.

### Tabs
- Tab reaches the active tab.
- ArrowRight and ArrowLeft move between tabs.
- Home moves to the first tab.
- End moves to the last tab.

### Disclosure
- Tab reaches each disclosure button.
- Enter and Space toggle the content.
- `aria-expanded` changes between true and false.

## shadcn/ui comparison

The project also includes notes comparing the hand-built components with shadcn/ui's generated Dialog and Tabs implementations.

## Run

```bash
npm install
npm run dev
```
