const { agregarAmigo, sortearAmigo, limpiarLista, amigos } = require('./app');

// Mock a simple DOM environment
const mockAmigoInput = { value: '' };
const mockListaAmigos = { innerHTML: '', appendChild: jest.fn() };
const mockResultado = { innerHTML: '' };
const mockSorteoButton = { disabled: false };

global.document = {
    getElementById: jest.fn((id) => {
        if (id === 'amigo') {
            return mockAmigoInput;
        }
        if (id === 'listaAmigos') {
            return mockListaAmigos;
        }
        if (id === 'resultado') {
            return mockResultado;
        }
        if (id === 'sorteo') {
            return mockSorteoButton;
        }
    }),
    createElement: jest.fn(() => ({})),
};

global.alert = jest.fn();

describe('agregarAmigo', () => {
    beforeEach(() => {
        // Limpiar la lista de amigos y los mocks antes de cada prueba
        limpiarLista();
        jest.clearAllMocks();
    });

    test('debería agregar un amigo a la lista', () => {
        document.getElementById('amigo').value = 'Juan';
        agregarAmigo();
        expect(amigos).toContain('Juan');
        expect(document.getElementById('listaAmigos').appendChild).toHaveBeenCalled();
    });

    test('no debería agregar un nombre vacío', () => {
        document.getElementById('amigo').value = '';
        agregarAmigo();
        expect(amigos.length).toBe(0);
        expect(alert).toHaveBeenCalledWith('Tienes que ingresar algún nombre!.');
    });

    test('no debería agregar un nombre con caracteres inválidos', () => {
        document.getElementById('amigo').value = 'Juan123';
        agregarAmigo();
        expect(amigos.length).toBe(0);
        expect(alert).toHaveBeenCalledWith('¡El nombre Juan123 no tiene caracteres válidos! Por favor revise e intente nuevamente.');
    });

    test('no debería agregar un nombre duplicado', () => {
        document.getElementById('amigo').value = 'Ana';
        agregarAmigo();
        document.getElementById('amigo').value = 'Ana';
        agregarAmigo();
        expect(amigos.length).toBe(1);
        expect(alert).toHaveBeenCalledWith('¡El nombre Ana esta repetido! Por favor revise nuevamente.');
    });
});

describe('sortearAmigo', () => {
    beforeEach(() => {
        limpiarLista();
        jest.clearAllMocks();
        mockResultado.innerHTML = '';
        mockSorteoButton.disabled = false;
        mockListaAmigos.innerHTML = '';
        mockListaAmigos.appendChild.mockClear();
    });

    test('debería mostrar una alerta si hay menos de 3 amigos', () => {
        document.getElementById('amigo').value = 'Juan';
        agregarAmigo();
        document.getElementById('amigo').value = 'Ana';
        agregarAmigo();

        sortearAmigo();

        expect(alert).toHaveBeenCalledWith('No hay amigos suficientes para realizar el sorteo, Mínimo 3 amigos');
        expect(mockResultado.innerHTML).toBe('');
        expect(mockSorteoButton.disabled).toBe(false);
    });

    test('debería sortear un amigo y mostrar el resultado', () => {
        document.getElementById('amigo').value = 'Juan';
        agregarAmigo();
        document.getElementById('amigo').value = 'Ana';
        agregarAmigo();
        document.getElementById('amigo').value = 'Pedro';
        agregarAmigo();

        sortearAmigo();

        expect(alert).not.toHaveBeenCalled();
        const amigoSorteado = mockResultado.innerHTML.match(/¡(.*?)!/)[1];
        expect(['Juan', 'Ana', 'Pedro']).toContain(amigoSorteado);
        expect(mockResultado.innerHTML).toContain('Tu Gran amigo secreto es:');
        expect(mockSorteoButton.disabled).toBe(true);
    });
});

describe('limpiarLista', () => {
    beforeEach(() => {
        limpiarLista(); // Asegura que la lista esté vacía antes de la prueba de limpieza
        jest.clearAllMocks(); // Limpia todos los mocks
    });

    test('debería limpiar la lista de amigos y el resultado', () => {
        // Agregar amigos para asegurarse de que la lista no esté vacía
        document.getElementById('amigo').value = 'Juan';
        agregarAmigo();
        document.getElementById('amigo').value = 'Ana';
        agregarAmigo();

        // Simular un resultado de sorteo
        mockResultado.innerHTML = 'Amigo secreto: Ana';

        // Llamar a la función que se está probando
        limpiarLista();

        // Verificaciones
        expect(amigos.length).toBe(0);
        expect(mockListaAmigos.innerHTML).toBe('');
        expect(mockResultado.innerHTML).toBe('');
        expect(alert).toHaveBeenCalledWith('Puedes comenzar un juego nuevo');
    });
});
