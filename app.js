    // COMENTARIOS.HTML
    if (document.getElementById('comentariosBox')) {
        const comentariosBox = document.getElementById('comentariosBox');
        comentariosBox.innerHTML = '';
        // Card container with two columns
        const card = document.createElement('div');
        card.style.background = '#fff';
        card.style.padding = '2.2rem 2rem 2rem 2rem';
        card.style.borderRadius = '16px';
        card.style.boxShadow = '0 4px 16px #0002';
        card.style.maxWidth = '900px';
        card.style.margin = '2em auto';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.alignItems = 'center';
        // Title
        const title = document.createElement('h2');
        title.textContent = 'Comentarios y Consultas';
        title.style.marginBottom = '1.5em';
        card.appendChild(title);
        // Two-column layout
        const row = document.createElement('div');
        row.style.display = 'flex';
        row.style.gap = '2.5em';
        row.style.width = '100%';
        row.style.justifyContent = 'center';
        // Left: input form
        const left = document.createElement('div');
        left.style.flex = '1 1 320px';
        left.style.maxWidth = '380px';
        left.style.display = 'flex';
        left.style.flexDirection = 'column';
        // Input area
        const input = document.createElement('textarea');
        input.rows = 8;
        input.style.width = '100%';
        input.style.margin = '0 0 0.7em 0';
        input.style.padding = '0.9em 1.2em';
        input.style.border = '2px solid #9cafc5ff';
        input.style.borderRadius = '12px';
        input.style.fontSize = '1.08em';
        input.placeholder = 'Escribe tu comentario o consulta...';
        left.appendChild(input);
        // Button group
        const btnGroup = document.createElement('div');
        btnGroup.style.display = 'flex';
        btnGroup.style.gap = '1em';
        btnGroup.style.margin = '0 0 1.2em 0';
        // Send button
        const sendBtn = document.createElement('button');
        sendBtn.textContent = 'Enviar';
        sendBtn.style.background = '#2563eb';
        sendBtn.style.color = '#fff';
        sendBtn.style.padding = '0.7em 2em';
        sendBtn.style.border = 'none';
        sendBtn.style.borderRadius = '8px';
        sendBtn.style.cursor = 'pointer';
        sendBtn.style.fontSize = '1.08em';
        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Borrar';
        deleteBtn.style.background = '#ef4444';
        deleteBtn.style.color = '#fff';
        deleteBtn.style.padding = '0.7em 2em';
        deleteBtn.style.border = 'none';
        deleteBtn.style.borderRadius = '8px';
        deleteBtn.style.cursor = 'pointer';
        deleteBtn.style.fontSize = '1.08em';
        btnGroup.appendChild(sendBtn);
        btnGroup.appendChild(deleteBtn);
        left.appendChild(btnGroup);
        // Message
        const msg = document.createElement('div');
        msg.style.minHeight = '1.5em';
        left.appendChild(msg);
        row.appendChild(left);
        // Right: comments table
        const right = document.createElement('div');
        right.style.flex = '1 1 320px';
        right.style.maxWidth = '420px';
        right.style.background = '#f8fafc';
        right.style.border = '1.5px solid #e0e7ef';
        right.style.borderRadius = '12px';
        right.style.padding = '1.2em 1em';
        right.style.display = 'flex';
        right.style.flexDirection = 'column';
        right.style.minHeight = '340px';
        // Comments table
        const commentsTable = document.createElement('table');
        commentsTable.style.width = '100%';
        commentsTable.style.borderCollapse = 'collapse';
        commentsTable.style.fontSize = '1em';
        // Table header
        const thead = document.createElement('thead');
        const headRow = document.createElement('tr');
        ['Comentario', 'Acciones'].forEach(h => {
            const th = document.createElement('th');
            th.textContent = h;
            th.style.textAlign = 'left';
            th.style.padding = '0.4em 0.5em';
            th.style.color = '#2563eb';
            th.style.fontWeight = 'bold';
            headRow.appendChild(th);
        });
        thead.appendChild(headRow);
        commentsTable.appendChild(thead);
        // Table body
        const tbody = document.createElement('tbody');
        commentsTable.appendChild(tbody);
        right.appendChild(commentsTable);
        row.appendChild(right);
        card.appendChild(row);
        // Comments logic
        function getComments() {
            return JSON.parse(localStorage.getItem('comentarios_consulta_arr') || '[]');
        }
        function setComments(arr) {
            localStorage.setItem('comentarios_consulta_arr', JSON.stringify(arr));
        }
        function renderComments() {
            tbody.innerHTML = '';
            const arr = getComments();
            if (arr.length === 0) {
                const tr = document.createElement('tr');
                const td = document.createElement('td');
                td.colSpan = 2;
                td.textContent = 'No hay comentarios aún.';
                td.style.color = '#888';
                td.style.textAlign = 'center';
                tr.appendChild(td);
                tbody.appendChild(tr);
                return;
            }
            arr.forEach((c, idx) => {
                const tr = document.createElement('tr');
                // Comment cell or edit
                const commentTd = document.createElement('td');
                commentTd.style.padding = '0.4em 0.5em';
                if (c.editing) {
                    const editInput = document.createElement('textarea');
                    editInput.value = c.text;
                    editInput.rows = 2;
                    editInput.style.width = '100%';
                    editInput.style.borderRadius = '8px';
                    editInput.style.padding = '0.5em 1em';
                    commentTd.appendChild(editInput);
                    // Save/Cancel
                    const saveBtn = document.createElement('button');
                    saveBtn.textContent = 'Guardar';
                    saveBtn.style.background = '#10b981';
                    saveBtn.style.color = '#fff';
                    saveBtn.style.border = 'none';
                    saveBtn.style.borderRadius = '7px';
                    saveBtn.style.padding = '0.5em 1.5em';
                    saveBtn.style.marginRight = '0.7em';
                    saveBtn.style.cursor = 'pointer';
                    const cancelBtn = document.createElement('button');
                    cancelBtn.textContent = 'Cancelar';
                    cancelBtn.style.background = '#e5e7eb';
                    cancelBtn.style.color = '#222';
                    cancelBtn.style.border = 'none';
                    cancelBtn.style.borderRadius = '7px';
                    cancelBtn.style.padding = '0.5em 1.5em';
                    cancelBtn.style.cursor = 'pointer';
                    commentTd.appendChild(saveBtn);
                    commentTd.appendChild(cancelBtn);
                    saveBtn.onclick = () => {
                        const val = editInput.value.trim();
                        if (!val) return;
                        arr[idx].text = val;
                        arr[idx].editing = false;
                        setComments(arr);
                        renderComments();
                    };
                    cancelBtn.onclick = () => {
                        arr[idx].editing = false;
                        setComments(arr);
                        renderComments();
                    };
                } else {
                    commentTd.textContent = c.text;
                }
                tr.appendChild(commentTd);
                // Actions cell
                const actionsTd = document.createElement('td');
                actionsTd.style.padding = '0.4em 0.5em';
                // Edit/Delete
                if (!c.editing) {
                    const editBtn = document.createElement('button');
                    editBtn.textContent = 'Editar';
                    editBtn.style.background = '#f59e42';
                    editBtn.style.color = '#fff';
                    editBtn.style.border = 'none';
                    editBtn.style.borderRadius = '7px';
                    editBtn.style.padding = '0.5em 1.5em';
                    editBtn.style.marginRight = '0.7em';
                    editBtn.style.cursor = 'pointer';
                    const delBtn = document.createElement('button');
                    delBtn.textContent = 'Borrar';
                    delBtn.style.background = '#ef4444';
                    delBtn.style.color = '#fff';
                    delBtn.style.border = 'none';
                    delBtn.style.borderRadius = '7px';
                    delBtn.style.padding = '0.5em 1.5em';
                    delBtn.style.cursor = 'pointer';
                    actionsTd.appendChild(editBtn);
                    actionsTd.appendChild(delBtn);
                    editBtn.onclick = () => {
                        arr[idx].editing = true;
                        setComments(arr);
                        renderComments();
                    };
                    delBtn.onclick = () => {
                        arr.splice(idx, 1);
                        setComments(arr);
                        renderComments();
                    };
                }
                tr.appendChild(actionsTd);
                tbody.appendChild(tr);
            });
        }
        renderComments();
        // Send button logic
        sendBtn.onclick = () => {
            const text = input.value.trim();
            if (!text) {
                msg.style.color = 'red';
                msg.textContent = 'El comentario no puede estar vacío.';
                return;
            }
            const arr = getComments();
            arr.push({ text });
            setComments(arr);
            msg.style.color = 'green';
            msg.textContent = 'Comentario guardado.';
            input.value = '';
            renderComments();
        };
        // Delete button logic (clears all)
        deleteBtn.onclick = () => {
            setComments([]);
            msg.style.color = 'green';
            msg.textContent = 'Todos los comentarios fueron borrados.';
            renderComments();
        };
        // Back button
        const comentariosBackBtn = document.createElement('button');
        comentariosBackBtn.textContent = 'Volver al Menú';
        comentariosBackBtn.style.marginTop = '2em';
        comentariosBackBtn.onclick = () => window.location.href = 'menu.html';
        card.appendChild(comentariosBackBtn);
        comentariosBox.appendChild(card);
    }
