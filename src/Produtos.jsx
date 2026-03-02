import React, { useState, useEffect } from 'react'
import './Produtos.css'
import api from './services/api'

const Produtos = () => {

    const [produtos, setProdutos] = useState([])
    const [nome, setNome] = useState('')
    const [quantidade, setQuantidade] = useState('')
    const [preco, setPreco] = useState('')

    async function listarProdutos() {
        try {
            const response = await api.get('/produtos')

            if (Array.isArray(response.data)) {
                setProdutos(response.data)
            } else {
                setProdutos([])
            }

        } catch (error) {
            console.log(error)
            setProdutos([]) 
        }
    }

    async function cadastrarProduto() {
        if (!nome || !quantidade || !preco) {
            alert('preencha todos os campos')
            return
        }

        try {
            await api.post('/produtos', {
                nome,
                quantidade: Number(quantidade),
                preco: Number(preco)
            })

            limparCampos()
            listarProdutos()

        } catch (error) {
            alert('erro ao cadastrar')
        }
    }

    async function excluirProduto(id) {
        try {
            await api.delete(`/produtos/${id}`)
            listarProdutos()
        } catch (error) {
            alert('erro ao excluir')
        }
    }

    async function atualizarProduto(id) {
        if (!nome || !quantidade || !preco) {
            alert('preencha os campos acima para atualizar')
            return
        }

        try {
            await api.put(`/produtos/${id}`, {
                nome,
                quantidade: Number(quantidade),
                preco: Number(preco)
            })

            limparCampos()
            listarProdutos()

        } catch (error) {
            alert('erro ao atualizar')
        }
    }

    function limparCampos() {
        setNome('')
        setQuantidade('')
        setPreco('')
    }

    useEffect(() => {
        listarProdutos()
    }, [])

    return (
        <div className='containerProdutos'>

            <h2>Cadastro de Produtos</h2>

            <input 
                type="text"
                placeholder="nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
            />

            <input 
                type="number"
                placeholder="quantidade"
                value={quantidade}
                onChange={(e) => setQuantidade(e.target.value)}
            />

            <input 
                type="number"
                placeholder="preço"
                value={preco}
                onChange={(e) => setPreco(e.target.value)}
            />

            <button onClick={cadastrarProduto}>
                cadastrar
            </button>

            <hr />

            <h3>Lista de Produtos</h3>

            {produtos.length === 0 && (
                <p>Nenhum produto cadastrado</p>
            )}

            {produtos.map((p) => (
                <div key={p.id}>
                    <p>
                        {p.nome} - {p.quantidade} - R$ {p.preco}
                    </p>

                    <button onClick={() => excluirProduto(p.id)}>
                        excluir
                    </button>

                    <button onClick={() => atualizarProduto(p.id)}>
                        atualizar com os dados acima
                    </button>
                </div>
            ))}

        </div>
    )
}

export default Produtos