'use client';

import useRegistro from '../hooks/useRegistro';
import './Registro.css';
export default function Registro() {
    const { form, handleChange } = useRegistro();
    return (
        <section>
            <div className='formulario'>
                <form>
                    <h1>Sing Up</h1>

                    <div className='container-inputs'>
                        <div className="cont-input">
                            <input
                                onChange={handleChange}
                                type="text" name='nome'
                                placeholder='digite o seu nome' />
                            <input
                                onChange={handleChange}
                                type="text" name='sobrenome'
                                placeholder='digite o sua senha'
                            />
                        </div>

                        <input
                            onChange={handleChange}
                            type="text" name='usuario'
                            placeholder='digite o seu usuario'
                        />
                        <input
                            onChange={handleChange}
                            type="email" name='email'
                            placeholder='digite o seu email'

                        />

                        <div className="cont-input">
                            <input
                                onChange={handleChange}
                                type="password" name='senha'
                                placeholder='digite o sua senha' />
                            <input
                                onChange={handleChange}
                                type="password" name='confimeSenha'
                                placeholder='Confirme sua senha'
                            />
                        </div>

                        <p>
                            <input type="checkbox" name='confirmar' />
                            Eu concordo. Clicando em Registrar,
                            você concorda com os termos e condições de uso
                        </p>

                    </div>

                    <div className="btn-cont">
                        <a href="">Registrar</a>
                        <a href="">Entrar</a>
                    </div>

                </form>
            </div>
            <div className="image"></div>
        </section>
    )
}