// Angular uses CUSTOM_ELEMENTS_SCHEMA (set in app.component.ts) to allow
// custom elements in templates. Unlike React/Vue/Svelte, there is no clean
// way to augment Angular's template type system with Elena's element types —
// the Elena props types conflict with HTMLElement's built-in properties
// (e.g. `translate`) when intersected, collapsing the type to `never`.
//
// CUSTOM_ELEMENTS_SCHEMA bypasses template type-checking for unknown elements,
// so no additional declarations are needed here.
export {};
