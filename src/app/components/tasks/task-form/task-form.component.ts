export class TaskFormComponent {
  title = '';
  description = '';

  submit() {
    // TODO: add task via TaskService
    console.log('add task', this.title);
  }
}
