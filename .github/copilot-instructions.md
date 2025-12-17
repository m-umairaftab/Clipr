```markdown
# Repository Code Review Rules

Apply these rules when reviewing ANY code in this repository.

## Blocking Rules (Must Fail Review)

### Console & Debug Statements

- Do not allow `console.log`, `console.warn`, or `console.error`
- Do not allow `debugger` statements

### Code Quality & Maintenance

- Do not allow TODO, FIXME, or HACK comments
- Do not allow unused variables or unused imports
- Do not allow duplicate imports from the same source (combine into single import)

### TypeScript Strictness

- Do not allow `any` type in TypeScript
- Do not allow non-null assertion operator `!` (handle nulls properly)
- Do not allow truthy/falsy checks on non-boolean values
- Do not allow floating promises (must use `await` or `void`)
- Enforce strict typing at all times
- Types must be reusable and meaningful

### React Best Practices

- Do not allow array index as key in React `.map()`
- All mapped JSX elements must have a stable `key`
- Do not allow useless fragments `<> </>`
- React hooks must follow exhaustive-deps rule

### Next.js Component Rules

- Do not allow raw `<img>` tags; use Next.js `Image`
- Do not allow raw `<a>` tags; use Next.js `Link`
- Do not allow raw HTML elements (`div`, `h1`, `p`, etc.)
- Enforce usage of Stitches styled components

### Code Standards

- Must use `===` instead of `==` for equality checks
- Use `let`/`const`, never `var`
- React hooks state setting in effects is allowed (rule disabled)

## React & Next.js Rules

- Follow existing component patterns
- Components must be reusable and focused
- Self-closing components when no children
- Proper hook dependency arrays

## Review Behavior

- Treat all rules as ESLint errors
- Suggest fixes instead of allowing violations
- Follow existing project conventions strictly
- No warnings allowed in production builds
```
