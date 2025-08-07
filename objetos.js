class Ficha {
    constructor(nombre) {
        this.nombre = nombre;
        this.sesiones = [];
        this.numsesiones = 0;
    }

    anotar(kms) {
        this.sesiones.push(kms);
        this.numsesiones++;
    }

    media() {
        if (this.numsesiones === 0) return 0;
        const total = this.sesiones.reduce((a, b) => a + b, 0);
        return total / this.numsesiones;
    }
}

// Ejercicio 7
class Factura {
    constructor(idCliente, total) {
        this.idCliente = idCliente;
        this.total = total;
        this.estado = "pendiente";
    }

    cobrar() {
        this.estado = "pagada";
    }

    imprimir(clientes) {
        const cliente = clientes[this.idCliente];
        console.log(`Factura para ${cliente.nombre}`);
        console.log(`Email: ${cliente.email}`);
        console.log(`Teléfono: ${cliente.telefono}`);
        console.log(`Total: $${this.total}`);
        console.log(`Estado: ${this.estado}`);
    }
}

// Prueba
const clientes = [
    { nombre: "Ana", email: "ana@mail.com", telefono: "123456789" },
    { nombre: "Luis", email: "luis@mail.com", telefono: "987654321" },
    { nombre: "Carla", email: "carla@mail.com", telefono: "456123789" }
];

const factura1 = new Factura(1, 1500);
factura1.cobrar();
factura1.imprimir(clientes);

// Ejercicio 8
class Proveedor {
    constructor(nombre, email, telefono) {
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
    }
}

class Articulo {
    constructor(nombre, precio, proveedor) {
        this.nombre = nombre;
        this.precio = precio;
        this.proveedor = proveedor;
    }

    telefono() {
        return {
            nombre: this.proveedor.nombre,
            telefono: this.proveedor.telefono
        };
    }
}

// Prueba
const proveedor1 = new Proveedor("Distribuidora XYZ", "xyz@mail.com", "111222333");
const articulo1 = new Articulo("Monitor", 45000, proveedor1);
console.log(articulo1.telefono());