// --- Carreras Data ---
const CARRERAS = [
    'Ingeniería en Sistemas',
    'Backend Development',
    'Data Science',
    'Big Data',
    'Programación',
    'Administración de Empresas',
    'Diseño Gráfico',
    'Ingeniería Civil',
    'Marketing Digital',
    'UX/UI Design',
];


    // INDEX.HTML MAIN MENU
    if (document.getElementById('mainMenu')) {
        const mainMenu = document.getElementById('mainMenu');
        mainMenu.innerHTML = '';
        const buttons = [
            { text: 'Login', href: 'login.html', className: '' },
            { text: 'Register', href: 'create_user.html', className: 'secondary' }
        ];
        buttons.forEach(btn => {
            const button = document.createElement('button');
            button.textContent = btn.text;
            if (btn.className) button.className = btn.className;
            button.addEventListener('click', () => {
                window.location.href = btn.href;
            });
            mainMenu.appendChild(button);
        });
    }

    // MENU.HTML
    if (document.getElementById('menuBox')) {
        const menuBox = document.getElementById('menuBox');
        menuBox.innerHTML = '';
        // Card container
        const card = document.createElement('div');
        card.style.background = '#fff';
        card.style.padding = '2.5rem 2rem';
        card.style.borderRadius = '14px';
        card.style.boxShadow = '0 4px 16px rgba(0,0,0,0.10)';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.alignItems = 'center';
        card.style.gap = '2rem';
        card.style.minWidth = '340px';
        // Title
        const title = document.createElement('h2');
        title.textContent = 'Menú Principal';
        title.style.marginBottom = '0.5em';
        card.appendChild(title);
        // Menu options
        const options = [
            { text: 'Seleccionar Carrera/Cursos', href: 'select_carrera.html', color: '#10b981', icon: '<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" width="24" height="24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"></path></svg>' },
            { text: 'Ver Carreras', href: 'carreras.html', color: '#2563eb', icon: '<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" width="24" height="24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 20l9-5-9-5-9 5 9 5zm0 0V4"></path></svg>' },
            { text: 'Comentarios y Consultas', href: 'comentarios.html', color: '#f59e42', icon: '<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" width="24" height="24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 8h2a2 2 0 012 2v8a2 2 0 01-2 2H7a2 2 0 01-2-2V10a2 2 0 012-2h2m4-4v4m0 0l-2-2m2 2l2-2"></path></svg>' }
        ];
        const btnGroup = document.createElement('div');
        btnGroup.style.display = 'flex';
        btnGroup.style.flexDirection = 'column';
        btnGroup.style.gap = '1.2em';
        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.innerHTML = opt.icon + '<span style="margin-left:0.7em;">' + opt.text + '</span>';
            btn.style.display = 'flex';
            btn.style.alignItems = 'center';
            btn.style.gap = '0.7em';
            btn.style.background = opt.color;
            btn.style.color = '#fff';
            btn.style.padding = '0.9em 2.2em';
            btn.style.fontSize = '1.1em';
            btn.style.border = 'none';
            btn.style.borderRadius = '8px';
            btn.style.cursor = 'pointer';
            btn.style.boxShadow = '0 2px 8px #0001';
            btn.style.transition = 'background 0.2s, transform 0.2s';
            btn.addEventListener('mouseover',()=>btn.style.background='#1e293b');
            btn.addEventListener('mouseout',()=>btn.style.background=opt.color);
            btn.onclick = () => window.location.href = opt.href;
            btnGroup.appendChild(btn);
        });
        card.appendChild(btnGroup);
        menuBox.appendChild(card);
    }

    // LOGIN.HTML
    if (document.getElementById('loginBox')) {
        const loginBox = document.getElementById('loginBox');
        loginBox.innerHTML = '';
        const formBox = document.createElement('div');
        formBox.style.background = '#fff';
        formBox.style.padding = '2.5rem 2rem';
        formBox.style.borderRadius = '12px';
        formBox.style.boxShadow = '0 4px 16px rgba(0,0,0,0.10)';
        formBox.style.display = 'flex';
        formBox.style.flexDirection = 'column';
        formBox.style.gap = '1.2rem';
        formBox.style.minWidth = '320px';
        formBox.style.alignItems = 'center';
        const title = document.createElement('h2');
        title.textContent = 'Iniciar Sesión';
        title.style.marginBottom = '0.5em';
        // Username
        const userLabel = document.createElement('label');
        userLabel.textContent = 'Usuario';
        userLabel.setAttribute('for', 'username');
        userLabel.style.alignSelf = 'flex-start';
        const usernameInput = document.createElement('input');
        usernameInput.type = 'text';
        usernameInput.id = 'username';
        usernameInput.placeholder = 'Ingresa tu usuario';
        usernameInput.style.padding = '0.7em 1em';
        usernameInput.style.border = '1px solid #cbd5e1';
        usernameInput.style.borderRadius = '6px';
        usernameInput.style.fontSize = '1em';
        usernameInput.style.width = '100%';
        // Password
        const passLabel = document.createElement('label');
        passLabel.textContent = 'Contraseña';
        passLabel.setAttribute('for', 'password');
        passLabel.style.alignSelf = 'flex-start';
        const passwordInput = document.createElement('input');
        passwordInput.type = 'password';
        passwordInput.id = 'password';
        passwordInput.placeholder = 'Ingresa tu contraseña';
        passwordInput.style.padding = '0.7em 1em';
        passwordInput.style.border = '1px solid #cbd5e1';
        passwordInput.style.borderRadius = '6px';
        passwordInput.style.fontSize = '1em';
        passwordInput.style.width = '100%';
        // Button
        const loginBtn = document.createElement('button');
        loginBtn.textContent = 'Continuar';
        loginBtn.style.background = '#2563eb';
        loginBtn.style.color = '#fff';
        loginBtn.style.padding = '0.8em 2em';
        loginBtn.style.fontSize = '1.1em';
        loginBtn.style.border = 'none';
        loginBtn.style.borderRadius = '6px';
        loginBtn.style.cursor = 'pointer';
        loginBtn.style.marginTop = '0.5em';
        loginBtn.style.boxShadow = '0 2px 8px #0001';
        loginBtn.addEventListener('mouseover',()=>loginBtn.style.background='#1d4ed8');
        loginBtn.addEventListener('mouseout',()=>loginBtn.style.background='#2563eb');
        // Message
        const messageDiv = document.createElement('div');
        messageDiv.id = 'login-message';
        messageDiv.style.color = 'red';
        messageDiv.style.minHeight = '1.5em';
        // Login logic
        loginBtn.addEventListener('click', function() {
            const username = usernameInput.value.trim();
            const password = passwordInput.value;
            const user = localStorage.getItem('user_' + username);
            if (user && JSON.parse(user).password === password) {
                localStorage.setItem('loggedInUser', username);
                window.location.href = 'menu.html';
            } else {
                messageDiv.innerText = 'Credenciales inválidas.';
            }
        });
        formBox.appendChild(title);
        formBox.appendChild(userLabel);
        formBox.appendChild(usernameInput);
        formBox.appendChild(passLabel);
        formBox.appendChild(passwordInput);
        formBox.appendChild(loginBtn);
        formBox.appendChild(messageDiv);
        loginBox.appendChild(formBox);
    }

    // REGISTER (CREATE_USER.HTML)
    if (document.getElementById('createBox')) {
        const createBox = document.getElementById('createBox');
        createBox.innerHTML = '';
        const formBox = document.createElement('div');
        formBox.style.background = '#fff';
        formBox.style.padding = '2rem';
        formBox.style.borderRadius = '8px';
        formBox.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
        formBox.style.display = 'flex';
        formBox.style.flexDirection = 'column';
        formBox.style.gap = '1rem';
        formBox.style.minWidth = '300px';
        const title = document.createElement('h2');
        title.textContent = 'Register';
        // Nombre
        const nombreInput = document.createElement('input');
        nombreInput.type = 'text';
        nombreInput.id = 'nombre';
        nombreInput.placeholder = 'Nombre';
        // Apellido
        const apellidoInput = document.createElement('input');
        apellidoInput.type = 'text';
        apellidoInput.id = 'apellido';
        apellidoInput.placeholder = 'Apellido';
        // Fecha de Nacimiento
        const fechaInput = document.createElement('input');
        fechaInput.type = 'date';
        fechaInput.id = 'fecha_nacimiento';
        fechaInput.placeholder = 'Fecha de Nacimiento';
        // Username
        const usernameInput = document.createElement('input');
        usernameInput.type = 'text';
        usernameInput.id = 'new-username';
        usernameInput.placeholder = 'Username';
        // Password
        const passwordInput = document.createElement('input');
        passwordInput.type = 'password';
        passwordInput.id = 'new-password';
        passwordInput.placeholder = 'Password';
        // Button
        const createBtn = document.createElement('button');
        createBtn.textContent = 'Create';
        // Message
        const messageDiv = document.createElement('div');
        messageDiv.id = 'create-message';
        messageDiv.style.color = 'red';
        createBtn.addEventListener('click', function() {
            const nombre = nombreInput.value.trim();
            const apellido = apellidoInput.value.trim();
            const fecha = fechaInput.value;
            const username = usernameInput.value.trim();
            const password = passwordInput.value;
            if (!nombre || !apellido || !fecha || !username || !password) {
                messageDiv.style.color = 'red';
                messageDiv.innerText = 'Por favor, completa todos los campos.';
                return;
            }
            if (localStorage.getItem('user_' + username)) {
                messageDiv.style.color = 'red';
                messageDiv.innerText = 'El usuario ya existe.';
                return;
            }
            localStorage.setItem('user_' + username, JSON.stringify({
                nombre,
                apellido,
                fechaNacimiento: fecha,
                password,
                carreras: []
            }));
            window.location.href = 'login.html';
        });
        formBox.appendChild(title);
        formBox.appendChild(nombreInput);
        formBox.appendChild(apellidoInput);
        formBox.appendChild(fechaInput);
        formBox.appendChild(usernameInput);
        formBox.appendChild(passwordInput);
        formBox.appendChild(createBtn);
        formBox.appendChild(messageDiv);
        createBox.appendChild(formBox);
    }

    // CARRERAS.HTML
    if (document.getElementById('carrerasBox')) {
        const carrerasBox = document.getElementById('carrerasBox');
        carrerasBox.innerHTML = '';
        const title = document.createElement('h2');
        title.textContent = 'Carreras Disponibles';
        carrerasBox.appendChild(title);
        // Carreras data with descriptions
        const carrerasData = [
            { nombre: 'Ingeniería en Sistemas', desc: 'Formación en desarrollo, análisis y gestión de sistemas informáticos y tecnológicos.' },
            { nombre: 'Backend Development', desc: 'Especialización en la lógica, bases de datos y servidores que soportan aplicaciones web.' },
            { nombre: 'Data Science', desc: 'Análisis de datos masivos para la toma de decisiones y predicciones.' },
            { nombre: 'Big Data', desc: 'Gestión y procesamiento de grandes volúmenes de datos para obtener información valiosa.' },
            { nombre: 'Programación', desc: 'Aprendizaje de lenguajes y técnicas para crear software y aplicaciones.' },
            { nombre: 'Administración de Empresas', desc: 'Gestión eficiente de recursos humanos, financieros y materiales en organizaciones.' },
            { nombre: 'Diseño Gráfico', desc: 'Creación visual de mensajes y conceptos para medios impresos y digitales.' },
            { nombre: 'Ingeniería Civil', desc: 'Diseño, construcción y mantenimiento de infraestructuras como edificios y carreteras.' },
            { nombre: 'Marketing Digital', desc: 'Estrategias de promoción y venta de productos o servicios en medios digitales.' },
            { nombre: 'UX/UI Design', desc: 'Diseño de experiencias y interfaces de usuario atractivas y funcionales.' }
        ];
        // Grid container for cards
        const grid = document.createElement('div');
        grid.style.display = 'grid';
        grid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(260px, 1fr))';
        grid.style.gap = '1.5em';
        grid.style.margin = '2em 0';
        carrerasData.forEach(carrera => {
            const card = document.createElement('div');
            card.style.background = '#f8fafc';
            card.style.border = '1.5px solid #e0e7ef';
            card.style.borderRadius = '14px';
            card.style.padding = '1.3em 1.2em 1.1em 1.2em';
            card.style.boxShadow = '0 4px 16px #0001';
            card.style.display = 'flex';
            card.style.flexDirection = 'column';
            card.style.justifyContent = 'space-between';
            card.style.minHeight = '140px';
            // Carrera name
            const name = document.createElement('div');
            name.textContent = carrera.nombre;
            name.style.fontWeight = 'bold';
            name.style.fontSize = '1.15em';
            name.style.color = '#2563eb';
            name.style.marginBottom = '0.5em';
            // Description
            const desc = document.createElement('div');
            desc.textContent = carrera.desc;
            desc.style.fontSize = '1em';
            desc.style.color = '#334155';
            desc.style.marginBottom = '0.5em';
            card.appendChild(name);
            card.appendChild(desc);
            grid.appendChild(card);
        });
        carrerasBox.appendChild(grid);
        const backBtn = document.createElement('button');
        backBtn.textContent = 'Volver al Menú';
        backBtn.addEventListener('click', () => window.location.href = 'menu.html');
        backBtn.style.marginTop = '2em';
        carrerasBox.appendChild(backBtn);
    }


