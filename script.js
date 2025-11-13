const app = {
  redondeoPrecios: () => {
    const precio = parseFloat(prompt("Ingresa el precio del producto:"));
    const abajo = Math.floor(precio);
    const arriba = Math.ceil(precio);
    const normal = Math.round(precio);

    alert(`Precio original: ${precio}
        Para abajo: ${abajo}
        Para arriba: ${arriba}
        Redondeo: ${normal}`);
  },

  numeroAzar: () => {
    const min = parseInt(prompt("Ingresa mínimo:"));
    const max = parseInt(prompt("Ingresa máximo:"));
    const aleatorio = Math.floor(Math.random() * (max - min + 1)) + min;
    alert(`Numero al azar: ${aleatorio}`);
    return aleatorio;
  },

  dados: () => {
    const dado1 = Math.floor(Math.random() * 6) + 1;
    const dado2 = Math.floor(Math.random() * 6) + 1;
    const suma = dado1 + dado2;
    alert(`Primer lanzamiento ${dado1}\nSegundo lanzamiento: ${dado2}\n${dado1} + ${dado2} = ${suma}`);
  },

  potenciaYraiz: () => {
    const num = parseFloat(prompt("Ingresa un número:"));
    const cuadrado = Math.pow(num, 2);
    const cubo = Math.pow(num, 3);
    const raiz = Math.sqrt(num);
    alert(`Número: ${num}
Cuadrado: ${cuadrado}
Cubo: ${cubo}
Raíz cuadrada: ${raiz}`);
  },

  gradosRadianes: () => {
    const grados = parseFloat(prompt("Ingresa grados:"));
    const radianes = grados * (Math.PI / 180);
    alert(`${grados}° equivalen a ${radianes.toFixed(4)} radianes
Seno: ${Math.sin(radianes).toFixed(4)}
Coseno: ${Math.cos(radianes).toFixed(4)}`);
  },

  radianesGrados: () => {
    const radianes = parseFloat(prompt("Ingresa radianes:"));
    const grados = radianes * (180 / Math.PI);
    alert(`${radianes} radianes equivalen a ${grados.toFixed(2)}°`);
  },

  generarClave: () => {
    let salida = "";
    for (let i = 0; i < 6; i++) {
      salida += Math.floor(Math.random() * 10);
    }
    alert(`Contraseña generada: ${salida}`);
  },

  distanciaPuntos: () => {
    const x1 = parseFloat(prompt("x1:"));
    const y1 = parseFloat(prompt("y1:"));
    const x2 = parseFloat(prompt("x2:"));
    const y2 = parseFloat(prompt("y2:"));

    const distancia = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
    const d1 = Math.sqrt(Math.pow(x1, 2) + Math.pow(y1, 2));
    const d2 = Math.sqrt(Math.pow(x2, 2) + Math.pow(y2, 2));

    alert(`Distancia entre puntos: ${distancia.toFixed(2)}
Distancia del punto 1 al origen: ${d1.toFixed(2)}
Distancia del punto 2 al origen: ${d2.toFixed(2)}`);
  },

  normalizarNota: () => {
    const n = parseInt(prompt("¿Cuántas calificaciones ingresarás?"));
    const notas = [];
    for (let i = 0; i < n; i++) {
      notas.push(parseFloat(prompt(`Calificación ${i + 1}:`)));
    }
    const max = Math.max(...notas);
    const normalizadas = notas.map(n => (n / max).toFixed(2));
    alert(`Original: ${notas.join(", ")}\nNormalizadas: ${normalizadas.join(" - ")}`);
  },

  controlInventario: () => {
    class Producto {
      #nombre;
      #precio;
      #stock;

      constructor(nombre, precio, stock) {
        this.#nombre = nombre;
        this.precio = precio;
        this.stock = stock;
      }

      get nombre() { return this.#nombre; }

      get precio() {
        return `$${this.#precio.toFixed(2)}`;
      }

      set precio(valor) {
        const num = Number(valor);
        if (isNaN(num) || num <= 0) {
          alert("El precio debe ser mayor que 0");
        } else {
          this.#precio = num;
        }
      }

      get stock() { return this.#stock; }

      set stock(valor) {
        const num = parseInt(valor);
        if (isNaN(num) || num < 0) {
          alert("El stock debe ser mayor o igual a 0");
        } else {
          this.#stock = num;
        }
      }

      vender(cantidad) {
        if (cantidad <= 0) {
          alert("La cantidad debe ser positiva");
          return;
        }
        if (cantidad > this.#stock) {
          alert("No hay suficiente stock disponible");
        } else {
          this.#stock -= cantidad;
          alert(`Venta realizada. Stock restante: ${this.#stock}`);
        }
      }

      mostrarInfo() {
        alert(` Producto: ${this.#nombre}\n Precio: ${this.precio}\n Stock: ${this.#stock}`);
      }
    }

    const nombre = prompt("Ingrese nombre del producto:");
    const precio = prompt("Ingrese precio del producto:");
    const stock = prompt("Ingrese stock inicial:");
    const producto = new Producto(nombre, precio, stock);
    producto.mostrarInfo();

    const cantidad = parseInt(prompt("Numero de unidades a vender"));
    producto.vender(cantidad);
    producto.mostrarInfo();
  },

  productoFormato: () => {
    class Producto {
      #precio;
      constructor(precio) {
        this.precio = precio;
      }
      get precio() {
        return `S/${this.#precio.toFixed(2)}`;
      }
      set precio(valor) {
        const num = Number(valor);
        if (isNaN(num) || num <= 0) {
          alert("Precio inválido");
        } else {
          this.#precio = num;
        }
      }
    }
    const valor = prompt("Ingrese precio del producto:");
    const p = new Producto(valor);
    alert(`Precio formateado: ${p.precio}`);
  },

  figuras: () => {
    class Figura {
      area() { return 0; }
      perimetro() { return 0; }
    }

    class Cuadrado extends Figura {
      constructor(lado) {
        super();
        this.lado = lado;
      }
      area() { return this.lado ** 2; }
      perimetro() { return 4 * this.lado; }
    }

    class Triangulo extends Figura {
      constructor(base, altura, lado) {
        super();
        this.base = base;
        this.altura = altura;
        this.lado = lado;
      }
      area() { return (this.base * this.altura) / 2; }
      perimetro() { return this.base + 2 * this.lado; }
    }

    const tipo = prompt("ELIGE--- CUADRADO : TRIANGULO ").toLowerCase();
    if (tipo === "cuadrado") {
      const lado = parseFloat(prompt("Ingrese lado:"));
      const c = new Cuadrado(lado);
      alert(`Área: ${c.area()} - Perímetro: ${c.perimetro()}`);
    } else {
      const base = parseFloat(prompt("Base:"));
      const altura = parseFloat(prompt("Altura:"));
      const lado = parseFloat(prompt("Lado:"));
      const t = new Triangulo(base, altura, lado);
      alert(`Área: ${t.area()} - Perímetro: ${t.perimetro()}`);
    }
  },

  usuarios: () => {
    class Usuario {
      constructor(nombre, email) {
        this.nombre = nombre;
        this.email = email;
      }
      mostrarInfo() {
        return `Usuario: ${this.nombre}\n Gmail: ${this.email}`;
      }
    }

    class Cliente extends Usuario {
      constructor(nombre, email, nivelFidelidad) {
        super(nombre, email);
        this.nivelFidelidad = nivelFidelidad;
      }
      mostrarInfo() {
        return `${super.mostrarInfo()}\nFidelidad: ${this.nivelFidelidad}`;
      }
    }

    class Administrador extends Usuario {
      constructor(nombre, email, permisos) {
        super(nombre, email);
        this.permisos = permisos;
      }
      mostrarInfo() {
        return `${super.mostrarInfo()}\n Permisos: ${this.permisos.join(", ")}`;
      }
    }

    const tipo = prompt("CREAR --> ADMINISTRADOR : CLIENTE ").toLowerCase();
    if (tipo === "cliente") {
      const nombre = prompt("Nombre:");
      const email = prompt("Email:");
      const nivel = parseInt(prompt("Nivel de fidelidad (1-5):"));
      const c = new Cliente(nombre, email, nivel);
      alert(c.mostrarInfo());
    } else {
      const nombre = prompt("Nombre:");
      const email = prompt("Email:");
      const permisos = prompt("Permisos separados por coma:").split(",");
      const a = new Administrador(nombre, email, permisos);
      alert(a.mostrarInfo());
    }
  },

   listaU: () => {
    class Usuario {
      constructor(nombre, email) {
        this.nombre = nombre;
        this.email = email;
      }

      mostrarInfo() {
        return `Usuario: ${this.nombre}\nEmail: ${this.email}`;
      }
    }

    class Cliente extends Usuario {
      constructor(nombre, email, nivelFidelidad) {
        super(nombre, email);
        this.nivelFidelidad = nivelFidelidad;
      }

      mostrarInfo() {
        return `${super.mostrarInfo()}\nNivel de fidelidad: ${this.nivelFidelidad}`;
      }
    }
    class Administrador extends Usuario {
      constructor(nombre, email, permisos) {
        super(nombre, email);
        this.permisos = permisos;
      }
      mostrarInfo() {
        return `${super.mostrarInfo()}\nPermisos: ${this.permisos.join(", ")}`;
      }
    }

    const usuarios = [];
    const cantidad = parseInt(prompt("Numero de usuarios:"));

    for (let i = 0; i < cantidad; i++) {
      const tipo = prompt(`Usuario ${i + 1}:\nCLIENTE O ADMINISTRADOR:`).toLowerCase();
      const nombre = prompt("Nombre:");
      const email = prompt("Email:");

      if (tipo === "cliente") {
        const nivel = parseInt(prompt("Fidelidad (1-5):"));
        usuarios.push(new Cliente(nombre, email, nivel));
      } else if (tipo === "administrador") {
        const permisos = prompt("Ingresa los permisos separados por coma (crear, editar, eliminar):")
          .split(",")
          .map(p => p.trim());
        usuarios.push(new Administrador(nombre, email, permisos));
      } else {
        alert("Tipo no válido, se omitirá este usuario");
      }
    }

    let salida = "Información de usuarios:\n\n";
    usuarios.forEach((usuario, i) => {
      salida += `#${i + 1}\n${usuario.mostrarInfo()}\n\n`;
    });

    alert(salida);
  },

  empleadosLista: () => {
    class Empleado {
      constructor(nombre, sueldoBase) {
        this.nombre = nombre;
        this.sueldoBase = sueldoBase;
      }
      calcularSueldo() { return this.sueldoBase; }
    }

    class Programador extends Empleado {
      constructor(nombre, sueldoBase, lenguaje) {
        super(nombre, sueldoBase);
        this.lenguaje = lenguaje;
      }
      calcularSueldo() { return super.calcularSueldo() * 1.10; }
    }

    class ProgramadorSenior extends Programador {
      calcularSueldo() { return super.calcularSueldo() * 1.25; }
    }

    const tipo = prompt("ELIGE: PROGRAMADOR--SENIOR").toLowerCase();
    const nombre = prompt("Nombre:");
    const sueldo = parseFloat(prompt("Sueldo base:"));
    const lenguaje = prompt("Lenguaje:");

    const empleado =
      tipo === "senior"
        ? new ProgramadorSenior(nombre, sueldo, lenguaje)
        : new Programador(nombre, sueldo, lenguaje);

    alert(` ${empleado.nombre} tiene como sueldo S/${empleado.calcularSueldo().toFixed(2)}`);
  },

  crearCuenta: () => {
  class Cuenta {
    #saldo;
    constructor(nombre, saldo) { this.nombre = nombre; this.#saldo = saldo; }
    getSaldo = () => this.#saldo;
    depositar = m => this.#saldo += m;
    retirar = m => m <= this.#saldo ? this.#saldo -= m : alert("Saldo insuficiente");
    transferir = (destino, m) => m <= this.#saldo ? (this.#saldo -= m, destino.#saldo += m) : alert("No se puede transferir");
  }

  class CuentaAhorro extends Cuenta {
    retirar = m => m <= this.getSaldo() ? super.retirar(m) : alert("No puedes sobregirar en ahorro");
  }

  class CuentaCorriente extends Cuenta {
    constructor(nombre, saldo, limite) { super(nombre, saldo); this.limite = limite; }
    retirar = m => m <= this.getSaldo() + this.limite ? super.retirar(m) : alert("Límite excedido");
  }

  const ahorro = new CuentaAhorro(prompt("Titular cuenta ahorro:"), parseFloat(prompt("Saldo ahorro:")));
  const corriente = new CuentaCorriente(prompt("Cuenta corriente:"), parseFloat(prompt("Saldo corriente:")), parseFloat(prompt("Límite sobregiro:")));

  let op;
  do {
    op = prompt("1.Depositar\n2.Retirar\n3.Transferir\n4.Ver saldos\n5.Salir");
    if (op === "1") {
      const tipo = prompt("Cuenta (a/c):");
      const monto = parseFloat(prompt("Monto:"));
      tipo === "a" ? ahorro.depositar(monto) : corriente.depositar(monto);
    } else if (op === "2") {
      const tipo = prompt("Cuenta (a/c):");
      const monto = parseFloat(prompt("Monto:"));
      tipo === "a" ? ahorro.retirar(monto) : corriente.retirar(monto);
    } else if (op === "3") {
      const monto = parseFloat(prompt("Monto a transferir de ahorro a corriente:"));
      ahorro.transferir(corriente, monto);
    } else if (op === "4") {
      alert(`Ahorro: ${ahorro.getSaldo()}\nCorriente: ${corriente.getSaldo()}`);
    }
  } while (op !== "5")
  },

  carrito: () => {
  class Producto {
    constructor(nombre, precio) { this.nombre = nombre; this.precio = parseFloat(precio); }
  }

  class Carrito {
    constructor() { this.productos = []; }
    agregarProducto = p => this.productos.push(p);
    calcularTotal = () => this.productos.reduce((t, p) => t + p.precio, 0);
    mostrarResumen = () => alert(this.productos.map(p => `${p.nombre}: $${p.precio.toFixed(2)}`).join('\n') + `\n\nTotal: $${this.calcularTotal().toFixed(2)}`);
  }

  const c = new Carrito();
  let accion;
  do {
    accion = prompt("1. Agregar producto\n2. Ver resumen\n3. Salir");
    if (accion === "1") c.agregarProducto(new Producto(prompt("Nombre:"), prompt("Precio:")));
    else if (accion=== "2") c.mostrarResumen();
  } while (accion !== "3");
},

alertas: () => {
  class Notificacion { enviar() { alert("Enviando notificación..."); } }
  class Email extends Notificacion { enviar() { alert("Enviando correo electrónico"); } }
  class SMS extends Notificacion { enviar() { alert("Enviando SMS"); } }
  class Push extends Notificacion { enviar() { alert("Enviando alerta push"); } }

  const tipos = { email: new Email(), sms: new SMS(), push: new Push() };
  const lista = [];
  let accion;
  do {
    accion= prompt("Ingresa tipo de notificación --email--sms--push-- o fin para terminar:").toLowerCase();
    if (tipos[accion]) lista.push(tipos[accion]);
  } while (accion !== "fin");
  lista.length ? lista.forEach(n => n.enviar()):alert("No se ingresaron notificaciones");
}
  };

document.getElementById("btnEjecutar").addEventListener("click", () => {
  const opcion = document.getElementById("menu").value;
  const salida = document.getElementById("resultado");

  if (!opcion) {
    salida.textContent = "Por favor elegir un ejercicio";
    return;
  }
  const ejecutar = app[opcion];

  if (ejecutar) {
    const resultado = ejecutar();
    salida.textContent = typeof resultado === "object"
      ? JSON.stringify(resultado, null, 2)
      : resultado || "Ejercicio ejecutado correctamente";
  } else {
    salida.textContent = "Ejercicio no encontrado";
  }
});

