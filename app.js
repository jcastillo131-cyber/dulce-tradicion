let compras = JSON.parse(localStorage.getItem("compras")) || [];

mostrarCompras();

function guardarCompra(){

    let compra = {
        fecha: document.getElementById("fechaCompra").value,
        producto: document.getElementById("producto").value,
        cantidad: document.getElementById("cantidad").value,
        valor: Number(document.getElementById("valor").value)
    };

    compras.push(compra);

    localStorage.setItem(
        "compras",
        JSON.stringify(compras)
    );

    mostrarCompras();
}

function mostrarCompras(){

    let tabla = document.getElementById("tablaCompras");

    if(!tabla) return;

    tabla.innerHTML = "";

compras.forEach((c,index) => {

        tabla.innerHTML += `
        <tr>
            <td>${c.fecha}</td>
            <td>${c.producto}</td>
            <td>${c.cantidad}</td>
            <td>$${c.valor.toLocaleString()}</td>
            <td>
                <button class="btnEliminar"
                onclick="eliminarCompra(${index})">
                🗑️
                </button>
            </td>
        </tr>
        `;

    });  //

}        //
let produccion = JSON.parse(localStorage.getItem("produccion")) || [];

mostrarProduccion();

function guardarProduccion(){

    let lote = {

        fecha: document.getElementById("fechaProduccion").value,

        cantidad: Number(
            document.getElementById("cantidadProducida").value
        )

    };

    produccion.push(lote);

    localStorage.setItem(
        "produccion",
        JSON.stringify(produccion)
    );

    mostrarProduccion();

    actualizarInventario();
}

function mostrarProduccion(){

    let tabla = document.getElementById("tablaProduccion");

    if(!tabla) return;

    tabla.innerHTML = "";

    produccion.forEach((p, index) => {  // ← agregar "index"

        tabla.innerHTML += `
        <tr>
            <td>${p.fecha}</td>
            <td>${p.cantidad}</td>
            <td>
                <button class="btnEliminar"
                onclick="eliminarProduccion(${index})">
                🗑️
                </button>
            </td>
        </tr>
        `;

    });

}

function actualizarInventario(){

    let totalProducido = 0;

    produccion.forEach(p => {
        totalProducido += p.cantidad;
    });

    let inventario =
    document.getElementById("inventario");

    if(inventario){
        inventario.innerText = totalProducido;
    }

}

actualizarInventario();
let ventas = JSON.parse(localStorage.getItem("ventas")) || [];

mostrarVentas();

function guardarVenta(){

    let cantidad =
    Number(document.getElementById("cantidadVenta").value);

    let venta = {

        fecha: new Date().toLocaleDateString(),

        cliente:
        document.getElementById("cliente").value,

        cantidad: cantidad,

        valor: cantidad * 6000,

        pago:
        document.getElementById("medioPago").value

    };

    ventas.push(venta);

    localStorage.setItem(
        "ventas",
        JSON.stringify(ventas)
    );

    mostrarVentas();

    actualizarDashboard();
}

function mostrarVentas(){

    let tabla = document.getElementById("tablaVentas");

    if(!tabla) return;

    tabla.innerHTML = "";

    ventas.forEach((v, index) => {  // ← agregar "index"

        tabla.innerHTML += `
        <tr>
            <td>${v.fecha}</td>
            <td>${v.cliente}</td>
            <td>${v.cantidad}</td>
            <td>$${v.valor.toLocaleString()}</td>
            <td>${v.pago}</td>
            <td>
                <button class="btnEliminar"
                onclick="eliminarVenta(${index})">
                🗑️
                </button>
            </td>
        </tr>
        `;

    });

}

function actualizarDashboard(){

    let totalVentas = 0;
    let totalPorCobrar = 0;

    ventas.forEach(v => {
        totalVentas += v.valor;
        if(v.pago === "Debe"){
            totalPorCobrar += v.valor;
        }
    });

    // Calcular ganancia restando compras
    let totalCompras = 0;
    compras.forEach(c => {
        totalCompras += c.valor;
    });

    let ganancia = totalVentas - totalCompras;

    let ventasHoy = document.getElementById("ventasHoy");
    let cobrar = document.getElementById("cobrar");
    let gananciEl = document.getElementById("ganancia");

    if(ventasHoy){
        ventasHoy.innerText = "$" + totalVentas.toLocaleString();
    }
    if(cobrar){
        cobrar.innerText = "$" + totalPorCobrar.toLocaleString();
    }
    if(gananciEl){
        gananciEl.innerText = "$" + ganancia.toLocaleString();
    }
}
actualizarDashboard();function crearGraficos(){

    let ventasData = [];
    let fechas = [];

    ventas.forEach(v => {

        fechas.push(v.fecha);
        ventasData.push(v.valor);

    });

    let ctx1 =
    document.getElementById("graficoVentas");

    if(ctx1){

        new Chart(ctx1, {

            type:'bar',

            data:{
                labels: fechas,

                datasets:[{
                    label:'Ventas',
                    data: ventasData
                }]
            }

        });

    }

    let conteoPagos = {};

    ventas.forEach(v=>{

        conteoPagos[v.pago] =
        (conteoPagos[v.pago] || 0) + 1;

    });

    let ctx2 =
    document.getElementById("graficoPagos");

    if(ctx2){

        new Chart(ctx2,{

            type:'pie',

            data:{
                labels:Object.keys(conteoPagos),

                datasets:[{
                    data:Object.values(conteoPagos)
                }]
            }

        });

    }

}

