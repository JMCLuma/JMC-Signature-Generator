// Used when no camp is selected, and for anything a camp does not set itself.
const defaults = {
    logo: 'JMC Assets/Logo.png',
    linkedin: 'https://www.linkedin.com/company/jubileemonumentscorp',
    instagram: 'https://www.instagram.com/jubileemonuments/',
    website: 'https://jmcusa.org'
};

const icons = {
    linkedin: 'JMC Assets/Linkedin and Web Icon/LinkedIn Icon1.png',
    instagram: 'JMC Assets/Linkedin and Web Icon/Instagram Icon1.png',
    website: 'JMC Assets/Linkedin and Web Icon/Web Icon1.png'
};

// Keys must match the option values of the Camp dropdown in index.html.
// Confluence and Phoenix have no page on jmcusa.org yet, so they use the default website.
const campData = {
    'Al-Ilm': {
        name: 'Al-Ilm Retreat',
        instagram: 'https://www.instagram.com/alilmretreat/',
        website: 'https://jmcusa.org/camps/al-ilm'
    },
    'Al-Ummah': {
        name: 'Camp Al-Ummah',
        instagram: 'https://www.instagram.com/campalummah/',
        website: 'https://jmcusa.org/camps/al-ummah'
    },
    'Confluence': {
        name: 'Camp Confluence'
    },
    'Embark': {
        name: 'Camp Embark',
        instagram: 'https://www.instagram.com/embark.jmc/',
        website: 'https://jmcusa.org/camps/embark'
    },
    'Khidma': {
        name: 'Camp Khidma',
        instagram: 'https://www.instagram.com/campkhidma/',
        website: 'https://jmcusa.org/camps/khidma'
    },
    'Mosaic': {
        name: 'Camp Mosaic',
        instagram: 'https://www.instagram.com/camp.mosaic/',
        website: 'https://jmcusa.org/camps/mosaic'
    },
    'Olympia': {
        name: 'Camp Olympia',
        instagram: 'https://www.instagram.com/campolympiausa/',
        website: 'https://jmcusa.org/camps/olympia'
    },
    'Phoenix': {
        name: 'Camp Phoenix',
        instagram: 'https://www.instagram.com/campphoenix.jmc/'
    },
    'Roots': {
        name: 'Camp Roots',
        instagram: 'https://www.instagram.com/camp_roots2026/',
        website: 'https://jmcusa.org/camps/roots'
    },
    'CPOI': {
        name: 'College Program on Islam',
        instagram: 'https://www.instagram.com/collegeprogramonislam/',
        website: 'https://jmcusa.org/camps/cpoi'
    },
    'College Retreat': {
        name: 'College Retreat',
        instagram: 'https://www.instagram.com/ysbcollegeretreat/',
        website: 'https://isnretreat.org/'
    },
    'Global Encounters': {
        name: 'Global Encounters',
        website: 'https://the.ismaili/us/en/globalencounters'
    },
    'Changemakers': {
        name: 'Young Ismaili Civic Changemakers',
        instagram: 'https://www.instagram.com/ismaili_changemakers/',
        website: 'https://jmcusa.org/camps/changemakers'
    }
};

const formFields = ['name', 'position', 'institution', 'region', 'email', 'phone'];
const byId = id => document.getElementById(id);

// Emails need full image addresses; a relative path only works on this page.
function imageUrl(path) {
    return new URL(path, document.baseURI).href;
}

