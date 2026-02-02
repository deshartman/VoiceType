export function setupKeyboardInjection(): void {
  console.log('Keyboard injection setup (placeholder)');
}

export async function typeText(text: string): Promise<void> {
  console.log('Would type text:', text);

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 100);
  });
}
