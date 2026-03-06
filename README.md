# API de Pedidos (Node.js + JavaScript + SQLite)

API CRUD para gerenciar pedidos com mapeamento de campos de entrada para o formato persistido.

## Requisitos

- Node.js 18+ (recomendado 20+)

## Instalação

```bash
npm install
```

## Execução

```bash
npm run dev
```

ou

```bash
npm start
```

Servidor em: `http://localhost:3000`

## Endpoints

### 1) Criar pedido (obrigatório)

- `POST /order`

Body esperado (formato de entrada):

```json
{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}
```

Mapeamento aplicado para persistir:

```json
{
  "orderId": "v10089015vdb",
  "value": 10000,
  "creationDate": "2023-07-19T12:24:11.529Z",
  "items": [
    {
      "productId": 2434,
      "quantity": 1,
      "price": 1000
    }
  ]
}
```

### 2) Obter pedido por numero (obrigatório)

- `GET /order/:orderId`
- Exemplo: `GET /order/v10089015vdb`

### 3) Listar todos os pedidos (opcional)

- `GET /order/list`

### 4) Atualizar pedido por numero (opcional)

- `PUT /order/:orderId`
- Exemplo: `PUT /order/v10089015vdb`
- Aceita atualização parcial de `valorTotal`, `dataCriacao` e `items`.

### 5) Deletar pedido por numero (opcional)

- `DELETE /order/:orderId`
- Exemplo: `DELETE /order/v10089015vdb`

## Exemplos de cURL

Criar:

```bash
curl --location 'http://localhost:3000/order' \
--header 'Content-Type: application/json' \
--data '{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}'
```

Buscar:

```bash
curl --location 'http://localhost:3000/order/v10089015vdb'
```

Listar:

```bash
curl --location 'http://localhost:3000/order/list'
```

Atualizar:

```bash
curl --location --request PUT 'http://localhost:3000/order/v10089015vdb' \
--header 'Content-Type: application/json' \
--data '{
  "valorTotal": 15000,
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 2,
      "valorItem": 7500
    }
  ]
}'
```

Deletar:

```bash
curl --location --request DELETE 'http://localhost:3000/order/v10089015vdb'
```

## Estrutura SQL aplicada (SQLite)

- Tabela `Order`: `orderId`, `value`, `creationDate`
- Tabela `Items`: `orderId`, `productId`, `quantity`, `price`
