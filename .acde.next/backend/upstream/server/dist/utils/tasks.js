export class Tasks {
    tasks = [];
    push(...tasks) {
        this.tasks.push(...tasks);
    }
    async all() {
        await Promise.all(this.tasks.map((item) => item()));
    }
}
//# sourceMappingURL=tasks.js.map