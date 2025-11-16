
interface Draggable {
    dragStartHandler(event: DragEvent): void;
    dragEndHandler(event: DragEvent): void;
}

interface DragTarget {
    dragOverHandler(event: DragEvent): void;
    dropHandler(event: DragEvent): void;
    dragLeaveHandler(event: DragEvent): void;
}

interface IProject {
    id: `${string}-${string}-${string}-${string}-${string}`;
    title: string;
    description: string;
    people: number,
    status: 'active'|'finished';
}

type Listener = (projects: IProject[]) => void;

class ProjectState {
    private listeners: Listener[] = []
    private projects:  IProject[] = []
    private static instance: ProjectState;
    private constructor() {}
    static getInstance() {
        if (!ProjectState.instance) {
            ProjectState.instance = new ProjectState();
        }
        return ProjectState.instance;
    }
    addProject(title: string, description: string, numberOrPeople: number) {
        const newProject: IProject = {
            id: crypto.randomUUID(),
            title: title,
            description: description,
            people: numberOrPeople,
            status: 'active',
        }
        this.projects.push(newProject);
        this.updateListeners();
    }
    addListener(listenerFn: Listener) {
        this.listeners.push(listenerFn);
    }
    moveProject(prjId: string, targetStatus: 'active' | 'finished') {
        //console.log(this.projects)
        const project = this.projects.find(p => p.id === prjId);
        if (project && project.status !== targetStatus) {
            project.status = targetStatus;
            this.updateListeners();
        }
    }
    private updateListeners(){
        this.listeners.forEach(listener => {
            listener(this.projects.slice())
        })
    }
}

const projectState = ProjectState.getInstance();

class ProjectList implements DragTarget{

    private typeOfProjectList: 'active' | 'finished';
    private node: DocumentFragment;
    private element: HTMLElement;
    private assignedProjects: IProject[];

    constructor(typeOfProjectList: 'active' | 'finished') {
        this.typeOfProjectList = typeOfProjectList;
        const template = document.getElementById('project-list')! as HTMLTemplateElement;
        this.assignedProjects =  [];

        const node = document.importNode(template.content, true);
        this.node = node;

        const element = node.firstElementChild as HTMLElement;
        element.id = `${this.typeOfProjectList}-projects`
        this.element = element;

        this.configure();
        projectState.addListener((projects: IProject[]) => {
            this.assignedProjects = [];
            projects.forEach((project: IProject) => {
                if(typeOfProjectList===project.status && !this.assignedProjects.find(p=>p.id === project.id)) {
                    this.assignedProjects.push(project);
                }
            })
            this.renderProjects();
        });

        this.attach();
        this.renderContente()

    }

    dragLeaveHandler(_: DragEvent): void {
        const childUl = this.element.querySelector('ul')! as HTMLUListElement;
        childUl.classList.remove('droppable');
    }

    dragOverHandler(event: DragEvent): void {
        if(event.dataTransfer && event.dataTransfer.types[0] === 'text/plain'){
            event.preventDefault(); //Default is not allow drooping -> drop only allowed when preventDefault
            const childUl = this.element.querySelector('ul')! as HTMLUListElement;
            childUl.classList.add('droppable');
        }
    }

    dropHandler(event: DragEvent): void {
        const prjId = event.dataTransfer!.getData('text/plain');
        projectState.moveProject(prjId, this.typeOfProjectList)
    }

    private renderProjects(){
        const listEl = document.getElementById(`${this.typeOfProjectList}-projects`)! as HTMLUListElement;
        const childUl = listEl.querySelector('ul')! as HTMLUListElement;
        childUl.innerHTML = '';
        //listEl.appendChild(document.createElement('ul'));
        this.assignedProjects.forEach((project: IProject) => {
            new ProjectItem(project.title, project, childUl)
            //const listItem = document.createElement('li');
            //listItem.textContent = project.title;
            //childUl.appendChild(listItem)
        })

    }

    private renderContente (){
        const listId = `${this.typeOfProjectList}-projects-list`;
        this.element.querySelector('ul')!.id = listId;
        this.element.querySelector('h2')!.textContent = this.typeOfProjectList.toUpperCase() + ' PROJECTS';


    }

    private attach(){
            document.getElementById('app')!.append(this.node);
    }

    private configure(){
        this.element.addEventListener('dragover', this.dragOverHandler.bind(this));
        this.element.addEventListener('dragleave', this.dragLeaveHandler.bind(this));
        this.element.addEventListener('drop', this.dropHandler.bind(this));
    }
}

class ProjectItem implements Draggable{
    private node: DocumentFragment;
    private element: HTMLElement;
    private project: IProject;
    private childUL: HTMLUListElement

    constructor(hostId: string, project: IProject, childUL: HTMLUListElement) {
        this.childUL = childUL;
        this.project = project;
        const template = document.getElementById('single-project')! as HTMLTemplateElement;

        const node = document.importNode(template.content, true);
        this.node = node;

        const element = node.firstElementChild as HTMLElement;
        element.id = hostId
        this.element = element;

        this.configure();
        this.attach();
        this.renderContente()
    }

    dragEndHandler(_: DragEvent): void {
        console.log('dragEnd');
    }

    dragStartHandler(event: DragEvent): void {
        event.dataTransfer!.setData('text/plain', this.project.id);
        event.dataTransfer!.effectAllowed = 'move';
    }



    private renderContente (){
        this.element.querySelector('h2')!.textContent = this.project.title;
        this.element.querySelector('h3')!.textContent = this.project.people.toString();
        this.element.querySelector('p')!.textContent = this.project.description;
    }

    private attach(){
        this.childUL.append(this.node);
    }

    private configure(){
        this.element.addEventListener('dragstart', this.dragStartHandler.bind(this));
        this.element.addEventListener('dragend', this.dragEndHandler.bind(this));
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
            projectState.addProject(title, description, peopleInput);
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

