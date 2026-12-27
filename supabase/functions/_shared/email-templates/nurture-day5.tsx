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

interface NurtureDay5Props {
  siteUrl: string
  userName?: string
  unsubscribeUrl?: string
}

export const NurtureDay5Email = ({
  siteUrl,
  userName,
  unsubscribeUrl,
}: NurtureDay5Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Your competitors are already pinning — don't get left behind</Preview>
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
        <Heading style={h1}>Your Pinterest Growth Is Waiting 📈</Heading>
        <Text style={text}>
          Hey{userName ? ` ${userName}` : ''}! It's been a few days since you joined PinGen Pro. While you're thinking about it, your competitors are already automating their Pinterest strategy.
        </Text>
        <Text style={text}>
          Here's what Pro users are doing right now:
        </Text>

        <Section style={statBox}>
          <Text style={statNumber}>50+</Text>
          <Text style={statLabel}>Pins generated per session with bulk creation</Text>
        </Section>

        <Section style={statBox}>
          <Text style={statNumber}>10x</Text>
          <Text style={statLabel}>More traffic from consistent, scheduled pinning</Text>
        </Section>

        <Section style={statBox}>
          <Text style={statNumber}>0 hrs</Text>
          <Text style={statLabel}>Spent on design — AI does it all automatically</Text>
        </Section>

        <Text style={text}>
          With a Pro plan, you unlock:
        </Text>

        <Text style={listItem}>✅ <strong>Unlimited pin generation</strong> — no credit limits</Text>
        <Text style={listItem}>✅ <strong>Pinterest scheduling</strong> — post at the perfect time</Text>
        <Text style={listItem}>✅ <strong>Bulk generation</strong> — create 50+ pins in one go</Text>
        <Text style={listItem}>✅ <strong>All 180+ premium templates</strong></Text>
        <Text style={listItem}>✅ <strong>Priority AI processing</strong></Text>

        <Section style={buttonSection}>
          <Button style={button} href={`${siteUrl}/pricing`}>
            Upgrade to Pro
          </Button>
        </Section>

        <Text style={text}>
          Pinterest rewards consistent pinning. The sooner you start, the faster your traffic grows. Don't let your competitors get ahead! 🏆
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

export default NurtureDay5Email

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
const statBox = {
  backgroundColor: '#fef2f2',
  borderRadius: '12px',
  padding: '16px 20px',
  margin: '0 0 12px',
  textAlign: 'center' as const,
}
const statNumber = {
  fontSize: '28px',
  fontWeight: 'bold' as const,
  color: 'hsl(356, 100%, 45%)',
  margin: '0 0 4px',
  fontFamily: "'Montserrat', Arial, sans-serif",
}
const statLabel = {
  fontSize: '14px',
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
