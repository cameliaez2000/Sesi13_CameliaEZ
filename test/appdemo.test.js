import { expect } from '@wdio/globals';

describe('Calculator', () => {
    it('coba buka aplikasi', async () => {
        // Langkah 1 Log untuk menandakan awal dari tes
        console.log('Memulai tes kalkulator');

        // Langkah 2 Verifikasi tombol "Hapus" untuk memastikan aplikasi sudah terbuka
        // Menggunakan 'accessibility id' yang stabil yaitu tombol "Hapus"
        const clearButton = await $('~Hapus');
        await clearButton.waitForDisplayed({ timeout: 10000 });
        await expect(clearButton).toBeDisplayed();
        console.log('Aplikasi kalkulator sudah terbuka.');
    });
});