require('dotenv').config();
const { ready, run, query } = require('./src/database/sqlite');
const bcrypt = require('bcryptjs');

async function seed() {
  try {
    await ready;
    console.log('🧹 Limpando banco...');

    run('DELETE FROM itens_pedido');
    run('DELETE FROM pedidos');
    run('DELETE FROM pizzas');
    run('DELETE FROM clientes');
    run('DELETE FROM usuarios');

    try {
      run("DELETE FROM sqlite_sequence WHERE name IN ('itens_pedido','pedidos','pizzas','clientes','usuarios')");
    } catch(_) { }

    console.log('✅ Banco limpo');

    const hash = await bcrypt.hash('123456', 10);

    run('INSERT INTO usuarios (nome, email, senha, perfil) VALUES (?, ?, ?, ?)',
      ['Administrador Master', 'admin@fortaleza.com', hash, 'Administrador']);
    run('INSERT INTO usuarios (nome, email, senha, perfil) VALUES (?, ?, ?, ?)',
      ['Atendente Oficial', 'atendente@fortaleza.com', hash, 'Atendente']);
    run('INSERT INTO usuarios (nome, email, senha, perfil) VALUES (?, ?, ?, ?)',
      ['Garcom Oficial', 'garcom@fortaleza.com', hash, 'Garcom']);

    console.log('✅ 3 usuários criados');

    const clientes = [
  ['Lucas Ferreira Santos','11991234501',{ rua: 'Rua das Acácias', numero: '142', bairro: 'Vila Madalena', cidade: 'São Paulo', cep: '05435-000' },'Canteiro de obras com restrição de espaço, descarregar com cuidado'],
  ['Camila Rodrigues Lima','11991234502',{ rua: 'Av. Paulista', numero: '900', bairro: 'Bela Vista', city: 'São Paulo', cep: '01310-100' },'Deixar materiais na portaria central de serviços'],
  ['Rafael Oliveira Costa','11991234503',{ rua: 'Rua Oscar Freire', numero: '55', bairro: 'Jardins', cidade: 'São Paulo', cep: '01426-001' },'Prefere recebimento e entrega de materiais após 19h'],
  ['Isabela Martins Souza','11991234504',{ rua: 'Rua Consolação', numero: '310', bairro: 'Consolação', cidade: 'São Paulo', cep: '01302-000' },'Ligar para o mestre de obras antes de descarregar'],
  ['Bruno Almeida Pereira','11991234505',{ rua: 'Rua Augusta', numero: '780', bairro: 'Cerqueira César', cidade: 'São Paulo', cep: '01304-001' },'Exige nota fiscal impressa anexada junto aos sacos'],
  ['Juliana Nascimento Dias','11991234506',{ rua: 'Rua Haddock Lobo', numero: '220', bairro: 'Jardim América', cidade: 'São Paulo', cep: '01414-000' },'Entrada permitida apenas para caminhões de pequeno porte'],
  ['Thiago Carvalho Mendes','11991234507',{ rua: 'Alameda Santos', numero: '415', bairro: 'Cerqueira César', cidade: 'São Paulo', cep: '01419-000' },'Cliente VIP - Prioridade máxima no descarregamento'],
  ['Fernanda Gomes Ribeiro','11991234508',{ rua: 'Rua Fradique Coutinho', numero: '88', bairro: 'Pinheiros', cidade: 'São Paulo', cep: '05416-010' },'Materiais devem ser cobertos caso esteja chovendo'],
  ['Diego Barbosa Freitas','11991234509',{ rua: 'Rua Wisard', numero: '305', bairro: 'Vila Madalena', cidade: 'São Paulo', cep: '05434-080' },'Descarregar os paletes diretamente no elevador de carga'],
  ['Larissa Teixeira Moura','11991234510',{ rua: 'Rua Amauri', numero: '60', bairro: 'Itaim Bibi', cidade: 'São Paulo', cep: '01448-000' },'Conferir a quantidade de argamassa junto com o conferente']
];

    for (const [nome, tel, end, obs] of clientes) {
      run('INSERT INTO clientes (nome, telefone, endereco, observacoes) VALUES (?, ?, ?, ?)',
        [nome, tel, JSON.stringify(end), obs]);
    }
    console.log('✅ 20 clientes criados');

    const pizzas = [
  ['Cimento Portland CP II','Cimento multiuso ideal para obras gerais, rebocos e estruturas de concreto','Clínker, gesso e adições de material pozolânico',{ P: 35, M: 45, G: 55 },'cimento'],
  ['Tinta Acrílica Premium','Alta cobertura e acabamento fosco, resistente a ações do tempo','Resina acrílica, pigmentos ativos, cargas minerais e água',{ P: 46, M: 58, G: 70 },'tintas'],
  ['Argamassa AC-III','Alta performance e colagem para porcelanatos, grandes formatos e fachadas','Cimento cinza, areia quartzosa selecionada e aditivos polímeros',{ P: 52, M: 65, G: 78 },'argamassa']

];

    

    for (const [nome, desc, ing, precos, cat] of pizzas) {
      run('INSERT INTO pizzas (nome, descricao, ingredientes, precos, categoria) VALUES (?, ?, ?, ?, ?)',
        [nome, desc, ing, JSON.stringify(precos), cat]);
    }
    console.log('✅ 20 pizzas criadas');

    console.log('======================================');
    console.log('🔥 SEED EXECUTADO COM SUCESSO!');
    console.log('======================================');
    console.log('Login: admin@fortaleza.com| Senha: 123456');
    console.log('======================================');
    process.exit(0);
  } catch (err) {
    console.error('❌ ERRO NO SEED:', err);
    process.exit(1);
  }
}

seed();
