const db = require('../config/database');

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

exports.createClient = async (req, res) =>{
    const { name, email, phone } = req.body;

    if (!name || !email) {
        return res.status(400).send({message: 'Nome e Email são obrigatórios'});
    }
    if (!validateEmail(email)) {
        return res.status(400).send({message: 'Formato de Email inválido'});
    }

    try {
        const emailExists = await db.query('SELECT email FROM clients WHERE email = $1', [email]);
        if (emailExists.rowCount > 0) {
            return res.status(409).send({message: 'Este email já está cadastrado'});
        }

        const { rows } = await db.query(
            'INSERT INTO clients (name, email, phone) VALUES ($1, $2, $3) RETURNING *',
            [name, email, phone]
        );

        res.status(201).send({
            message: 'Cliente adicionado com sucesso!',
            client: rows[0],
        });
    } catch (error) {
        console.error('Erro em getAllClients:', error);
        res.status(500).send({message: 'Erro de Servidor.'});
    };
};

exports.getAllClients = async(req, res) => {
        try {
            const { rows } = await db.query('SELECT * FROM clients ORDER BY name ASC');
            res.status(200).send(rows);            
        } catch (error) {
            console.error('Erro em getClientById: ', error);
            res.status(500).send({message: 'Erro no Servidor.'});
        }
};

exports.getClientById = async (req, res) => {
  const { id } = req.params;
  try {
    const { rows, rowCount } = await db.query('SELECT * FROM clients WHERE id = $1', [id]);

    if (rowCount === 0) {
      return res.status(404).send({ message: 'Cliente não encontrado.' });
    }

    res.status(200).send(rows[0]);
  } catch (error) {
    console.error('Erro em getClientById:', error);
    res.status(500).send({ message: 'Erro no servidor.' });
  }
};

exports.updateClient = async (req, res) =>{
    const { id } = req.params;
    const { name, email, phone } = req.body;

    try {
        const clientExists = await db.query('SELECT * FROM clients WHERE id = $1', [id]);
        if (clientExists.rowCount === 0) {
            return res.status(404).send({message: 'Cliente não encontrado'});
        }

        if (email) {
            if (!validateEmail(email)) {
                return res.status(400).send({message: 'Formato de Email inválido.'});                                
            }
            const emailInUse = await db.query('SELECT email FROM clients WHERE email = $1 AND id != $2', [email, id]);
            if (emailInUse.rowCount > 0) {
                return res.status(409).send({message: 'Esse email já está em uso por outro cliente'});                
            }
        }

        const currentClient = clientExists.rows[0];

        const newName = name || currentClient.name;
        const newEmail = email || currentClient.email;
        const newPhone = phone || currentClient.phone;

        const { rows } = await db.query(
            'UPDATE clients SET name = $1, email = $2, phone = $3, updated_at = CURRENT_TIMESTAMP WHERE id = $4 RETURNING *',
            [newName, newEmail, newPhone, id]
        );

        res.status(200).send({
            message: 'Cliente atualizado com sucesso!',
            clien: rows[0],
        });
    } catch (error) {
        console.error('Erro em updateClient', error);
        res.status(500).send({message: 'Erro no Servidor.'});
    }
};

exports.deleteClient = async (req, res) =>{
    const { id } = req.params;
    try {
        const { rowCount } = await db.query('DELETE FROM clients WHERE id = $1', [id]);

        if (rowCount === 0) {
            return res.status(400).send({message: 'Cliente não encontrado.'});
        }

        res.status(204).send();
    } catch (error) {
        console.error('Erro em deleteClient: ', error);
        res.status(500).send({message: 'Erro no Servidor.'});
    }
};