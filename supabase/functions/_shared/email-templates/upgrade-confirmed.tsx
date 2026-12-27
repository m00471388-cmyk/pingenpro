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

interface UpgradeConfirmedProps {
  siteUrl: string
  userName?: string
  planName: string
  unsubscribeUrl?: string
}

export const UpgradeConfirmedEmail = ({
  siteUrl,
  userName,
  planName,
  unsubscribeUrl,
}: UpgradeConfirmedProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>You're now on the {planName} plan — welcome to the next level!</Preview>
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
        <Heading style={h1}>Congratulations! 🎊</Heading>
        <Text style={text}>
          Hey{userName ? ` ${userName}` : ''}! You've successfully upgraded to the <strong>{planName}</strong> plan. You now have access to our most powerful features.
        </Text>

        <Section style={planBadge}>
          <Text style={planBadgeText}>✨ {planName} Plan Active</Text>
        </Section>

        <Text style={text}>Here's what you've unlocked:</Text>

        {planName === 'Business' ? (
          <>
            <Text style={listItem}>🚀 <strong>Unlimited pin generation</strong></Text>
            <Text style={listItem}>👥 <strong>5 team members</strong></Text>
            <Text style={listItem}>🏷️ <strong>White-label exports</strong></Text>
            <Text style={listItem}>🔌 <strong>API access</strong></Text>
            <Text style={listItem}>📅 <strong>Advanced scheduling</strong></Text>
            <Text style={listItem}>📦 <strong>Bulk generation (50+ at once)</strong></Text>
          </>
        ) : (
          <>
            <Text style={listItem}>🚀 <strong>500 credits per month</strong></Text>
            <Text style={listItem}>🎨 <strong>All 180+ premium templates</strong></Text>
            <Text style={listItem}>📅 <strong>Pinterest scheduling</strong></Text>
            <Text style={listItem}>📦 <strong>Bulk generation (50+ at once)</strong></Text>
            <Text style={listItem}>⚡ <strong>Priority AI processing</strong></Text>
          </>
        )}

        <Section style={buttonSection}>
          <Button style={button} href={`${siteUrl}/generate`}>
            Start Creating
          </Button>
        </Section>

        <Text style={text}>
          Thank you for choosing PinGen Pro. We're excited to help you grow your Pinterest presence! 🌟
        </Text>

        <Hr style={divider} />
        <Text style={footer}>
          You're receiving this because you upgraded your{' '}
          <Link href={siteUrl} style={footerLink}>PinGen Pro</Link> account.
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

export default UpgradeConfirmedEmail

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
const planBadge = {
  backgroundColor: '#fef2f2',
  borderRadius: '12px',
  padding: '16px 20px',
  margin: '0 0 20px',
  textAlign: 'center' as const,
}
const planBadgeText = {
  fontSize: '18px',
  fontWeight: 'bold' as const,
  color: 'hsl(356, 100%, 45%)',
  margin: '0',
  fontFamily: "'Montserrat', Arial, sans-serif",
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
