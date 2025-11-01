

function sumArray(numbers) {
    if (!Array.isArray(numbers)) throw new TypeError("Argument must be an array");
    return numbers.reduce((sum, n) => {
        if (typeof n !== "number" || isNaN(n)) throw new TypeError("Array must contain only numbers");
        return sum + n;
    }, 0);
}



function doubleArrayElements(numbers) {
    if (!Array.isArray(numbers)) throw new TypeError("Argument must be an array");
    return numbers.map(n => {
        if (typeof n !== "number" || isNaN(n)) throw new TypeError("Array must contain only numbers");
        return n * 2;
    });
}



class SkillsManager {
    constructor() {
        this.skills = [];
    }

    addSkill(skill) {
        if (typeof skill !== "string" || !skill.trim()) {
            throw new TypeError("Skill must be a non-empty string");
        }
        if (!this.skills.includes(skill)) {
            this.skills.push(skill);
        }
    }

    removeSkill(skill) {
        const index = this.skills.indexOf(skill);
        if (index !== -1) {
            this.skills.splice(index, 1);
            return true;
        }
        return false;
    }

    listSkills() {
        return [...this.skills];
    }
}


export { sumArray, doubleArrayElements, SkillsManager };
