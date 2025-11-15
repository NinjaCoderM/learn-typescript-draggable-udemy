class ProjectList {

    private typeOfProjectList: 'active' | 'finished';
    private node: DocumentFragment;
    private element: HTMLElement;

    constructor(typeOfProjectList: 'active' | 'finished') {
        this.typeOfProjectList = typeOfProjectList;
        const template = document.getElementById('project-list')! as HTMLTemplateElement;

        const node = document.importNode(template.content, true);
        this.node = node;

        const element = node.firstElementChild as HTMLElement;
        element.id = `${this.typeOfProjectList}-projects`
        this.element = element;

        this.attach();
        this.renderContente()

    }

    private renderContente (){
        const listId = `${this.typeOfProjectList}-projects`;
        this.element.querySelector('ul')!.id = listId;
        this.element.querySelector('h2')!.textContent = this.typeOfProjectList.toUpperCase() + ' PROJECTS';


    }

    private attach(){
            document.getElementById('app')!.append(this.node);
    }
}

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
        if (Array.isArray(input) && input.length > 0) {
            const [title, description, peopleInput] = input;
            console.log(title, description, peopleInput);
            this.clearInput()
        }
        console.log(`Button clicked! Form submitted. ${input}`);
    }

    private gatherUserInput(): [string, string, number] | void {
        if(!this.validate({value: this.titleInputElement.value, required: true, minLength: 3})
           || !this.validate({value: this.descriptionInputElement.value, required: true, minLength: 3})
           || !this.validate({value: +this.peopleInputElement.value, required: true, min: 1})) {
            alert("Please enter a valid input!!!!!!");
            return;
        }
        return [this.titleInputElement.value, this.descriptionInputElement.value, this.peopleInputElement.valueAsNumber];
    }

    public clearInput() {
        this.titleInputElement.value = '';
        this.descriptionInputElement.value = '';
        this.peopleInputElement.value = '';
    }

    private validate(validatableInput: Validatable) {
        let isValid = true;
        if (validatableInput.required) {
            isValid = isValid && (!!validatableInput.value) && validatableInput.value.toString().trim().length !== 0
        }
        if (validatableInput.minLength != null && typeof validatableInput.value === 'string'){
            isValid = isValid  && validatableInput.value.length >= validatableInput.minLength;
        }
        if (validatableInput.maxLength != null && typeof validatableInput.value === 'string'){
            isValid = isValid && validatableInput.value.length <= validatableInput.maxLength;
        }
        if (validatableInput.min != null && typeof validatableInput.value === 'number'){
            isValid = isValid && validatableInput.value >= validatableInput.min;
        }
        if (validatableInput.max != null && typeof validatableInput.value === 'number'){
            isValid = isValid && validatableInput.value <= validatableInput.max;
        }
        return isValid;
    }
}


interface Validatable {
    value: string|number;
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
}

new ProjectInput();
new ProjectList('active');
new ProjectList('finished');

