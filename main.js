const alunos = [
    { nome: "Alice", nota: 8.5 },
    { nome: "Bruno", nota: 5.0 },
    { nome: "Carla", nota: 7.0 },
    { nome: "Daniel", nota: 4.5 },
    { nome: "Eduarda", nota: 9.2 },
    { nome: "Felipe", nota: 6.0 }
    ];

    const filtrarAlunosAprovados = (listaAlunos) => {
    const alunosAprovados = listaAlunos.filter(aluno => aluno.nota >= 6);
    return alunosAprovados;
};

const aprovados = filtrarAlunosAprovados(alunos);

console.log(alunos);
console.log(aprovados);