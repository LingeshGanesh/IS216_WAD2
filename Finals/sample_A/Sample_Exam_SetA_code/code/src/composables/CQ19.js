// composable is a function that uses the Composition API to wrap up and reuse stateful logic
// think of it as a resuable package of reactive data

export function getPassedGrades(grades) {
    return grades.filter(grade => grade >= 50);
}

