'use client'

import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import diplomaData from './diploma.json'

interface DiplomaData {
  name: string
  major: string
  degree: string
  language: 'zh' | 'en'
}

export async function generateDiploma(data: DiplomaData): Promise<Blob> {
  // Create a new PDF document
  const pdfDoc = await PDFDocument.create()
  const page = pdfDoc.addPage([595, 842]) // A4 size
  const { width, height } = page.getSize()

  // Draw a simple border
  page.drawRectangle({
    x: 50,
    y: 50,
    width: width - 100,
    height: height - 100,
    borderColor: rgb(0, 0, 0),
    borderWidth: 2,
  })

  // Load fonts
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold)
  const fields = diplomaData.fields

  // Try to embed logo image
  try {
    const logoResponse = await fetch('/images/logo.png')
    if (logoResponse.ok) {
      const logoBytes = await logoResponse.arrayBuffer()
      const logoImage = await pdfDoc.embedPng(logoBytes)
      const logoDims = logoImage.scale(0.2) // Scale down to fit
      const logoX = width / 2 - logoDims.width / 2
      const logoY = height - 120
      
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

  // Title
  page.drawText('毕业证书', {
    x: width / 2 - fontBold.widthOfTextAtSize('毕业证书', 32) / 2,
    y: height - 200,
    size: 32,
    font: fontBold,
  })

  // Name
  const nameFontSize = Math.min(fields.name.fontSize, 24)
  const nameWidth = fontBold.widthOfTextAtSize(data.name, nameFontSize)
  const nameX = fields.name.x - nameWidth / 2
  page.drawText(data.name, {
    x: nameX,
    y: fields.name.y,
    size: nameFontSize,
    font: fontBold,
  })

  // Major
  const majorFontSize = Math.min(fields.major.fontSize, 18)
  const majorWidth = font.widthOfTextAtSize(data.major, majorFontSize)
  const majorX = fields.major.x - majorWidth / 2
  page.drawText(data.major, {
    x: majorX,
    y: fields.major.y,
    size: majorFontSize,
    font: font,
  })

  // Degree
  const degreeFontSize = Math.min(fields.degree.fontSize, 18)
  const degreeWidth = font.widthOfTextAtSize(data.degree, degreeFontSize)
  const degreeX = fields.degree.x - degreeWidth / 2
  page.drawText(data.degree, {
    x: degreeX,
    y: fields.degree.y,
    size: degreeFontSize,
    font: font,
  })

  // Date
  const date = new Date().toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  page.drawText(date, {
    x: fields.date.x,
    y: fields.date.y,
    size: fields.date.fontSize,
    font: font,
  })

  // Signature area
  const signatureY = 200
  page.drawText('Stay at Home University', {
    x: width / 2 - font.widthOfTextAtSize('Stay at Home University', 14) / 2,
    y: signatureY,
    size: 14,
    font: font,
  })

  const pdfBytes = await pdfDoc.save()
  return new Blob([pdfBytes as BlobPart], { type: 'application/pdf' })
}
