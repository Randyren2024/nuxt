type DataLayer = Array<Record<string, unknown>>

function dataLayer(): DataLayer | null {
  if (!import.meta.client) return null
  const w = window as unknown as { dataLayer?: DataLayer }
  if (!Array.isArray(w.dataLayer)) w.dataLayer = []
  return w.dataLayer
}

function push(payload: Record<string, unknown>) {
  dataLayer()?.push(payload)
}

export function useAnalytics() {
  return {
    track(payload: Record<string, unknown>) {
      push(payload)
    },
    contactFormSubmission(formType: string, formName = 'quote_form') {
      push({ event: 'contact_form_submission', form_type: formType, form_name: formName })
    },
    emailClick() {
      push({ event: 'email_click' })
    },
    whatsappChatInitiated() {
      push({ event: 'whatsapp_chat_initiated' })
    },
    addToCart(items: unknown[]) {
      push({ event: 'add_to_cart', items })
    },
    beginCheckout(items: unknown[]) {
      push({ event: 'begin_checkout', items })
    },
    purchase(transactionId: string, value: number, items: unknown[]) {
      push({ event: 'purchase', transaction_id: transactionId, value, items })
    }
  }
}