'use client';

import { useState } from "react";

export default function useRegistro(){
    const [form, setForm] = useState(
        { 
            nome: '',
            sobreNome:'',
            usuario: '', 
            email: '',
            senha: '',
            confirmeSenha: ''

        }
    );

    if(form.senha !== form.confirmeSenha){
        alert('As senhas não estão iguais')
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
        setForm(f => ({ ...f, [e.target.name]: e.target.value }));

    return{form, handleChange }
}