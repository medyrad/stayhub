import { render } from '@testing-library/react';
import Page from '../app/page.tsx';

describe('Page', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<Page />);
    expect(baseElement).toBeTruthy();
  });
});
