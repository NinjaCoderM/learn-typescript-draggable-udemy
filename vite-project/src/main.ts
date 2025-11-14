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
        if(Array.isArray(input)&&input.length>0) {
            const [title, description, peopleInput] = input;
            console.log(title, description, peopleInput);
            this.clearInput()
        }
        console.log(`Button clicked! Form submitted. ${input}`);
    }

    private gatherUserInput(): [string, string, number]|void{
        if(this.titleInputElement.value.length===0 || this.descriptionInputElement.value.length===0 || this.peopleInputElement.value.length===0) {
            alert("Please enter a valid input");
            return;
        }
        return [this.titleInputElement.value, this.descriptionInputElement.value, this.peopleInputElement.valueAsNumber ];
    }

    public clearInput(){
        this.titleInputElement.value = '';
        this.descriptionInputElement.value = '';
        this.peopleInputElement.value = '';
    }
}

new ProjectInput();

