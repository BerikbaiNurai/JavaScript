import { ViewModel } from '../base/ViewModel.js';

export class UserProfileViewModel extends ViewModel {

    constructor() {
        super();

        this.defineProperty('firstName', '');
        this.defineProperty('lastName', '');
        this.defineProperty('email', '');
        this.defineProperty('errors', {});

        this.$watch('firstName', () => this.validate());
        this.$watch('lastName', () => this.validate());
        this.$watch('email', () => this.validate());
    }

    get fullName() {
        return `${this.firstName} ${this.lastName}`.trim()
            || 'Anonymous';
    }

    validate() {

        const errors = {};

        if (this.firstName.length < 2)
            errors.firstName = "Too short";

        if (this.lastName.length < 2)
            errors.lastName = "Too short";

        if (!this.email.includes('@'))
            errors.email = "Invalid email";

        this.errors = errors;
    }
}