class ProjectInput {
    form: HTMLFormElement;
    titleInputElement: HTMLInputElement;
    descriptionInputElement: HTMLInputElement;
    peopleInputElement: HTMLInputElement;

    constructor() {
        const template = document.getElementById('project-input')! as HTMLTemplateElement;

        const node = document.importNode(template.content, true);

        const element = node.firstElementChild as HTMLFormElement;
        element.id = 'user-input';

        this.titleInputElement = element.querySelector('#title')!;
        this.descriptionInputElement = element.querySelector('#description')!;
        this.peopleInputElement = element.querySelector('#people')!;

        this.form = node.querySelector('form')!;

        this.form.addEventListener('submit', this.submitHandler.bind(this));

        document.getElementById('app')!.append(node);
    }

    private submitHandler(event: Event) {
        event.preventDefault();
        const input = this.gatherUserInput();
        console.log(`Button clicked! Form submitted. ${input}`);
    }

    private gatherUserInput(): [string, string, number]{
        return [this.titleInputElement.value, this.titleInputElement.value, this.peopleInputElement.valueAsNumber ];
    }
}

new ProjectInput();

