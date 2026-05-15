# Angular Tutorial

This project is simple tutorials to learn more about Angular.

## Features

### 1. Signals

- **`signal()`** — create reactive state for counter value and toggle visibility flags.
- **`computed()`** — derive double counter value and conditional display text automatically when dependencies change.
- **`effect()`** — log counter and double counter value to console whenever they change.
- **`.set()`** — reset counter back to zero directly.
- **`.update()`** — increment and decrement counter based on its previous value.

### 2. Reusable Component

- **`@Input()` binding** — pass dynamic data (`label`, `color`, `title`, `show`) from parent to child component.
- **`@Output()` binding** — emit events (`clicked`, `close`) from child back to parent component.
- **`EventEmitter`** — handle button click and modal close actions through custom events.
- **Reusable Button** — a configurable button component with dynamic label and color via `@Input()`.
- **Reusable Modal** — a dynamic modal component with customizable title and visibility state via `@Input()`.
- **Parent state management** — control modal open/close state (`isModalOpen`) from the parent `AppComponent`.

### 3. Directives

- **`*ngIf`** — conditionally render content based on a boolean state.
- **`*ngFor`** — iterate over a list of items and render each one dynamically.
- **`*ngSwitch`** — render different content based on a matching value.
- **`*ngTemplate` & `*ngTemplateOutlet`** — define reusable template blocks and render them conditionally via `ngTemplateOutlet`.
- **`ng-content`** — project content from parent into child component using named slots (`header`, `body`, `footer`).
- **`*ngClass`** — apply CSS classes dynamically based on component state or data conditions.
- **`*ngStyle`** — bind inline styles dynamically based on component state.
- **`ngModel`** — two-way data binding between input field and component property with real-time validation feedback.
- **Custom Attribute Directive** — build a `appHighlight` directive using `@HostListener` to change background color and text color on `mouseenter` and `mouseleave` events.

### 4. Forms

- **`ngModel` two-way binding** — sync input field value with component property in real time.
- **Template-driven form** — build a registration form using `#f="ngForm"` and `[(ngModel)]` with built-in validation (`required`, `minlength`, `maxlength`, `email`, `pattern`).
- **Form validation feedback** — display error messages conditionally using `*ngIf` when a field is `invalid` and `touched`.
- **Disable submit button** — prevent form submission by binding `[disabled]="f.invalid"` when the form is invalid.
- **Reactive form** — build a profile form using `FormGroup` and `FormControl` without relying on template directives.
- **`formControlName` binding** — connect input fields to reactive form controls via `formControlName`.
- **Custom validator directive** — implement `appEvenNumber` directive using `NG_VALIDATORS` and `Validator` interface to validate that the input value is an even number.

### 5. Http Client

- **`HttpClient`** — send HTTP requests (`GET`, `POST`, `DELETE`) to a REST API using Angular's built-in `HttpClient`.
- **`Injectable` service** — centralize all API calls inside `StudentService` and inject it into components via dependency injection.
- **`Observable` & `subscribe()`** — handle asynchronous HTTP responses reactively using RxJS `Observable`.
- **`ngOnInit`** — fetch and display the student list automatically when the component initializes.
- **Add student** — send a `POST` request with a new student object and prepend the result to the list using `unshift()`.
- **Delete student** — send a `DELETE` request by student ID and remove the entry from the local list using `filter()`.
- **Auto-generate MSSV** — generate a random 8-digit student ID on the client side using `Math.random()`.
- **Input validation** — prevent form submission and alert the user when name or email fields are empty.
- **`keydown.enter` binding** — trigger add student action when pressing the Enter key on input fields.

### 6. Routing

- **`RouterModule`** — configure client-side navigation using `RouterModule.forRoot()` with a defined routes array.
- **`routerLink`** — navigate between pages declaratively in templates without reloading the browser.
- **`router-outlet`** — render the matched route component dynamically inside the main layout.
- **Dynamic route parameter** — define and navigate to `/user/:id` to display detail page for a specific user.
- **`ActivatedRoute`** — read the dynamic `:id` parameter from the URL using `route.snapshot.paramMap.get()`.
- **`Router.navigate()`** — navigate programmatically back to the user list using `this.router.navigate(['/users'])`.
- **Wildcard route (`**`)** — catch all unmatched URLs and redirect to a `NotFoundComponent` (404 page).

### 7. Pipes

- **`DatePipe`** — format a `Date` object using built-in formats (`shortDate`, `mediumDate`, `fullDate`) and custom patterns (`dd/MM/yyyy`, `HH:mm:ss`, `EEEE dd MMMM yyyy`) with timezone support (`GMT+7`).
- **`UpperCasePipe`** — transform a string to all uppercase characters.
- **`LowerCasePipe`** — transform a string to all lowercase characters.
- **`TitleCasePipe`** — capitalize the first letter of each word in a string.
- **`CurrencyPipe`** — format a number as currency with options for symbol, currency code, and decimal precision.
- **`PercentPipe`** — convert a decimal number to a percentage display (e.g. `0.25` → `25%`).
- **`SlicePipe`** — extract a subset of a string or array using start and end index.
- **`JsonPipe`** — display a JavaScript object or array as a formatted JSON string using `<pre>`.

## Tech Stacks

- Node.js
- Angular
- Typescript

## System Requirements

- Node.js v16+ (v18+ Recommended)
- Angular CLI 16+
- Any Browser such as Chrome, Edge, or Firefox

## Contributions

If you would like to contribute, please create a pull request or open a new issue.

## Installing and Running the Project

### 1. Clone Repository

```sh
git clone https://github.com/QuocB-HC/AngularTutorials.git
cd TutorialName
```

### 2. Install Dependencies

```sh
npm install
```

### 3. Launch Application

```sh
ng serve
```