// Ventas por cliente
let clientes = [];
let cantidades = [];

ventas.forEach(v => {

    let pos = clientes.indexOf(v.cliente);

    if(pos === -1){
        clientes.push(v.cliente);
        cantidades.push(v.valor);
    }else{
        cantidades[pos] += v.valor;
    }

});

new Chart(
document.getElementById("graficoVentas"),
{
    type:'bar',
    data:{
        labels:clientes,
        datasets:[{
            label:'Ventas',
            data:cantidades
        }]
    }
});

// Métodos de pago
let pagos = {
    Efectivo:0,
    Nequi:0,
    Daviplata:0,
    Transferencia:0,
    Debe:0
};

ventas.forEach(v=>{
    pagos[v.pago]++;
});

new Chart(
document.getElementById("graficoPagos"),
{
    type:'pie',
    data:{
        labels:Object.keys(pagos),
        datasets:[{
            data:Object.values(pagos)
        }]
    }
});function eliminarCompra(index){

    if(confirm("¿Eliminar esta compra?")){

        compras.splice(index,1);

        localStorage.setItem(
            "compras",
            JSON.stringify(compras)
        );

        mostrarCompras();
    }
}function eliminarProduccion(index){

    if(confirm("¿Eliminar este registro de producción?")){

        produccion.splice(index, 1);

        localStorage.setItem(
            "produccion",
            JSON.stringify(produccion)
        );

        mostrarProduccion();
        actualizarInventario(); //
    }
}function eliminarVenta(index){

    if(confirm("¿Eliminar esta venta?")){

        ventas.splice(index, 1);

        localStorage.setItem(
            "ventas",
            JSON.stringify(ventas)
        );

        mostrarVentas();
        actualizarDashboard(); //
    }
}// ── CLIENTES ──────────────────────────────────────
function mostrarClientes(){

    let tabla = document.getElementById("tablaClientes");
    if(!tabla) return;

    // Agrupar ventas por cliente
    let clientes = {};

    ventas.forEach(v => {

        if(!clientes[v.cliente]){
            clientes[v.cliente] = {
                totalCompras: 0,
                totalPagado: 0,
                totalDebe: 0
            };
        }

        clientes[v.cliente].totalCompras += v.valor;

        if(v.pago === "Debe"){
            clientes[v.cliente].totalDebe += v.valor;
        } else {
            clientes[v.cliente].totalPagado += v.valor;
        }

    });

    tabla.innerHTML = "";

    Object.keys(clientes).forEach(nombre => {

        let c = clientes[nombre];

        tabla.innerHTML += `
        <tr>
            <td>${nombre}</td>
            <td>$${c.totalCompras.toLocaleString()}</td>
            <td>$${c.totalPagado.toLocaleString()}</td>
            <td>$${c.totalDebe.toLocaleString()}</td>
        </tr>
        `;

    });

}

mostrarClientes();


// ── REPORTES ──────────────────────────────────────
function mostrarReportes(){

    // Tarjetas
    let totalV = 0;
    ventas.forEach(v => totalV += v.valor);

    let totalC = 0;
    compras.forEach(c => totalC += c.valor);

    let totalP = 0;
    produccion.forEach(p => totalP += p.cantidad);

    let ganancia = totalV - totalC;

    if(document.getElementById("totalVentas"))
        document.getElementById("totalVentas").innerText =
        "$" + totalV.toLocaleString();

    if(document.getElementById("totalCompras"))
        document.getElementById("totalCompras").innerText =
        "$" + totalC.toLocaleString();

    if(document.getElementById("totalProduccion"))
        document.getElementById("totalProduccion").innerText =
        totalP + " unidades";

    if(document.getElementById("ganancias"))
        document.getElementById("ganancias").innerText =
        "$" + ganancia.toLocaleString();

    // Gráfica ventas por cliente
    let clientes = [];
    let cantidades = [];

    ventas.forEach(v => {
        let pos = clientes.indexOf(v.cliente);
        if(pos === -1){
            clientes.push(v.cliente);
            cantidades.push(v.valor);
        } else {
            cantidades[pos] += v.valor;
        }
    });

    let ctx1 = document.getElementById("graficoVentas");
    if(ctx1){
        new Chart(ctx1, {
            type: 'bar',
            data: {
                labels: clientes,
                datasets:[{
                    label: 'Ventas por cliente',
                    data: cantidades,
                    backgroundColor: '#3b82f6'
                }]
            }
        });
    }

    // Gráfica métodos de pago
    let pagos = { Efectivo:0, Nequi:0, Daviplata:0, Transferencia:0, Debe:0 };
    ventas.forEach(v => { pagos[v.pago]++; });

    let ctx2 = document.getElementById("graficoPagos");
    if(ctx2){
        new Chart(ctx2, {
            type: 'pie',
            data: {
                labels: Object.keys(pagos),
                datasets:[{
                    data: Object.values(pagos),
                    backgroundColor: [
                        '#3b82f6','#10b981','#f59e0b','#8b5cf6','#ef4444'
                    ]
                }]
            }
        });
    }

}

mostrarReportes();
