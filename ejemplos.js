/* =======================================================================
   Ejemplos predeterminados de "Campos vectoriales complejos"
   =======================================================================
   Este archivo se edita a mano: agrega, quita o reordena ejemplos aquí y
   no hace falta tocar index.html.

   Cada ejemplo va entre llaves { ... } y termina con coma. Campos:

     nombre  (obligatorio)  texto que aparece en la lista desplegable
     f       (obligatorio)  la expresión F(z), igual que en la caja de texto
     g2, g3  (opcionales)   invariantes de la ℘ de Weierstrass. Determinan la
                            retícula, así que son parte del campo: ¡no los omitas
                            si el ejemplo usa wp o dwp con otra retícula!
     ceros, polos, c        (opcionales) definen la función auxiliar R(z) que se
                            puede usar en f: R(z) = c·Π(z − ceros)/Π(z − polos).
                            NO son los ceros y polos del campo; si f no usa R,
                            no hacen falta.
     x0, x1, y0, y1         (opcionales) ventana del plano
     fondo   (opcional)     true o false: pintar |F| de fondo
     tipo    (opcional)     "stream" (flujo), "vector" o "ambos"
     nota    (opcional)     texto que se muestra bajo la lista al elegir el
                            ejemplo: de dónde sale, sus ceros y polos, etc.

   Los campos que omitas toman estos valores:
     g2 = "1", g3 = "1j", ceros = "1, 2, 1j", polos = "", c = "1"
   y la ventana y las opciones de dibujo se quedan como estén.

   Escribe g2, g3 y las constantes con todas las cifras que tengas: un
   g2 redondeado da una retícula ligeramente distinta.

   El PRIMER ejemplo de la lista es el que se carga al abrir la página.

   Cuidado con la sintaxis: comillas en los textos, comas entre campos y
   entre ejemplos. Si el archivo tiene un error, la página sigue
   funcionando pero la lista mostrará un aviso y solo el ejemplo ℘(z).
   ======================================================================= */

window.EJEMPLOS = [
  {
    // "Un campo vectorial elíptico con grupo de simetrías p4", Sección 5.
    // X_c = ℘'(z) / (℘(z)² − c) ∂z,  retícula cuadrada Λ = Z + iZ,  c = i·g2/4.
    nombre: "Realización p4",
    f: "dwp(z) / (wp(z)^2 - 47.26818003230846i)",   // c = i·g2/4
    // Retícula Z + iZ: g2 = Γ(1/4)⁸ / (16π²), g3 = 0  (periodos 1 e i)
    g2: "189.0727201292338523",
    g3: "0",
    x0: -0.25, x1: 1.25, y0: -0.25, y1: 1.25,        // como la Figura 1 de las notas
    fondo: true,
    nota:
      "X_c = ℘′(z)(℘(z)² − c)⁻¹ ∂z para Λ = Z + iZ y c = i·g2/4 (notas p4, Sección 5). " +
      "Grupo de simetrías: p4.\n" +
      "Ceros (simples, índice +1): Λ, nodos atractores, f′ = −2; " +
      "q + Λ con q = (1+i)/2, centros, f′ = −2i; " +
      "½ + Λ e i/2 + Λ, focos repulsores, f′ = 2 + 2i.\n" +
      "Polos (simples, índice −1): la órbita {±z₁, ±iz₁} + Λ, " +
      "z₁ ≈ 0.6707782 + 0.1707782i; representante en D: p₀ ≈ 0.1707782 + 0.3292218i. " +
      "Residuo 1/(2√c) ≈ 0.0514246 − 0.0514246i en ±z₁ y su opuesto en ±iz₁.",
  },
  { nombre: "℘(z/(1−z))", f: "wp(z/(1-z))" },
  {
    nombre: "i·R(℘(z)),  R = (z−1)(z−2)(z−i)",
    f: "I*R(wp(z))",
    ceros: "1, 2, 1j", polos: "", c: "1",
  },
  { nombre: "℘(z)", f: "wp(z)" },
  { nombre: "1/℘(z)", f: "1/wp(z)" },
  { nombre: "℘(√z)", f: "wp(sqrt(z))" },
  { nombre: "(℘³ − 1)℘", f: "(wp(z)^3-1)*wp(z)" },
  { nombre: "i z", f: "I*z" },
  { nombre: "sin z", f: "sin(z)" },
  { nombre: "sin(iz)·sin z", f: "sin(I*z)*sin(z)" },
  { nombre: "i·sin(z + sin z)", f: "I*sin(z+sin(z))" },
  { nombre: "R(sin z)", f: "R(sin(z))" },
  { nombre: "tan(R(z))", f: "tan(R(z))" },
];
