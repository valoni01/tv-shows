describe('Color Scheme', () => {
  it('applies light grey theme to body', () => {
    const bodyStyle = window.getComputedStyle(document.body);
    expect(bodyStyle.backgroundColor).toBe('rgb(245, 245, 245)');
    expect(bodyStyle.color).toBe('rgb(51, 51, 51)');
  });

  it('applies correct styles to buttons', () => {
    const button = document.createElement('button');
    document.body.appendChild(button);
    const buttonStyle = window.getComputedStyle(button);
    expect(buttonStyle.backgroundColor).toBe('rgb(214, 214, 214)');
    expect(buttonStyle.color).toBe('rgb(51, 51, 51)');
    document.body.removeChild(button);
  });

  // Add more tests for other components as needed
});
