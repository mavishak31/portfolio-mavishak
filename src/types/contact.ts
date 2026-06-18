export type ContactFormValues = {
  name: string;
  email: string;
  message: string;
};

export type ContactStatus = 'success' | 'failed';

export type GlassPanel = {
  id: number;
};

// Nilai awal form agar form mudah di-reset setelah pesan berhasil dikirim.
export const initialContactFormValues: ContactFormValues = {
  name: '',
  email: '',
  message: '',
};

// Jumlah panel glassboard pada background Contact section.
export const glassPanels: GlassPanel[] = Array.from({ length: 18 }, (_, id) => ({
  id,
}));

// Mengecek apakah semua field sudah diisi dan email mengandung karakter "@".
export function validateContactForm(values: ContactFormValues) {
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  return Boolean(name && email.includes('@') && message);
}

// Menghasilkan state form baru berdasarkan input yang sedang diketik user.
export function updateContactFormValue(
  currentValue: ContactFormValues,
  name: string,
  value: string
): ContactFormValues {
  return {
    ...currentValue,
    [name]: value,
  };
}
