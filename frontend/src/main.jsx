
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import {
    CheckCircle2,
    Sun,
    Moon,
    List,
    Columns3,
    CalendarDays,
    Folder,
    LogOut,
    Plus
} from 'lucide-react';

import './style.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

function App() {
    const [lang, L] = useState(localStorage.lang || 'es');
    const [dark, D] = useState(localStorage.theme === 'dark');

    const [session, S] = useState(() => {
        try {
            return JSON.parse(sessionStorage.session || 'null');
        } catch {
            return null;
        }
    });

    const [mode, M] = useState(
        location.pathname === '/verify' ? 'verify' : 'login'
    );

    // Recuperar la última sección seleccionada.
    const [view, V] = useState(
        sessionStorage.getItem('tasklyView') || 'list'
    );

    const [tasks, T] = useState([]);
    const [cats, C] = useState([]);
    const [edit, E] = useState(null);
    const [detail, Q] = useState(null);
    const [msg, G] = useState('');
    const [search, F] = useState('');
    // Recuperar el mes y año seleccionados del calendario.
    const [month, H] = useState(() => {
        const savedMonth = sessionStorage.getItem('tasklyMonth');
        const date = savedMonth ? new Date(savedMonth) : new Date();
        return Number.isNaN(date.getTime()) ? new Date() : date;
    });
    const [filter, K] = useState('all');

    const tr = (es, en) => lang === 'es' ? es : en;

    const status = {
        pending: tr('Pendiente', 'Pending'),
        progress: tr('En progreso', 'In progress'),
        done: tr('Completada', 'Done')
    };

    const priority = {
        low: tr('Baja', 'Low'),
        medium: tr('Media', 'Medium'),
        high: tr('Alta', 'High')
    };

    // Guardar las preferencias de idioma y tema.
    useEffect(() => {
        document.documentElement.dataset.theme = dark ? 'dark' : 'light';
        localStorage.theme = dark ? 'dark' : 'light';
        localStorage.lang = lang;
        document.documentElement.lang = lang;
    }, [dark, lang]);

    // Guardar la sección actual para mantenerla al recargar.
    useEffect(() => {
        sessionStorage.setItem('tasklyView', view);
    }, [view]);

    // Guardar el mes seleccionado del calendario.
    useEffect(() => {
        sessionStorage.setItem('tasklyMonth', month.toISOString());
    }, [month]);

    async function api(path, method = 'GET', body) {
        const r = await fetch(API + path, {
            method,
            headers: {
                'Content-Type': 'application/json',
                ...(session ? {
                    Authorization: 'Bearer ' + session.token
                } : {})
            },
            ...(body ? {
                body: JSON.stringify(body)
            } : {})
        });

        if (r.status === 204) return;

        const data = await r.json();

        if (!r.ok) {
            if (r.status === 401 && session) {
                S(null);
                sessionStorage.removeItem('session');
            }

            throw Error(data.message);
        }

        return data;
    }

    async function run(fn) {
        G('');

        try {
            await fn();
        } catch (e) {
            G(e.message);
        }
    }

    async function load() {
        const [t, c] = await Promise.all([
            api('/tasks'),
            api('/categories')
        ]);

        T(t);
        C(c);
    }

    useEffect(() => {
        if (session) run(load);
    }, [session]);

    const controls = (
        <div className="controls">
            <button onClick={() => L(lang === 'es' ? 'en' : 'es')}>
                {lang === 'es' ? 'EN' : 'ES'}
            </button>

            <button
                aria-label={tr('Cambiar tema', 'Toggle theme')}
                onClick={() => D(!dark)}
            >
                {dark ? <Sun /> : <Moon />}
            </button>
        </div>
    );

    const logo = (
        <h2 className="logo">
            <CheckCircle2 /> Taskly
        </h2>
    );

    const notice = msg && (
        <p role="status" className="notice">
            {msg}
        </p>
    );

    if (!session || mode === 'verify') {
        return (
            <main className="auth">
                {controls}

                <section className="panel">
                    {logo}

                    <h1>
                        {{
                            login: tr('Iniciar sesión', 'Sign in'),
                            register: tr('Crear cuenta', 'Create account'),
                            verify: tr('Verificar correo', 'Verify email'),
                            resend: tr('Reenviar activación', 'Resend activation')
                        }[mode]}
                    </h1>

                    {notice}

                    <form
                        onSubmit={e => {
                            e.preventDefault();

                            const data = Object.fromEntries(
                                new FormData(e.target)
                            );

                            run(async () => {
                                const result = await api(
                                    '/auth/' + mode,
                                    'POST',
                                    mode === 'verify'
                                        ? {
                                            token: new URLSearchParams(
                                                location.search
                                            ).get('token')
                                        }
                                        : data
                                );

                                if (mode === 'login') {
                                    S(result);
                                    sessionStorage.session = JSON.stringify(result);
                                } else {
                                    G(
                                        mode === 'verify'
                                            ? tr('Correo verificado', 'Email verified')
                                            : tr('Revisá tu correo', 'Check your email')
                                    );

                                    if (mode === 'verify') {
                                        history.replaceState({}, '', '/');
                                    }

                                    M('login');
                                }
                            });
                        }}
                    >
                        {mode === 'register' && (
                            <label>
                                {tr('Nombre', 'Name')}
                                <input
                                    name="name"
                                    required
                                    maxLength="100"
                                />
                            </label>
                        )}

                        {mode !== 'verify' && (
                            <label>
                                Email
                                <input
                                    name="email"
                                    type="email"
                                    required
                                />
                            </label>
                        )}

                        {['login', 'register'].includes(mode) && (
                            <label>
                                {tr('Contraseña', 'Password')}
                                <input
                                    name="password"
                                    type="password"
                                    minLength="8"
                                    required
                                />
                            </label>
                        )}

                        <button className="primary">
                            {tr('Continuar', 'Continue')}
                        </button>
                    </form>

                    <div className="links">
                        {['login', 'register', 'resend']
                            .filter(x => x !== mode)
                            .map(x => (
                                <button
                                    key={x}
                                    onClick={() => {
                                        M(x);
                                        G('');
                                    }}
                                >
                                    {{
                                        login: tr('Ingresar', 'Sign in'),
                                        register: tr('Registrarme', 'Register'),
                                        resend: tr('Reenviar correo', 'Resend email')
                                    }[x]}
                                </button>
                            ))}
                    </div>
                </section>
            </main>
        );
    }

    const isCat = view === 'categories';

    const visible = tasks.filter(t =>
        t.title.toLowerCase().includes(search.toLowerCase()) &&
        (filter === 'all' || t.status === filter)
    );

    const blank = () => isCat
        ? {
            name: '',
            color: '#22c55e'
        }
        : {
            title: '',
            description: '',
            category_id: cats[0]?.id || '',
            status: 'pending',
            priority: 'medium',
            due_date: null
        };

    const path = isCat ? '/categories' : '/tasks';

    const card = t => (
        <article className="task" key={t.id}>
            <button
                className="tasktitle"
                onClick={() => Q(t)}
            >
                {t.title}
            </button>

            <small>
                {cats.find(c => c.id === t.category_id)?.name}
                {' · '}
                {priority[t.priority]}
                {' · '}
                {status[t.status]}
            </small>

            <small>{t.due_date || ''}</small>

            <div className="actions">
                <button onClick={() => E({ ...t })}>
                    {tr('Editar', 'Edit')}
                </button>

                <button
                    onClick={() => run(async () => {
                        if (confirm(tr('¿Eliminar?', 'Delete?'))) {
                            await api('/tasks/' + t.id, 'DELETE');
                            await load();
                        }
                    })}
                >
                    {tr('Eliminar', 'Delete')}
                </button>
            </div>
        </article>
    );

    return (
        <div className="layout">
            <aside>
                {logo}

                <nav>
                    {[
                        ['list', List, tr('Lista', 'List')],
                        ['kanban', Columns3, 'Kanban'],
                        ['calendar', CalendarDays, tr('Calendario', 'Calendar')],
                        ['categories', Folder, tr('Categorías', 'Categories')]
                    ].map(([v, I, n]) => (
                        <button
                            className={view === v ? 'active' : ''}
                            key={v}
                            onClick={() => {
                                V(v);
                                E(null);
                                Q(null);
                            }}
                        >
                            <I />
                            {n}
                        </button>
                    ))}
                </nav>

                <button
                    onClick={() => {
                        S(null);
                        sessionStorage.removeItem('session');
                        T([]);
                        C([]);
                        E(null);
                        Q(null);
                        M('login');
                    }}
                >
                    <LogOut />
                    {tr('Salir', 'Sign out')}
                </button>
            </aside>

            <main>
                <header>
                    <div>
                        <small>
                            {tr('Tu espacio de trabajo', 'Your workspace')}
                        </small>

                        <h1>
                            {tr('Hola', 'Hello')}, {session.user.name}
                        </h1>
                    </div>

                    {controls}
                </header>

                {notice}

                <div className="stats">
                    {[
                        [tr('Total', 'Total'), tasks.length],
                        [
                            tr('Pendientes', 'Pending'),
                            tasks.filter(t => t.status !== 'done').length
                        ],
                        [
                            tr('Completadas', 'Done'),
                            tasks.filter(t => t.status === 'done').length
                        ]
                    ].map(([n, v]) => (
                        <section className="panel" key={n}>
                            <small>{n}</small>
                            <h2>{v}</h2>
                        </section>
                    ))}
                </div>

                <div className="toolbar">
                    <h2>
                        {isCat
                            ? tr('Categorías', 'Categories')
                            : tr('Mis tareas', 'My tasks')}
                    </h2>

                    <button
                        className="primary"
                        onClick={() => {
                            if (!isCat && !cats.length) {
                                V('categories');

                                E({
                                    name: '',
                                    color: '#22c55e'
                                });

                                G(
                                    tr(
                                        'Creá primero una categoría',
                                        'Create a category first'
                                    )
                                );
                            } else {
                                E(blank());
                            }
                        }}
                    >
                        <Plus />
                        {tr('Nuevo', 'New')}
                    </button>
                </div>

                {!isCat && (
                    <div className="toolbar">
                        <input
                            placeholder={tr('Buscar tareas', 'Search tasks')}
                            value={search}
                            onChange={e => F(e.target.value)}
                        />

                        <select
                            value={filter}
                            onChange={e => K(e.target.value)}
                        >
                            <option value="all">
                                {tr('Todos', 'All')}
                            </option>

                            {Object.entries(status).map(([k, v]) => (
                                <option key={k} value={k}>
                                    {v}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                {isCat ? (
                    <div className="cards">
                        {cats.map(c => (
                            <article className="task" key={c.id}>
                                <button
                                    className="tasktitle"
                                    onClick={() => Q(c)}
                                >
                                    <span style={{ color: c.color }}>●</span>
                                    {' '}{c.name}
                                </button>

                                <div className="actions">
                                    <button onClick={() => E(c)}>
                                        {tr('Editar', 'Edit')}
                                    </button>

                                    <button
                                        onClick={() => run(async () => {
                                            if (confirm(tr('¿Eliminar?', 'Delete?'))) {
                                                await api(
                                                    path + '/' + c.id,
                                                    'DELETE'
                                                );

                                                await load();
                                            }
                                        })}
                                    >
                                        {tr('Eliminar', 'Delete')}
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : view === 'kanban' ? (
                    <div className="kanban">
                        {Object.entries(status).map(([k, v]) => (
                            <section className="panel" key={k}>
                                <h3>{v}</h3>

                                {visible
                                    .filter(t => t.status === k)
                                    .map(card)}
                            </section>
                        ))}
                    </div>
                ) : view === 'calendar' ? (
                    <>
                        <div className="toolbar">
                            <button
                                onClick={() => H(
                                    new Date(
                                        month.getFullYear(),
                                        month.getMonth() - 1,
                                        1
                                    )
                                )}
                            >
                                ‹
                            </button>

                            <strong>
                                {month.toLocaleDateString(lang, {
                                    month: 'long',
                                    year: 'numeric'
                                })}
                            </strong>

                            <button
                                onClick={() => H(
                                    new Date(
                                        month.getFullYear(),
                                        month.getMonth() + 1,
                                        1
                                    )
                                )}
                            >
                                ›
                            </button>
                        </div>

                        <div className="calendar">
                            {Array.from(
                                {
                                    length: new Date(
                                        month.getFullYear(),
                                        month.getMonth(),
                                        1
                                    ).getDay()
                                },
                                (_, i) => (
                                    <div key={'empty' + i} />
                                )
                            )}

                            {Array.from(
                                {
                                    length: new Date(
                                        month.getFullYear(),
                                        month.getMonth() + 1,
                                        0
                                    ).getDate()
                                },
                                (_, i) => {
                                    const date = `${month.getFullYear()}-${String(
                                        month.getMonth() + 1
                                    ).padStart(2, '0')}-${String(
                                        i + 1
                                    ).padStart(2, '0')}`;

                                    return (
                                        <div className="day" key={date}>
                                            <small>{i + 1}</small>

                                            {visible
                                                .filter(t => t.due_date === date)
                                                .map(t => (
                                                    <button
                                                        key={t.id}
                                                        onClick={() => Q(t)}
                                                    >
                                                        {t.title}
                                                    </button>
                                                ))}
                                        </div>
                                    );
                                }
                            )}
                        </div>
                    </>
                ) : (
                    <div className="cards">
                        {visible.map(card)}
                    </div>
                )}

                {edit && (
                    <div className="overlay">
                        <section className="panel modal">
                            <h2>
                                {edit.id
                                    ? tr('Editar', 'Edit')
                                    : tr('Crear', 'Create')}
                            </h2>

                            {notice}

                            <form
                                onSubmit={e => {
                                    e.preventDefault();

                                    run(async () => {
                                        const data = isCat
                                            ? {
                                                name: edit.name,
                                                color: edit.color
                                            }
                                            : {
                                                title: edit.title,
                                                description: edit.description,
                                                category_id: Number(edit.category_id),
                                                status: edit.status,
                                                priority: edit.priority,
                                                due_date: edit.due_date || null
                                            };

                                        await api(
                                            path + (edit.id ? '/' + edit.id : ''),
                                            edit.id ? 'PUT' : 'POST',
                                            data
                                        );

                                        E(null);
                                        await load();
                                    });
                                }}
                            >
                                {(isCat
                                    ? ['name', 'color']
                                    : [
                                        'title',
                                        'description',
                                        'category_id',
                                        'status',
                                        'priority',
                                        'due_date'
                                    ]
                                ).map(k => (
                                    <label key={k}>
                                        {{
                                            name: tr('Nombre', 'Name'),
                                            color: 'Color',
                                            title: tr('Título', 'Title'),
                                            description: tr('Descripción', 'Description'),
                                            category_id: tr('Categoría', 'Category'),
                                            status: tr('Estado', 'Status'),
                                            priority: tr('Prioridad', 'Priority'),
                                            due_date: tr('Vencimiento', 'Due date')
                                        }[k]}

                                        {['category_id', 'status', 'priority'].includes(k) ? (
                                            <select
                                                value={edit[k]}
                                                onChange={e => E({
                                                    ...edit,
                                                    [k]: e.target.value
                                                })}
                                            >
                                                {(k === 'category_id'
                                                    ? cats.map(c => [c.id, c.name])
                                                    : Object.entries(
                                                        k === 'status' ? status : priority
                                                    )
                                                ).map(([a, b]) => (
                                                    <option key={a} value={a}>
                                                        {b}
                                                    </option>
                                                ))}
                                            </select>
                                        ) : k === 'description' ? (
                                            <textarea
                                                value={edit[k]}
                                                onChange={e => E({
                                                    ...edit,
                                                    [k]: e.target.value
                                                })}
                                            />
                                        ) : (
                                            <input
                                                required={['name', 'title', 'color'].includes(k)}
                                                type={
                                                    k === 'color'
                                                        ? 'color'
                                                        : k === 'due_date'
                                                            ? 'date'
                                                            : 'text'
                                                }
                                                value={edit[k] || ''}
                                                onChange={e => E({
                                                    ...edit,
                                                    [k]: e.target.value
                                                })}
                                            />
                                        )}
                                    </label>
                                ))}

                                <button className="primary">
                                    {tr('Guardar', 'Save')}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => E(null)}
                                >
                                    {tr('Cancelar', 'Cancel')}
                                </button>
                            </form>
                        </section>
                    </div>
                )}

                {detail && (
                    <div className="overlay">
                        <section className="panel modal">
                            <h2>{detail.title || detail.name}</h2>

                            <p>{detail.description}</p>

                            {detail.title && (
                                <p>
                                    {status[detail.status]}
                                    {' · '}
                                    {priority[detail.priority]}
                                    {' · '}
                                    {detail.due_date || '—'}
                                    {' · '}
                                    {cats.find(c => c.id === detail.category_id)?.name}
                                </p>
                            )}

                            <button
                                onClick={() => {
                                    E(detail);
                                    Q(null);
                                }}
                            >
                                {tr('Editar', 'Edit')}
                            </button>

                            <button onClick={() => Q(null)}>
                                {tr('Cerrar', 'Close')}
                            </button>
                        </section>
                    </div>
                )}
            </main>
        </div>
    );
}

createRoot(document.getElementById('root')).render(<App />);
