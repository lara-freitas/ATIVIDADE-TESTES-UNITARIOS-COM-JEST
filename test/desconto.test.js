const {calcularDesconto} = require('../func/desconto');
const {classificarCliente} = require('../func/desconto');

describe('calcularDesconto',() => {
    test('compras no valor de 50 reais não recebem desconto', () => {
        expect(calcularDesconto(50)).toBe(50);
    })

     test('compras no valor de 99 reais não recebem desconto', () => {
        expect(calcularDesconto(99)).toBe(99);
    })

    test('compras no valor de 100 recebem desconto', () => {
        expect(calcularDesconto(100)).toBe(90);
    })

    test('compras no valor de 101 recebem desconto', () => {
        expect(calcularDesconto(101)).toBe(90.9);
    })

    test('compras no valor de 499 recebem desconto', () => {
        expect(calcularDesconto(499)).toBe(449.1);
    })

    test('compras no valor de 500 recebem desconto', () => {
        expect(calcularDesconto(500)).toBe(400);
    })

    test('compras no valor de 501 recebem desconto', () => {
        expect(calcularDesconto(501)).toBe(400.8);
    })

    test('compras no valor de 1000 recebem desconto', () => {
        expect(calcularDesconto(1000)).toBe(800);
    })

    test('Compra no valor de 0', () => {
        expect(() => calcularDesconto(0)).toThrow('Valor invalido');
    })

    test('Compra no valor de 0', () => {
        expect(() => calcularDesconto(-12)).toThrow('Valor invalido');
    })

    test('Compra no valor de 999 é cliente Bronze', () => {
        expect(classificarCliente(999)).toBe('Bronze');
    })

    test('Compra no valor de 1000 é cliente Prata', () => {
        expect(classificarCliente(1000)).toBe('Prata');
    })

    test('Compra no valor de 4999 é cliente Prata', () => {
        expect(classificarCliente(4999)).toBe('Prata');
    })

    test('Compra no valor de 5000 é cliente Ouro', () => {
        expect(classificarCliente(5000)).toBe('Ouro');
    })

    test('Compra no valor de 5001 é cliente Ouro', () => {
        expect(classificarCliente(5001)).toBe('Ouro');
    })
})