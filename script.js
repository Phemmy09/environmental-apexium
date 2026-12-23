(function () {
  'use strict';

  const WHATSAPP_NUMBER = '2348145349114';

  // Footer Year
  const yearEl = document.getElementById('yearNow');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isHidden = mobileNav.hasAttribute('hidden');
      if (isHidden) {
        mobileNav.removeAttribute('hidden');
        menuToggle.setAttribute('aria-expanded', 'true');
      } else {
        mobileNav.setAttribute('hidden', '');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.setAttribute('hidden', '');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Brutal Reality Check Diagnostic
  const diagContainer = document.getElementById('diagnosticChecks');
  const diagLevel = document.getElementById('diagLevel');
  const diagText = document.getElementById('diagText');
  const diagActionBtn = document.getElementById('diagActionBtn');
  const caseDetailsField = document.getElementById('caseDetails');

  let selectedDiagnostics = [];

  function updateDiagnostic() {
    if (!diagContainer || !diagLevel || !diagText) return;
    const checked = Array.from(diagContainer.querySelectorAll('input[type="checkbox"]:checked'));
    selectedDiagnostics = checked.map((input) => input.value);
    const count = selectedDiagnostics.length;

    if (count === 0) {
      diagLevel.textContent = 'SELECT SYMPTOMS ABOVE';
      diagText.textContent =
        'Check any boxes that match your current battle. Every week you delay, a single surviving female can lay up to 5 eggs a day.';
    } else if (count <= 2) {
      diagLevel.textContent = 'VERDICT: ACTIVE BREEDING CYCLE — ACT BEFORE IT SPREADS';
      diagText.textContent =
        'You are likely catching an early-to-mid colony. Do NOT use random sprays right now—repellents will scatter them into your walls and double the cost of fixing it. A targeted USA-model intervention can end this cleanly.';
    } else if (count <= 4) {
      diagLevel.textContent = 'VERDICT: ENTRENCHED & CHEMICAL-RESISTANT INFESTATION';
      diagText.textContent =
        'Standard sprays have already failed or driven the colony deeper into joints and cracks. You need thermal shock (>50°C), silica desiccant barriers, bed isolation, and 3-month active follow-ups—not another cheap fumigator.';
    } else {
      diagLevel.textContent = 'VERDICT: SEVERE MULTI-ZONE COLONIZATION — STOP DIY IMMEDIATELY';
      diagText.textContent =
        'Stop buying chemicals and stop throwing away furniture. The colony is established across harborages and multiplying in waves. Book a forensic Apexium inspection immediately so we give you a sincere full-eradication plan.';
    }
  }

  if (diagContainer) {
    diagContainer.addEventListener('change', updateDiagnostic);
  }

  if (diagActionBtn && caseDetailsField) {
    diagActionBtn.addEventListener('click', () => {
      if (selectedDiagnostics.length > 0) {
        const prefix = 'Reality Check Findings:\n- ' + selectedDiagnostics.join('\n- ');
        if (!caseDetailsField.value.includes('Reality Check Findings:')) {
          caseDetailsField.value = caseDetailsField.value
            ? caseDetailsField.value.trim() + '\n\n' + prefix
            : prefix;
        }
      }
    });
  }

  // Show Interstate Transport Notice when Outside Ondo & Lagos is selected
  const locationSelect = document.getElementById('locationZone');
  const transportAlert = document.getElementById('transportAlert');

  function toggleTransportAlert() {
    if (!locationSelect || !transportAlert) return;
    if (locationSelect.value.toLowerCase().includes('outside')) {
      transportAlert.removeAttribute('hidden');
    } else {
      transportAlert.setAttribute('hidden', '');
    }
  }

  if (locationSelect) {
    locationSelect.addEventListener('change', toggleTransportAlert);
    toggleTransportAlert();
  }

  // Direct-to-WhatsApp Form Submission
  const form = document.getElementById('whatsappForm');
  const formError = document.getElementById('formError');
  const formSuccess = document.getElementById('formSuccess');
  const manualWaLink = document.getElementById('manualWaLink');
  const copyBriefBtn = document.getElementById('copyBriefBtn');

  let lastMessageText = '';

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const clientName = (document.getElementById('clientName')?.value || '').trim();
      const clientPhone = (document.getElementById('clientPhone')?.value || '').trim();
      const serviceType = (document.getElementById('serviceType')?.value || '').trim();
      const locationZone = (document.getElementById('locationZone')?.value || '').trim();
      const exactArea = (document.getElementById('exactArea')?.value || '').trim();
      const propertySize = (document.getElementById('propertySize')?.value || '').trim();
      const infestationDuration = (document.getElementById('infestationDuration')?.value || '').trim();
      const caseDetails = (document.getElementById('caseDetails')?.value || '').trim();

      if (!clientName || !clientPhone || !exactArea) {
        if (formError) {
          formError.textContent = 'Please enter your Name, Phone Number, and Exact Area/City so our specialist can give you an accurate response.';
          formError.removeAttribute('hidden');
        }
        return;
      }

      if (formError) {
        formError.setAttribute('hidden', '');
      }

      const lines = [
        '*NEW SERVICE REQUEST — APEXIUM ENVIRONMENTAL GROUP*',
        '----------------------------------------',
        `*Name:* ${clientName}`,
        `*Phone:* ${clientPhone}`,
        `*Service Needed:* ${serviceType}`,
        `*Location Hub:* ${locationZone}`,
        `*Exact Area / City:* ${exactArea}`,
        `*Property Size:* ${propertySize}`,
        `*Duration / History:* ${infestationDuration}`,
      ];

      if (caseDetails) {
        lines.push(`*Honest Details / What I've Tried:*\n${caseDetails}`);
      } else if (selectedDiagnostics.length > 0) {
        lines.push(`*Reality Check Findings:*\n- ${selectedDiagnostics.join('\n- ')}`);
      }

      lines.push('----------------------------------------');
      lines.push('Sent from apexium website — ready for a sincere assessment.');

      lastMessageText = lines.join('\n');
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lastMessageText)}`;

      if (manualWaLink) {
        manualWaLink.href = waUrl;
      }
      if (formSuccess) {
        formSuccess.removeAttribute('hidden');
      }

      // Open WhatsApp immediately in a new tab (fallback to same tab if blocked)
      const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');
      if (!popup) {
        window.location.href = waUrl;
      }
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      if (!lastMessageText) return;
      try {
        await navigator.clipboard.writeText(lastMessageText);
        const originalText = copyBriefBtn.textContent;
        copyBriefBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBriefBtn.textContent = originalText;
        }, 2000);
      } catch (_) {
        copyBriefBtn.textContent = 'Select link above';
      }
    });
  }
})();
