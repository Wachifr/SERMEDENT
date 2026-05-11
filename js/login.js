document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const usuarioInput = document.getElementById("usuario");
    const passwordInput = document.getElementById("password");
    const errorElement = document.getElementById("error");
    const submitButton = loginForm?.querySelector("button[type='submit']");

    // Si no existe el formulario, salimos
    if (!loginForm) return;

    // Función para mostrar errores
    const showError = (mensaje, isTemporary = true) => {
        if (!errorElement) return;
        errorElement.textContent = mensaje;
        errorElement.style.color = "#dc3545";
        errorElement.style.fontSize = "14px";
        errorElement.style.marginTop = "10px";
        
        if (isTemporary) {
            setTimeout(() => {
                if (errorElement.textContent === mensaje) {
                    errorElement.textContent = "";
                }
            }, 5000);
        }
    };

    // Función para limpiar errores
    const clearError = () => {
        if (errorElement) errorElement.textContent = "";
    };

    // Validación básica del lado del cliente
    const validateInputs = () => {
        const usuario = usuarioInput?.value.trim();
        const password = passwordInput?.value;

        if (!usuario) {
            showError("Por favor, ingrese el usuario", false);
            usuarioInput?.focus();
            return false;
        }

        if (!password) {
            showError("Por favor, ingrese la contraseña", false);
            passwordInput?.focus();
            return false;
        }

        if (password.length < 4) {
            showError("La contraseña debe tener al menos 4 caracteres", false);
            passwordInput?.focus();
            return false;
        }

        return true;
    };

    // Mostrar loading en el botón
    const setLoading = (isLoading) => {
        if (!submitButton) return;
        const originalText = submitButton.textContent;
        
        if (isLoading) {
            submitButton.disabled = true;
            submitButton.textContent = "⏳ Validando...";
            // Guardamos el texto original como atributo para restaurar
            submitButton.setAttribute("data-original-text", originalText);
        } else {
            submitButton.disabled = false;
            const original = submitButton.getAttribute("data-original-text") || "Iniciar Sesión";
            submitButton.textContent = original;
        }
    };

    // Función principal de login
    const handleLogin = async (event) => {
        event.preventDefault();
        clearError();
        
        // Validar inputs antes de enviar
        if (!validateInputs()) return;
        
        const usuario = usuarioInput.value.trim();
        const password = passwordInput.value;
        
        // Activar estado de carga
        setLoading(true);
        
        try {
            // Timeout para la petición (30 segundos)
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 30000);
            
            const response = await fetch("http://localhost:3000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({ usuario, password }),
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            
            // Verificar si la respuesta es válida
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status} ${response.statusText}`);
            }
            
            const data = await response.json();
            
            if (data.success) {
                // Guardar datos adicionales si vienen del backend
                localStorage.setItem("isLoggedIn", "true");
                localStorage.setItem("loginTime", Date.now().toString());
                localStorage.setItem("usuario", usuario);
                
                // Si el backend devuelve un token o datos del usuario, guardarlos
                if (data.token) localStorage.setItem("authToken", data.token);
                if (data.userData) localStorage.setItem("userData", JSON.stringify(data.userData));
                
                // Redirección segura
                window.location.href = "index.html";
            } else {
                const mensajeError = data.message || "Usuario o contraseña incorrectos";
                showError(mensajeError, false);
                setLoading(false);
                passwordInput.value = ""; // Limpiar campo contraseña por seguridad
                passwordInput.focus();
            }
            
        } catch (err) {
            console.error("Error en login:", err);
            
            // Manejar diferentes tipos de errores
            if (err.name === "AbortError") {
                showError("Tiempo de espera agotado. Intente nuevamente", false);
            } else if (err.name === "TypeError" && err.message.includes("fetch")) {
                showError("No se pudo conectar al servidor. Verifique que el backend esté ejecutándose", false);
            } else {
                showError("Error al conectar con el servidor. Intente más tarde", false);
            }
            
            setLoading(false);
            passwordInput.value = ""; // Limpiar por seguridad
        }
    };
    
    // Agregar evento submit al formulario
    loginForm.addEventListener("submit", handleLogin);
    
    // Opcional: Permitir "Enter" en los campos (ya lo maneja submit por defecto)
    
    // Opcional: Limpiar error cuando el usuario empiece a escribir
    const clearErrorOnInput = () => clearError();
    usuarioInput?.addEventListener("input", clearErrorOnInput);
    passwordInput?.addEventListener("input", clearErrorOnInput);
    
    // Opcional: Verificar si ya había una sesión activa al cargar la página
    const checkExistingSession = () => {
        const isLoggedIn = localStorage.getItem("isLoggedIn");
        const loginTime = localStorage.getItem("loginTime");
        
        if (isLoggedIn === "true" && loginTime) {
            const timeElapsed = Date.now() - parseInt(loginTime);
            const SESSION_DURATION = 8 * 60 * 60 * 1000; // 8 horas
            
            if (timeElapsed < SESSION_DURATION) {
                // Sesión válida, redirigir a index
                window.location.href = "index.html";
            } else {
                // Sesión expirada, limpiar localStorage
                localStorage.removeItem("isLoggedIn");
                localStorage.removeItem("loginTime");
                localStorage.removeItem("usuario");
                localStorage.removeItem("authToken");
            }
        }
    };
    
    checkExistingSession();
});
