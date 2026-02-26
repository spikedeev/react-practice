export const loadCountries = async () => {
    try {
        const response = await fetch('/data/data.json');

        if (!response.ok) {
            throw new Error(`Ошибка загрузки данных: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        return data;

    } catch (error) {
        console.error('Не удалось загрузить страны:', error);
        throw error;
    }
};