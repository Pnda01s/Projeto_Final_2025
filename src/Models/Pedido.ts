export interface Pedido {
    id?: number;
    cliente_id: number;
    endereco_entrega: string;
    data_entrega: string;
    valor_total: number;
    lucro: number;
}