class ProjectInput {
    form: HTMLFormElement;

    constructor() {
        const template = document.getElementById('project-input')! as HTMLTemplateElement;

        const node = document.importNode(template.content, true);

        const element = node.firstElementChild as HTMLFormElement;
        element.id = 'user-input';

        this.form = node.querySelector('form')!;

        this.form.addEventListener('submit', this.submitHandler);

        document.getElementById('app')!.append(node);
    }

    private submitHandler(event: Event) {
        event.preventDefault();
        console.log('Button clicked! Form submitted.');
    }
}

new ProjectInput();

