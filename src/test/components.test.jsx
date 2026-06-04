import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';

import Button from '../components/committee/Button';
import WorkModeBadge from '../components/committee/WorkModeBadge';
import ValidationAlert from '../components/committee/ValidationAlert';
import CommitteeInfoBox from '../components/committee/CommitteeInfoBox';
import Stepper from '../components/committee/Stepper';
import FormCard from '../components/common/FormCard';

describe('Button component', () => {
  it('should render "ยืนยัน" text for next type', () => {
    render(<Button type="next" />);
    expect(screen.getByText('ยืนยัน')).toBeInTheDocument();
  });

  it('should render "ย้อนกลับ" text for back type', () => {
    render(<Button type="back" />);
    expect(screen.getByText('ย้อนกลับ')).toBeInTheDocument();
  });

  it('should render a button element', () => {
    render(<Button type="next" />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });
});

describe('WorkModeBadge component', () => {
  it('should display "งานเร่งด่วน" for urgent mode', () => {
    render(<WorkModeBadge mode="urgent" amount={100000} />);
    expect(screen.getByText('งานเร่งด่วน')).toBeInTheDocument();
  });

  it('should display "งานปกติ" for normal mode', () => {
    render(<WorkModeBadge mode="normal" amount={100000} />);
    expect(screen.getByText('งานปกติ')).toBeInTheDocument();
  });

  it('should display high value badge when amount >= 200000', () => {
    render(<WorkModeBadge mode="normal" amount={200000} />);
    expect(screen.getByText('มูลค่าสูง')).toBeInTheDocument();
  });

  it('should not display high value badge when amount < 200000', () => {
    render(<WorkModeBadge mode="normal" amount={150000} />);
    expect(screen.queryByText('มูลค่าสูง')).not.toBeInTheDocument();
  });
});

describe('ValidationAlert component', () => {
  it('should render nothing when show is false', () => {
    const { container } = render(<ValidationAlert show={false} />);
    expect(container.firstChild).toBeNull();
  });

  it('should render alert message when show is true', () => {
    render(<ValidationAlert show={true} />);
    expect(screen.getByText('กรุณากรอกข้อมูลให้ครบ')).toBeInTheDocument();
  });
});

describe('CommitteeInfoBox component', () => {
  it('should render confirmation information text', () => {
    const { container } = render(<CommitteeInfoBox />);
    expect(container.textContent).toContain('5');
  });

  it('should render the info box container', () => {
    const { container } = render(<CommitteeInfoBox />);
    expect(container.querySelector('div')).toBeInTheDocument();
    expect(container.querySelectorAll('p').length).toBe(3);
  });
});

describe('Stepper component', () => {
  it('should render 3 steps', () => {
    render(<Stepper activeStep={1} />);
    expect(screen.getByText('เลือกคณะกรรมการ')).toBeInTheDocument();
    expect(screen.getByText('สถานะการเสนอราคา')).toBeInTheDocument();
    expect(screen.getByText('เลือกผู้ชนะ')).toBeInTheDocument();
  });

  it('should show step numbers 1, 2, 3', () => {
    render(<Stepper activeStep={1} />);
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('should default to step 1 when no activeStep provided', () => {
    render(<Stepper />);
    expect(screen.getByText('เลือกคณะกรรมการ')).toBeInTheDocument();
  });
});

describe('FormCard component', () => {
  it('should render children content', () => {
    render(<FormCard><p>Test content</p></FormCard>);
    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('should render title when provided', () => {
    render(<FormCard title="Card Title"><p>body</p></FormCard>);
    expect(screen.getByText('Card Title')).toBeInTheDocument();
  });

  it('should not render title when not provided', () => {
    const { container } = render(<FormCard><p>body</p></FormCard>);
    expect(container.querySelector('h3')).toBeNull();
  });

  it('should render icon when provided with title', () => {
    render(<FormCard title="Title" icon={<span data-testid="icon">★</span>}><p>body</p></FormCard>);
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });
});
