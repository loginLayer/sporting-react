import { Children } from "react";
import './Item.css'


export const Item = ({imagen, marca, nombre, precio, descripcion, children}) => {
    return (
            <article>
                <img src={imagen} alt={descripcion} />
                <p className="art-brand">{marca}</p>
                <h4>{nombre}</h4>
                <p className="product-price">$ {precio.toLocaleString('es-AR')}</p>
                <p className="discount-info">Comprando en 1 pago</p>
                {children}
            </article>
    );
};
