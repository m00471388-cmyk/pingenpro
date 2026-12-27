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

interface WelcomeEmailProps {
  siteUrl: string
  userName?: string
  unsubscribeUrl?: string
}

export const WelcomeEmail = ({
  siteUrl,
  userName,
  unsubscribeUrl,
}: WelcomeEmailProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Welcome to PinGen Pro — let's create your first pin!</Preview>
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
        <Heading style={h1}>Welcome to PinGen Pro! 🎉</Heading>
        <Text style={text}>
          Hey{userName ? ` ${userName}` : ''}! Thanks for joining PinGen Pro — you made a great choice. We're here to help you create stunning Pinterest pins that drive traffic and grow your audience.
        </Text>

        <Section style={creditBox}>
          <Text style={creditNumber}>25</Text>
          <Text style={creditLabel}>Free credits to get you started</Text>
        </Section>

        <Text style={text}>Here's how to get started in 3 simple steps:</Text>

        <Section style={stepBox}>
          <Text style={stepTitle}>1️⃣ Create Your First Pin</Text>
          <Text style={stepText}>
            Head to the pin generator, paste a blog URL or pick a template, and let AI do the heavy lifting.
          </Text>
        </Section>

        <Section style={stepBox}>
          <Text style={stepTitle}>2️⃣ Choose From 180+ Templates</Text>
          <Text style={stepText}>
            Food, travel, fashion, business, DIY — we've got professional designs for every niche.
          </Text>
        </Section>

        <Section style={stepBox}>
          <Text style={stepTitle}>3️⃣ Export & Pin</Text>
          <Text style={stepText}>
            Download in perfect Pinterest dimensions (1000×1500) and start driving traffic!
          </Text>
        </Section>

        <Section style={buttonSection}>
          <Button style={button} href={`${siteUrl}/generate`}>
            Create Your First Pin
          </Button>
        </Section>

        <Text style={text}>
          Need help? Just reply to this email — we're always happy to assist!
        </Text>

        <Hr style={divider} />
        <Text style={footer}>
          You're receiving this because you signed up for{' '}
          <Link href={siteUrl} style={footerLink}>PinGen Pro</Link>.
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

export default WelcomeEmail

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
const creditBox = {
  backgroundColor: '#fef2f2',
  borderRadius: '12px',
  padding: '20px',
  margin: '0 0 20px',
  textAlign: 'center' as const,
}
const creditNumber = {
  fontSize: '36px',
  fontWeight: 'bold' as const,
  color: 'hsl(356, 100%, 45%)',
  margin: '0 0 4px',
  fontFamily: "'Montserrat', Arial, sans-serif",
}
const creditLabel = {
  fontSize: '14px',
  color: 'hsl(0, 0%, 40%)',
  margin: '0',
}
const stepBox = {
  backgroundColor: '#f9fafb',
  borderRadius: '12px',
  padding: '16px 20px',
  margin: '0 0 12px',
}
const stepTitle = {
  fontSize: '16px',
  fontWeight: 'bold' as const,
  color: 'hsl(0, 0%, 7%)',
  margin: '0 0 4px',
  fontFamily: "'Montserrat', Arial, sans-serif",
}
const stepText = {
  fontSize: '14px',
  color: 'hsl(0, 0%, 40%)',
  lineHeight: '1.5',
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
