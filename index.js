class heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;

    this.ataques = {
      mago: "magia",
      guerreiro: "espada",
      monge: "artes marciais",
      ninja: "shuriken"
    };
  }

  ataque() {
    console.log(`O ${this.tipo} atacou usando ${this.ataques[this.tipo]}`);
  }
}

let meuHeroi = new heroi("Goku", 45, "monge");
meuHeroi.ataque(); // O monge atacou usando artes marciais
