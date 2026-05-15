# Angular Tutorial

This project is simple tutorials to learn more about Angular. This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.3.

---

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

### 8. Angular Materials

- **`MatButtonModule`** — display styled buttons with variants such as `mat-button`, `mat-raised-button`, `mat-icon-button`, and `mat-fab`.
- **`MatInputModule`** — style form input fields with Material Design using `matInput` inside `mat-form-field`.
- **`MatFormFieldModule`** — wrap input fields with floating labels, hints, and error messages.
- **`MatTableModule`** — render data in a structured table with `mat-table` and `matColumnDef`.
- **`MatPaginatorModule`** — add pagination controls to navigate through large data sets.
- **`MatSortModule`** — enable column sorting on tables by clicking column headers.
- **`MatDialogModule`** — open modal dialogs with `MatDialog.open()` and pass data between components.
- **`MatSnackBarModule`** — display brief notification messages at the bottom of the screen.
- **`MatSelectModule`** — render a dropdown select field with `mat-select` and `mat-option`.
- **`MatCheckboxModule`** — display styled checkboxes with two-way binding support.
- **`MatRadioModule`** — render radio button groups with `mat-radio-group` and `mat-radio-button`.
- **`MatDatepickerModule`** — add a calendar popup for date selection with `matDatepicker`.
- **`MatCardModule`** — display content in a structured card layout with header, content, and action sections.
- **`MatToolbarModule`** — build a top navigation bar with `mat-toolbar`.
- **`MatSidenavModule`** — create a side navigation drawer that can be toggled open and closed.
- **`MatIconModule`** — render Material Design icons using the `mat-icon` component.
- **`MatProgressSpinnerModule`** — show a loading spinner while data is being fetched.
- **`MatTooltipModule`** — display a tooltip on hover using the `matTooltip` directive.
- **`MatChipsModule`** — display tags or filters as interactive chip elements.
- **`MatMenuModule`** — create a dropdown context menu triggered by a button click.
- And more in https://material.angular.dev/

---

## Tech Stacks

- Node.js
- Angular
- Typescript

---

## System Requirements

- Node.js v16+ (v18+ Recommended)
- Angular CLI 16+
- Any Browser such as Chrome, Edge, or Firefox

---

## Contributions

If you would like to contribute, please create a pull request or open a new issue.

---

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

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

---

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

---

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

---

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

---

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

---

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

---

## Contact

- **Nguyen Vo Quoc Bao** - [nguyenvoquocbao292003@gmail.com](mailto:nguyenvoquocbao292003@gmail.com)
- **Github** - [https://github.com/QuocB-HC](https://github.com/QuocB-HC)
