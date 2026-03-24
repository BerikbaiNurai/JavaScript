export class UserProfileForm {

    constructor(containerId, vm) {
        this.container =
            document.getElementById(containerId);
        this.vm = vm;
    }

    render() {

        this.container.innerHTML = `
            <h1>MVVM Form</h1>

            <input data-field="firstName"
                placeholder="First Name"
                value="${this.vm.firstName}">

            <input data-field="lastName"
                placeholder="Last Name"
                value="${this.vm.lastName}">

            <input data-field="email"
                placeholder="Email"
                value="${this.vm.email}">

            <p>Full Name: ${this.vm.fullName}</p>
        `;

        this.container.oninput = (e) => {
            const field = e.target.dataset.field;

            if (field) {
                this.vm[field] = e.target.value;
            }
        };
    }
}