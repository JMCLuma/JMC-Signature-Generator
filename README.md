# JMC Signature Generator

A professional email signature generator for JMC (Jubilee Monuments Corp.) and its various camps including Mosaic, Embark, Al-Ummah, Roots, Khidma, and Olympia.

## Features

- **Camp Selection**: Adds the selected camp's name to the signature. All camps currently share the JMC logo
- **Links**: Icons link to JMC's LinkedIn and to the selected camp's Instagram and jmcusa.org page. With no camp selected, they link to JMC's Instagram and jmcusa.org
- **Required Fields**: Name, position, region, email, and a 10-digit phone number must be filled in before a signature can be copied. Camp is optional
- **Real-time Preview**: See your signature as you type
- **Email Client Compatibility**: Generates HTML signatures compatible with Gmail, Outlook, Apple Mail, and other email clients
- **Copy to Clipboard**: One-click copying of the generated signature
- **Responsive Design**: Works on desktop and mobile devices
- **Phone Number Formatting**: Automatic formatting of phone numbers as you type

## Supported Camps

- **Mosaic** - Youth engagement program
- **Embark** - Leadership development program
- **Al-Ummah** - Community service program
- **Roots** - Religious education program (formerly Vibe)
- **Khidma** - Service and volunteer program
- **Olympia** - Sports and recreation program

## Supported Regions/Jurisdictions

- United States of America
- Northeastern USA
- Southeastern USA
- Southwestern USA
- Western USA
- Florida
- Central USA
- Midwestern USA

## How to Use

1. **Open the Application**: Open the generator from its website. Signatures copied from a downloaded `index.html` will have broken images for recipients
2. **Fill Out the Form**:
   - Enter your full name
   - Add your position/role
   - Select your camp, if applicable
   - Choose your region/jurisdiction
   - Enter your JMC email address
   - Add your phone number
3. **Preview Your Signature**: The signature preview updates automatically as you type
4. **Copy Your Signature**: Click "Copy Signature" to copy the HTML signature to your clipboard
5. **Apply to Email Client**:
   - **Gmail**: Settings → See all settings → Signature → Paste
   - **Outlook**: File → Options → Mail → Signatures → Paste
   - **Apple Mail**: Preferences → Signatures → Paste

## File Structure

```
JMC-Signature-Generator/
├── index.html          # Main application file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality and camp list
├── JMC Assets/         # Logo and icons used in signatures
├── reference.html      # Older Ismaili Council generator, kept for reference
├── config.json         # Settings used only by reference.html
└── README.md           # This file
```

## Customization

### Adding New Camps

1. Add an entry to `campData` in `script.js`:

   ```javascript
   'NewCamp': {
       name: 'Camp NewCamp',
       instagram: 'https://www.instagram.com/newcamp/',
       website: 'https://jmcusa.org/camps/newcamp'
   }
   ```

2. Add a matching option to the Camp dropdown in `index.html`:

   ```html
   <option value="NewCamp">Camp NewCamp</option>
   ```

Anything left out uses the shared value in `defaults`. A camp can also have its own `logo` or `linkedin`.

### Updating Social Media Links

In `script.js`, edit a camp's entry in `campData` to change its Instagram or website. Edit `defaults` to change LinkedIn for everyone, or the links used when no camp is selected.

### Changing Logo URLs

Do not rename the repository, or rename, move, or delete the images in `JMC Assets`. Signatures already in use load them from these addresses, so sent emails would show broken images.

Logos display at 95px wide and icons at 16px. About 285px and 64px is enough to look sharp.

### Publishing Changes

After editing `script.js` or `styles.css`, increase the `?v=` number for that file in `index.html` so browsers load the new version.

## Technical Details

- **HTML5**: Semantic markup for accessibility
- **CSS3**: Modern styling with gradients and animations
- **Vanilla JavaScript**: No libraries. The page font (Inter) loads from Google Fonts
- **Responsive Design**: Mobile-first approach
- **Email Client Compatibility**: Generates HTML that works across different email clients

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Notes

- Phone numbers are automatically formatted as (XXX) XXX-XXXX. A leading +1 is removed
- Email addresses are automatically converted to clickable mailto links
- The signature preview shows a visual representation, while the copied signature contains the actual HTML for email clients

## License

This project is created for JMC internal use.

The Instagram icon uses the glyph from Font Awesome Free (CC BY 4.0, https://fontawesome.com/license/free).
