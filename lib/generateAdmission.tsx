'use client'

import { PDFDocument, rgb, StandardFonts } from 'pdf-lib'
import contentData from './content.json'

interface AdmissionData {
  name: string
  status: 'admitted' | 'rejected'
  degreeType: 'undergraduate' | 'graduate'
}

export async function generateAdmission(data: AdmissionData): Promise<Blob> {
  const pdfDoc = await PDFDocument.create()
  const page = pdfDoc.addPage([595, 842]) // A4 size
  const { width, height } = page.getSize()

  // Load fonts
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold)

  // Try to embed logo image
  try {
    const logoResponse = await fetch('/images/logo.png')
    if (logoResponse.ok) {
      const logoBytes = await logoResponse.arrayBuffer()
      const logoImage = await pdfDoc.embedPng(logoBytes)
      const logoDims = logoImage.scale(0.15) // Scale down to fit
      const logoX = width / 2 - logoDims.width / 2
      const logoY = height - 100
      
      page.drawImage(logoImage, {
        x: logoX,
        y: logoY - logoDims.height,
        width: logoDims.width,
        height: logoDims.height,
      })
    }
  } catch (error) {
    console.warn('无法加载校徽图片，将跳过显示', error)
  }

  // Get content based on status
  const content = contentData[data.status]
  const degreeText = data.degreeType === 'undergraduate' ? '本科' : '研究生'

  // Title
  page.drawText(content.title, {
    x: width / 2 - fontBold.widthOfTextAtSize(content.title, 24) / 2,
    y: height - 200,
    size: 24,
    font: fontBold,
    color: rgb(0, 0, 0),
  })

  // Greeting
  const greeting = `${content.greeting}${data.name}同学：`
  page.drawText(greeting, {
    x: 100,
    y: height - 250,
    size: 14,
    font: font,
    color: rgb(0, 0, 0),
  })

  // Content with word wrap
  const contentLines = content.content.split('\n')
  let yPos = height - 300
  const lineHeight = 20
  const margin = 100
  const maxWidth = width - 2 * margin

  contentLines.forEach((line) => {
    if (line.trim()) {
      const words = line.split('')
      let currentLine = ''
      let xPos = margin

      words.forEach((char) => {
        const testLine = currentLine + char
        const textWidth = font.widthOfTextAtSize(testLine, 12)

        if (textWidth > maxWidth && currentLine.length > 0) {
          page.drawText(currentLine, {
            x: xPos,
            y: yPos,
            size: 12,
            font: font,
            color: rgb(0, 0, 0),
          })
          currentLine = char
          yPos -= lineHeight
        } else {
          currentLine = testLine
        }
      })

      if (currentLine.length > 0) {
        page.drawText(currentLine, {
          x: xPos,
          y: yPos,
          size: 12,
          font: font,
          color: rgb(0, 0, 0),
        })
        yPos -= lineHeight
      }
    } else {
      yPos -= lineHeight
    }
  })

  // Degree type
  if (data.status === 'admitted') {
    yPos -= lineHeight
    page.drawText(`学位类型：${degreeText}`, {
      x: margin,
      y: yPos,
      size: 12,
      font: font,
      color: rgb(0, 0, 0),
    })
  }

  // Closing
  yPos -= lineHeight * 2
  const closingLines = content.closing.split('\n')
  closingLines.forEach((line) => {
    page.drawText(line, {
      x: margin,
      y: yPos,
      size: 12,
      font: font,
      color: rgb(0, 0, 0),
    })
    yPos -= lineHeight
  })

  // Signature
  yPos -= lineHeight * 2
  const signatureLines = content.signature.split('\n')
  signatureLines.forEach((line) => {
    page.drawText(line, {
      x: width - margin - font.widthOfTextAtSize(line, 12),
      y: yPos,
      size: 12,
      font: font,
      color: rgb(0, 0, 0),
    })
    yPos -= lineHeight
  })

  // Date
  const date = new Date().toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  page.drawText(date, {
    x: width - margin - font.widthOfTextAtSize(date, 12),
    y: yPos,
    size: 12,
    font: font,
    color: rgb(0, 0, 0),
  })

  const pdfBytes = await pdfDoc.save()
  return new Blob([pdfBytes as BlobPart], { type: 'application/pdf' })
}