// Keep typed text as text, so characters like & and < cannot break the signature.
function escapeHtml(text) {
    const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return text.replace(/[&<>"']/g, char => entities[char]);
}

// Phone number formatting
function maskPhone(input) {
    // US area codes never start with 1, so a leading 1 is the country code.
    const numbers = input.value.replace(/\D/g, '').replace(/^1(?=\d)/, '');
    let formatted = '';
    if (numbers.length > 0) {
        formatted = '(' + numbers.substring(0, 3);
    }
    if (numbers.length >= 4) {
        formatted += ') ' + numbers.substring(3, 6);
    }
    if (numbers.length >= 7) {
        formatted += '-' + numbers.substring(6, 10);
    }
    input.value = formatted;
}

// Required fields are marked `required` in index.html
function isComplete() {
    ['name', 'position'].forEach(id => {
        const input = byId(id);
        const onlySpaces = input.value !== '' && input.value.trim() === '';
        input.setCustomValidity(onlySpaces ? 'Please fill out this field.' : '');
    });
    return byId('signatureForm').checkValidity();
}

let statusTimer;
function showStatus(message, isError) {
    const status = byId('copy-result');
    status.textContent = message;
    status.classList.toggle('error', isError);
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => { status.textContent = ''; }, isError ? 5000 : 1600);
}

// JMC addresses follow firstname.lastname. Middle names, titles, suffixes, accents,
// and apostrophes are left out; hyphens are kept.
function suggestEmail(fullName) {
    const ignored = ['mr', 'mrs', 'ms', 'dr', 'jr', 'sr', 'ii', 'iii', 'iv'];
    const words = fullName
        .normalize('NFD')
        .toLowerCase()
        .split(/[\s,]+/)
        .map(word => word.replace(/[^a-z0-9-]/g, ''))
        .filter(word => word && !ignored.includes(word));
    return words.length > 1 ? `${words[0]}.${words[words.length - 1]}` : words.join('');
}

function fullEmail() {
    const username = byId('email').value.trim();
    return username && username + byId('emailDomain').textContent;
}

// Follow the name until someone types a different address of their own.
let suggestedEmail = '';
function fillEmail() {
    const input = byId('email');
    const untouched = input.value === '' || input.value === suggestedEmail;
    suggestedEmail = suggestEmail(byId('name').value);
    if (untouched && input.value !== suggestedEmail) {
        input.value = suggestedEmail;
        byId('emailConfirmed').checked = false;
    }
}

// The domain is fixed, so keep only the part before the @ if a full address is pasted.
function cleanEmail() {
    const input = byId('email');
    if (input.value.includes('@')) input.value = input.value.trim().split('@')[0];
    byId('emailConfirmed').checked = false;
}

// Update signature preview
function updateSignature() {
    const [name, position, institution, region, email, phone] =
        formFields.map(id => escapeHtml(id === 'email' ? fullEmail() : byId(id).value.trim()));

    const preview = byId('signaturePreview');
    const actions = byId('signatureActions');

    if (!name && !position && !institution && !region && !email && !phone) {
        preview.innerHTML = `
            <div class="signature-placeholder">
                <p>Fill out the form to see your signature preview</p>
            </div>
        `;
        actions.style.display = 'none';
        byId('signature-html').value = '';
        return;
    }

    const camp = { ...defaults, ...campData[institution] };
    const separator = ' <span style="color:#bbb;font-family:\'Gotham Book\',Georgia,serif;font-size:11px;margin:0;padding:0;line-height:1;">|</span> ';

    // Build text content with proper line breaks
    const textContent = [];
    if (name) textContent.push(`<span style="font-size:13px;font-weight:bold;color:#222;margin:0;padding:0;line-height:1.2;font-family:'Gotham Book',Georgia,serif;">${name}</span>`);
    if (position) textContent.push(`<span style="font-size:11px;color:#222;margin:0;padding:0;line-height:1.2;font-family:'Gotham Book',Georgia,serif;">${position}</span>`);
    if (camp.name) textContent.push(`<span style="font-size:11px;color:#222;margin:0;padding:0;line-height:1.2;font-family:'Gotham Book',Georgia,serif;">${camp.name}</span>`);
    const organization = ['Jubilee Monuments Corp.', region].filter(Boolean).join(separator);
    textContent.push(`<span style="font-size:11px;color:#222;margin:0;padding:0;line-height:1.2;font-family:'Gotham Book',Georgia,serif;">${organization}</span>`);

    // Contact line
    const contactParts = [];
    if (email) contactParts.push(`<a href="mailto:${email}" style="color:#0366d6;text-decoration:underline;font-size:11px;margin:0;padding:0;line-height:1.2;font-family:'Gotham Book',Georgia,serif;">${email}</a>`);
    if (phone) contactParts.push(`<span style="color:#222;font-size:11px;margin:0;padding:0;line-height:1.2;font-family:'Gotham Book',Georgia,serif;">${phone}</span>`);
    if (contactParts.length > 0) {
        textContent.push(`<br style="margin:0;padding:0;"><span style="margin:0;padding:0;line-height:1.2;">${contactParts.join(separator)}</span>`);
    }

    // Linked icons under the logo
    const socialIcons = [
        ['linkedin', 'LinkedIn', '0 4px 0 0'],
        ['instagram', 'Instagram', '0 4px 0 0'],
        ['website', 'Website', '0']
    ].map(([key, label, margin]) => `
        <a href="${camp[key]}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin:${margin};padding:0;text-decoration:none;">
            <img src="${imageUrl(icons[key])}" alt="${label}" width="16" height="16" style="width:16px;height:16px;display:block;border:0;margin:0;padding:0;">
        </a>`).join('') + '\n    ';

    const signatureHTML = `<!--[if mso]>
<table border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse;mso-table-lspace:0pt;mso-table-rspace:0pt;margin:0;padding:0;">
<tr>
<td style="padding:0;margin:0;">
<![endif]-->
<style type="text/css">
/* Apple Mail specific fixes */
@media screen and (-webkit-min-device-pixel-ratio:0) {
  table[role="presentation"] {
    table-layout: fixed !important;
    border-collapse: collapse !important;
  }
  table[role="presentation"] td {
    display: table-cell !important;
    background-color: transparent !important;
    background: transparent !important;
  }
}
</style>
<table border="0" cellpadding="0" cellspacing="0" role="presentation" style="font-family:'Gotham Book',Georgia,serif;font-size:11px;color:#222;border-collapse:collapse;border-spacing:0;mso-table-lspace:0pt;mso-table-rspace:0pt;margin:0;padding:0;line-height:1;background:transparent;background-color:transparent;">
  <tr style="margin:0;padding:0;background:transparent;background-color:transparent;">
    <td width="95" style="width:95px;vertical-align:top;text-align:center;border-right:2px solid #ccc;padding:0 6px 0 0;margin:0;mso-padding-alt:0 6px 0 0;">
                    <img src="${imageUrl(camp.logo)}" alt="JMC Logo" width="95" height="auto" style="width:95px;max-width:95px;height:auto;display:block;border:0;margin:0 auto 2px auto;padding:0;">
       <span style="margin:0;padding:0;line-height:1.2;">${socialIcons}</span>
    </td>
    <td width="6" style="width:6px;margin:0;padding:0;font-size:1px;line-height:1;">&nbsp;</td>
    <td style="vertical-align:middle;text-align:left;font-family:'Gotham Book',Georgia,serif;margin:0;padding:0;">
      <div style="font-family:'Gotham Book',Georgia,serif;font-size:11px;line-height:1.2;margin:0;padding:0;">
        ${textContent.join('<br style="margin:0;padding:0;">')}
      </div>
    </td>
  </tr>
</table>
<!--[if mso]>
</td>
</tr>
</table>
<![endif]-->`;

    preview.innerHTML = signatureHTML;
    // The preview is always live, but the signature can only be copied once complete.
    const complete = isComplete();
    preview.classList.toggle('incomplete', !complete);
    if (complete && byId('copy-result').classList.contains('error')) showStatus('', false);
    byId('signature-html').value = complete ? signatureHTML : '';
    actions.style.display = 'block';
}

// Copy signature to clipboard. Copying the rendered preview, rather than the raw
// HTML, is what pastes reliably into Gmail, Outlook, and Apple Mail.
function copySignaturePreview() {
    if (!isComplete()) {
        showStatus('Please fix the highlighted field first', true);
        byId('signatureForm').reportValidity(); // points to the first field to fix
        return;
    }
    const range = document.createRange();
    range.selectNodeContents(byId('signaturePreview'));
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    let successful = false;
    try {
        successful = document.execCommand('copy');
    } catch (err) {
        console.error('Copy failed:', err);
    }
    sel.removeAllRanges();
    showStatus(successful ? 'Copied!' : 'Copy failed', !successful);
}

// Setup steps for each email client
const instructions = {
    "Gmail": "<b>Gmail:</b> Copy the signature below, go to <b>Settings → See all settings → Signature</b>, and paste it.",
    "Outlook": "<b>Outlook:</b> Copy the signature below, go to <b>File → Options → Mail → Signatures</b>, and paste it. For best results, paste as 'Keep Source Formatting'.",
    "Apple Mail": "<b>Apple Mail:</b> Copy the signature below, open <b>Preferences → Signatures</b>, and paste it.<br><br><b>Setup tip:</b> <b>Chrome browser</b> works most reliably for copying. <b>Important:</b> Uncheck 'Always match my default message font' before pasting.<br><br><b>Don't worry if images appear as empty boxes</b> in the signature preview - they will display correctly when you compose emails.<br><br>After pasting the signature in the settings box, <b>if your signature layout looks wrong</b> (vertically stacked instead of side-by-side), immediately press <b>Cmd+Z (undo)</b> in the signature settings box. This fixes Apple Mail's auto-formatting and restores the correct layout.",
    "Other": "<b>Other Email Clients:</b> Copy the signature below using the <b>Copy Signature</b> button, then paste it into your email client's signature settings. Most email clients have signature options in <b>Settings</b> or <b>Preferences</b>."
};

function updateInstructions() {
    const client = byId('emailclient').value;
    byId('instructions').innerHTML = instructions[client];
    byId('outlook-notice').style.display = client === 'Outlook' ? 'block' : 'none';
}

// This file loads with `defer`, so the page is ready by the time it runs.
// Phone and email are filled in first, then the signature is built from them.
byId('phone').addEventListener('input', event => maskPhone(event.target));
byId('name').addEventListener('input', fillEmail);
byId('email').addEventListener('input', cleanEmail);
byId('emailConfirmed').addEventListener('change', updateSignature);
formFields.forEach(id => byId(id).addEventListener('input', updateSignature));
byId('copySignature').addEventListener('click', copySignaturePreview);
// Pressing Enter in a field should not reload the page and clear the form.
byId('signatureForm').addEventListener('submit', event => event.preventDefault());
byId('emailclient').addEventListener('change', updateInstructions);

// Opened from a computer instead of the website, the images would be local
// files that email recipients cannot see.
byId('local-file-notice').hidden = location.protocol !== 'file:';

function refresh() {
    updateSignature();
    updateInstructions();
}

suggestedEmail = suggestEmail(byId('name').value);
refresh();
// Run again for form values the browser restores on reload or Back.
window.addEventListener('pageshow', refresh);
