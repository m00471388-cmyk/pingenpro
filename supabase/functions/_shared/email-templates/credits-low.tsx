/// <reference types="npm:@types/react@18.3.1" />

import * as React from 'npm:react@18.3.1'

import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
  Hr,
} from 'npm:@react-email/components@0.0.22'

interface CreditsLowProps {
  siteUrl: string
  userName?: string
  creditsRemaining: number
  creditsUsed: number
  unsubscribeUrl?: string
}

export const CreditsLowEmail = ({
  siteUrl,
  userName,
  creditsRemaining,
  creditsUsed,
  unsubscribeUrl,
}: CreditsLowProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>You have {creditsRemaining} credits left — upgrade for unlimited pins</Preview>
    <Body style={main}>
      <Container style={container}>
        <Section style={headerSection}>
          <Img
            src="https://elkgyipcytryvnajiiaf.supabase.co/storage/v1/object/public/email-assets/logo.png?v=3"
            alt="PinGen Pro"
            width="48"
            height="48"
            style={logo}
          />
          <Text style={brandName}>PinGen Pro</Text>
        </Section>
        <Hr style={divider} />
        <Heading style={h1}>Credits Running Low ⚠️</Heading>
        <Text style={text}>
          Hey{userName ? ` ${userName}` : ''}! You've been busy creating awesome pins — but your credits are almost used up.
        </Text>

        <Section style={statRow}>
          <Section style={statBox}>
            <Text style={statNumber}>{creditsUsed}</Text>
            <Text style={statLabel}>Pins Created</Text>
          </Section>
          <Section style={statBox}>
            <Text style={statNumberWarning}>{creditsRemaining}</Text>
            <Text style={statLabel}>Credits Left</Text>
          </Section>
        </Section>

        <Text style={text}>
          Don't let your momentum stop! Upgrade to Pro for <strong>500 credits per month</strong> plus premium features:
        </Text>

        <Text style={listItem}>✅ <strong>500 monthly credits</strong> (20x more!)</Text>
        <Text style={listItem}>✅ <strong>Pinterest scheduling</strong></Text>
        <Text style={listItem}>✅ <strong>Bulk generation</strong></Text>
        <Text style={listItem}>✅ <strong>All 180+ premium templates</strong></Text>

        <Section style={buttonSection}>
          <Button style={button} href={`${siteUrl}/pricing`}>
            Upgrade Now
          </Button>
        </Section>

        <Hr style={divider} />
        <Text style={footer}>
          You're receiving this because you're a{' '}
          <Link href={siteUrl} style={footerLink}>PinGen Pro</Link> user.
          {unsubscribeUrl && (
            <>
              {' '}
              <Link href={unsubscribeUrl} style={footerLink}>Unsubscribe</Link>
            </>
          )}
        </Text>
      </Container>
    </Body>
  </Html>
)

export default CreditsLowEmail

const main = { backgroundColor: '#ffffff', fontFamily: "'Inter', 'Montserrat', Arial, sans-serif" }
const container = { padding: '40px 30px', maxWidth: '560px', margin: '0 auto' }
const headerSection = { textAlign: 'center' as const, marginBottom: '8px' }
const logo = { margin: '0 auto', borderRadius: '12px' }
const brandName = { fontSize: '18px', fontWeight: 'bold' as const, color: 'hsl(356, 100%, 45%)', margin: '8px 0 0', textAlign: 'center' as const }
const divider = { borderColor: '#f0f0f0', margin: '24px 0' }
const h1 = {
  fontSize: '24px',
  fontWeight: 'bold' as const,
  color: 'hsl(0, 0%, 7%)',
  margin: '0 0 16px',
  fontFamily: "'Montserrat', Arial, sans-serif",
}
const text = {
  fontSize: '15px',
  color: 'hsl(0, 0%, 40%)',
  lineHeight: '1.6',
  margin: '0 0 16px',
}
const listItem = {
  fontSize: '15px',
  color: 'hsl(0, 0%, 30%)',
  lineHeight: '1.6',
  margin: '0 0 8px',
  paddingLeft: '4px',
}
const statRow = {
  margin: '0 0 20px',
}
const statBox = {
  backgroundColor: '#fef2f2',
  borderRadius: '12px',
  padding: '16px 20px',
  margin: '0 0 12px',
  textAlign: 'center' as const,
  display: 'inline-block' as const,
  width: '45%',
}
const statNumber = {
  fontSize: '28px',
  fontWeight: 'bold' as const,
  color: 'hsl(356, 100%, 45%)',
  margin: '0 0 4px',
  fontFamily: "'Montserrat', Arial, sans-serif",
}
const statNumberWarning = {
  fontSize: '28px',
  fontWeight: 'bold' as const,
  color: '#f59e0b',
  margin: '0 0 4px',
  fontFamily: "'Montserrat', Arial, sans-serif",
}
const statLabel = {
  fontSize: '13px',
  color: 'hsl(0, 0%, 40%)',
  margin: '0',
}
const buttonSection = { textAlign: 'center' as const, margin: '28px 0' }
const button = {
  backgroundColor: 'hsl(356, 100%, 45%)',
  color: '#ffffff',
  fontSize: '15px',
  fontWeight: '600' as const,
  borderRadius: '12px',
  padding: '14px 32px',
  textDecoration: 'none',
}
const footer = { fontSize: '12px', color: '#999999', margin: '0', textAlign: 'center' as const }
const footerLink = { color: '#999999', textDecoration: 'underline' }
