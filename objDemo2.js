let employee = {
    id: 101,
    name: "Ram",
    salary: 50000,
    isActive: true,
    display: function () {
        console.log("Employee created");
    },
    print: function () {
        console.log(this.id);
        console.log(this.name);
        console.log(this.isActive);
        this.display();
    }
}

employee.print()