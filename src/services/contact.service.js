export const submitContactForm = async () => {
  // Demo contact form handler
  await new Promise((r) => setTimeout(r, 1000))
  return { success: true, message: 'Thank you for contacting us! We will get back to you soon.' }
}

export const contactService = { submitContactForm }
