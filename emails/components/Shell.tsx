import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Row,
  Section,
  Text,
} from '@react-email/components';
import type { CSSProperties, ReactNode } from 'react';

export const colors = {
  lagoon: '#0e2c30',
  lagoon2: '#123a3f',
  paper: '#f5f3ef',
  ink: '#10201f',
  muted: '#566463',
  line: '#dcd7ce',
  coral: '#ff6a3d',
  sand: '#d9ccb7',
};

export const fonts = {
  display: "Fraunces, Georgia, 'Times New Roman', serif",
  text: 'Manrope, Arial, Helvetica, sans-serif',
};

/** Lagoon header with the logo, a white card body and a quiet footer. */
export function Shell({ preview, children }: { preview: string; children: ReactNode }) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{preview}</Preview>
      <Body style={{ margin: 0, padding: '24px 0', background: colors.paper, fontFamily: fonts.text, color: colors.ink }}>
        <Container style={{ maxWidth: 600, margin: '0 auto', background: '#ffffff', borderRadius: 18, overflow: 'hidden' }}>
          <Section style={{ background: colors.lagoon, padding: '26px 32px' }}>
            <Text style={{ margin: 0, color: colors.paper, fontFamily: fonts.display, fontSize: 22 }}>
              The Isle Homes
            </Text>
          </Section>
          <Section style={{ padding: '32px 32px 8px' }}>{children}</Section>
          <Section style={{ padding: '8px 32px 28px' }}>
            <Hr style={{ borderColor: colors.line, margin: '8px 0 16px' }} />
            <Text style={{ margin: 0, fontSize: 13, color: colors.muted }}>
              The Isle Homes Serviced Apartment · Enugu, Nigeria
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export function Title({ children }: { children: ReactNode }) {
  return (
    <Heading as="h1" style={{ margin: '0 0 12px', fontFamily: fonts.display, fontWeight: 300, fontSize: 30, lineHeight: 1.15 }}>
      {children}
    </Heading>
  );
}

export function P({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <Text style={{ margin: '0 0 14px', fontSize: 16, lineHeight: 1.6, ...style }}>{children}</Text>;
}

/** Two-column detail table: label / value. */
export function Details({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <Section style={{ border: `1px solid ${colors.line}`, borderRadius: 12, padding: '6px 16px', margin: '8px 0 20px' }}>
      {rows.map(([label, value], i) => (
        <Row key={label} style={{ borderTop: i ? `1px solid ${colors.line}` : undefined }}>
          <Column style={{ width: 170, padding: '10px 0', verticalAlign: 'top' }}>
            <Text style={{ margin: 0, fontSize: 14, color: colors.muted, fontWeight: 600 }}>{label}</Text>
          </Column>
          <Column style={{ padding: '10px 0', verticalAlign: 'top' }}>
            <Text style={{ margin: 0, fontSize: 15, whiteSpace: 'pre-wrap' }}>{value}</Text>
          </Column>
        </Row>
      ))}
    </Section>
  );
}

export function Cta({ href, children, ghost }: { href: string; children: ReactNode; ghost?: boolean }) {
  return (
    <Button
      href={href}
      style={{
        display: 'inline-block',
        background: ghost ? '#ffffff' : colors.coral,
        color: ghost ? colors.ink : '#1b0d07',
        border: ghost ? `1px solid ${colors.ink}` : 'none',
        borderRadius: 999,
        padding: '12px 22px',
        fontWeight: 700,
        fontSize: 15,
        textDecoration: 'none',
        marginRight: 8,
        marginBottom: 8,
      }}
    >
      {children}
    </Button>
  );
}

export function RefBadge({ value }: { value: string }) {
  return (
    <Text style={{ margin: '0 0 18px', fontSize: 14, color: colors.muted }}>
      Reference <strong style={{ color: colors.ink, letterSpacing: '0.04em' }}>{value}</strong>
    </Text>
  );
}
