# Amplifier Test Report Form

A streamlined web-based form for collecting and generating professional amplifier test reports with PDF export functionality.

## Overview

This tool simplifies the process of documenting amplifier performance testing by providing an intuitive data entry form that automatically generates a formatted PDF report. It's designed for audio professionals, technicians, and reviewers who need to quickly document amp test results with consistent formatting.

## Features

### Data Collection
- **Basic Information**: Brand, model, test date, and test frequency (40 Hz or 1,000 Hz)
- **Selectable Voltages**: Choose which starting voltages to test (13.8V, 14.4V, 15.6V)
- **Power Measurements**: Track wattage at clipping and at 2% THD for 1Ω, 2Ω, and 4Ω loads
- **Optional DC Data**: Enable DC voltage and amperage tracking per measurement for efficiency calculations
- **Protection Events**: Flag when amplifier protection circuits activate during testing
- **THD+N Values**: Record THD+N percentages at 5W and ½ rated power
- **Image Uploads**: Attach up to 3 images (2 THD+N screenshots, 1 thermal image)
- **Notes**: Free-form text field for additional observations

### Report Generation
- **Automatic Calculations**:
  - Identifies maximum power at clipping and 2% THD
  - Calculates efficiency when DC data is provided: `Efficiency = (AC Watts / (DC Volts × DC Amps)) × 100%`
- **Professional Layout**: Clean, readable format with company watermark
- **Color-Coded Efficiency**: Visual indicators for efficiency levels (green ≥75%, yellow ≥60%, red <60%)
- **Protection Highlighting**: Red text for measurements where protection activated
- **Multi-Page Support**: Proper page breaks and image sizing for clean PDF output

### PDF Export
- One-click PDF generation with auto-naming (Brand_Model_test_report.pdf)
- A4 format with proper margins
- High-quality image embedding
- Watermarked pages with Bassahaulic branding

## How to Use

### Getting Started
1. Open `form.html` in a modern web browser (Chrome, Firefox, Edge, Safari)
2. Internet connection required for external libraries (Google Fonts, html2pdf.js)

### Filling Out the Form

1. **Enter Basic Info** (required):
   - Brand name (e.g., "Down4Sound", "Sundown Audio")
   - Model (e.g., "JP23", "Team 3k")
   - Test date (defaults to today)
   - Test frequency (40 Hz or 1,000 Hz)

2. **Select Starting Voltages**:
   - Check the voltage(s) you tested at
   - Input sections will appear dynamically for each selected voltage

3. **Enter Power Measurements**:
   - For each voltage and load (1Ω, 2Ω, 4Ω):
     - Enter wattage for "Power @ Clipping"
     - Enter wattage for "Power @ 2% THD"
     - Optionally enable DC data tracking by checking "DC Data"
     - If enabled, enter DC volts and DC amps for efficiency calculation
     - Check "Protected" if amplifier protection activated during that measurement

4. **Add THD+N Values** (optional):
   - Enter THD+N percentage at 5W
   - Enter THD+N percentage at ½ rated power

5. **Upload Images** (optional):
   - THD+N Screenshot 1: Frequency response or distortion graph
   - THD+N Screenshot 2: Additional measurement screenshot
   - Thermal Image: Infrared camera photo after thermal testing

6. **Add Notes** (optional):
   - Procedures followed
   - Environmental conditions
   - Equipment used
   - Any anomalies or observations

7. **Generate PDF**:
   - Click "Generate PDF" button
   - PDF will automatically download with filename: `Brand_Model_test_report.pdf`

## File Structure

```
Amp_Test_Data_Form/
├── form.html          # Main HTML structure
├── form.css           # Styling for form and PDF output
├── form.js            # JavaScript logic and PDF generation
├── Assests/
│   └── Bassahaulic_Only_PNG.png  # Watermark logo
└── README.md          # This file
```

## Technical Requirements

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Edge 90+
- Safari 14+

### External Dependencies (loaded via CDN)
- **Google Fonts**: Roboto (300, 400, 500, 700 weights)
- **html2pdf.js v0.10.1**: Client-side PDF generation

### No Installation Required
This is a standalone web application. Simply download the files and open `form.html` in a browser.

## Data Privacy

All data is processed locally in your browser. No information is sent to external servers. Images and form data are converted to a PDF entirely on your machine.

## Tips for Best Results

1. **Image Quality**: Use clear, high-resolution screenshots for best PDF output
2. **Consistent Naming**: Use standard naming conventions for brand/model for easier file organization
3. **Complete Data**: Fill in as much information as possible for comprehensive reports
4. **Protection Events**: Always mark protection activations to document amplifier behavior
5. **Notes Section**: Include environmental temp, supply type, test duration, and any relevant context

## Efficiency Analysis

When DC data is enabled and entered, the report automatically calculates and displays:
- AC output power (watts)
- DC input current (amps)
- DC input power (volts × amps)
- Efficiency percentage with color coding:
  - **Green** (≥75%): Excellent efficiency
  - **Yellow** (60-74%): Moderate efficiency
  - **Red** (<60%): Low efficiency

## Report Sections

Generated PDF includes:
1. **Header**: Brand, model, test date, frequency
2. **Test Highlights**: Max power at clipping, max power at 2% THD, THD+N at 5W
3. **Power Output @ Clipping Table**: Wattage by voltage and load
4. **Power Output @ 2% THD Table**: Wattage by voltage and load
5. **THD+N Measurements**: Detailed distortion values
6. **Efficiency Analysis** (if DC data provided): Calculated efficiency by measurement
7. **Images**: THD+N screenshots and thermal image
8. **Test Notes**: Additional observations and context
9. **Footer**: Report generation attribution

## Version

Current Version: 1.0
Last Updated: November 2024

## Support

For issues or questions, contact Bassahaulic technical support.

---

**Developed for Bassahaulic**
Professional amplifier testing and reporting tool
