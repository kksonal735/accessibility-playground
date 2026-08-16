# Accessibility Component Comparison Notes

## What I built

I built three interactive components from scratch in React + TypeScript:

1. Modal Dialog
2. Tabs
3. Disclosure

I did not use a component library for these original implementations.

## Keyboard testing

### Modal Dialog
- Tab and Shift+Tab keep focus inside the modal.
- Escape closes the dialog.
- Focus moves into the dialog when it opens.
- Focus returns to the trigger after closing.

### Tabs
- The active tab is reachable with Tab.
- ArrowRight and ArrowLeft move between tabs.
- Home moves to the first tab.
- End moves to the last tab.
- ARIA tab and tabpanel relationships are included.

### Disclosure
- Enter and Space activate the button.
- `aria-expanded` changes between true and false.
- `aria-controls` connects the button to the disclosure content.

## What shadcn/ui handled that I initially missed

### 1. More robust reusable behavior

My hand-built components focus on the core ARIA pattern and keyboard behavior required for the exercise. A production component system such as shadcn/ui provides a more complete set of reusable primitives and interaction details, reducing the amount of accessibility behavior I have to maintain myself.

### 2. Focus and interaction edge cases

My modal implements a basic focus trap and focus restoration. A production dialog implementation handles more of the dialog lifecycle and interaction edge cases than my small playground implementation. This showed me that accessibility is not only about adding ARIA attributes; focus behavior and dismissal behavior also need careful engineering.

### 3. Reusable composition and TypeScript structure

My components were written specifically for this playground. shadcn's generated source is structured as reusable UI primitives, so the same dialog or tabs implementation can be composed in different screens without rewriting the accessibility logic.

## What I learned

Building the components first helped me understand why accessible UI libraries need so much interaction logic. ARIA attributes alone do not make a component accessible. Keyboard behavior, focus management, state, and relationships between controls and content all matter.

I also learned that reading open-source component code is useful because I can compare my simpler implementation with a production-oriented implementation and identify what I would need to improve before using the component in a larger application.
