export type Producto = {
  id: number;
  categoria: string;
  nombre: string;
  descripcion: string;
  precio: number;
};

export type Mensaje = {
  id?: number | string;
  nombre: string;
  email: string;
  mensaje: string;
  fecha?: string; // ISO timestamp
};
