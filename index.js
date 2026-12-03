const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { createClient } = require('@supabase/supabase-js');

const app = express();

app.use(cors());
app.use(express.json());

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
);

// Listar tarefas
app.get('/tarefas', async (req, res) => {
    const { data, error } = await supabase
        .from('tarefas')
        .select('*')
        .order('id');

    if (error) return res.status(500).json(error);

    res.json(data);
});

// Criar tarefa
app.post('/tarefas', async (req, res) => {
    const { title } = req.body;

    const { data, error } = await supabase
        .from('tarefas')
        .insert([{ title, completed: false }])
        .select();

    if (error) return res.status(500).json(error);

    res.json(data);
});

// Editar tarefa
app.put('/tarefas/:id', async (req, res) => {
    const { id } = req.params;
    const { title, completed } = req.body;

    const { data, error } = await supabase
        .from('tarefas')
        .update({ title, completed })
        .eq('id', id)
        .select();

    if (error) return res.status(500).json(error);

    res.json(data);
});

// Deletar tarefa
app.delete('/tarefas/:id', async (req, res) => {
    const { id } = req.params;

    const { error } = await supabase
        .from('tarefas')
        .delete()
        .eq('id', id);

    if (error) return res.status(500).json(error);

    res.json({ mensagem: 'Tarefa deletada!' });
});

// Iniciar servidor
app.listen(process.env.PORT || 3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});