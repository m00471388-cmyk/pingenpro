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

interface NurtureDay2Props {
  siteUrl: string
  userName?: string
  unsubscribeUrl?: string
}

export const NurtureDay2Email = ({
  siteUrl,
  userName,
  unsubscribeUrl,
}: NurtureDay2Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>See what PinGen Pro can do for your Pinterest — 180+ templates ready to go!</Preview>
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
        <Heading style={h1}>Unlock Your Pinterest Potential 🚀</Heading>
        <Text style={text}>
          Hey{userName ? ` ${userName}` : ''}! You signed up for PinGen Pro — awesome move. But did you know you already have access to powerful tools that can transform your Pinterest game?
        </Text>
        <Text style={text}>Here's what's waiting for you:</Text>

        <Section style={featureBox}>
          <Text style={featureTitle}>🎨 180+ Pin Templates</Text>
          <Text style={featureText}>
            Professional designs for every niche — food, travel, fashion, business, DIY, and more. Just pick a template, customize, and export.
          </Text>
        </Section>

        <Section style={featureBox}>
          <Text style={featureTitle}>🤖 AI-Powered Pin Generation</Text>
          <Text style={featureText}>
            Paste any blog URL or RSS feed and let AI create scroll-stopping pins automatically. Titles, descriptions, hashtags — all done for you.
          </Text>
        </Section>

        <Section style={featureBox}>
          <Text style={featureTitle}>⚡ One-Click Export</Text>
          <Text style={featureText}>
            Download your pins in perfect Pinterest dimensions (1000×1500) instantly. No design skills needed.
          </Text>
        </Section>

        <Section style={buttonSection}>
          <Button style={button} href={`${siteUrl}/generate`}>
            Start Creating Pins
          </Button>
        </Section>

        <Text style={text}>
          Thousands of bloggers and businesses use PinGen Pro to drive traffic and grow their audience on Pinterest. You're already one step ahead — now let's put it to work!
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

export default NurtureDay2Email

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
const featureBox = {
  backgroundColor: '#fef2f2',
  borderRadius: '12px',
  padding: '16px 20px',
  margin: '0 0 12px',
}
const featureTitle = {
  fontSize: '16px',
  fontWeight: 'bold' as const,
  color: 'hsl(0, 0%, 7%)',
  margin: '0 0 4px',
  fontFamily: "'Montserrat', Arial, sans-serif",
}
const featureText = {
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
