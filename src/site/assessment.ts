export type Answers = Record<string, string>

export const categories = ['Boiler installation', 'Boiler repair', 'Boiler servicing', 'Bathroom installation', 'Plumbing problem', 'Central heating', 'Emergency plumbing', 'Something else']

export function buildAssessment(answers: Answers) {
  const service = answers.service || 'Home service enquiry'
  const details = answers.details || answers.problem || answers.boilerNeed || answers.bathroomNeed || ''
  const urgent = service === 'Emergency plumbing'
  const likely = service.toLowerCase().includes('boiler') ? 'A qualified engineer can check the appliance, system compatibility and any installation requirements.'
    : service.toLowerCase().includes('bathroom') ? 'A site visit can help confirm the scope, layout, plumbing changes and finish requirements.'
      : service.toLowerCase().includes('plumbing') || service.toLowerCase().includes('emergency') ? 'A plumber can assess the affected pipework or fitting and identify a suitable repair.'
        : 'A professional assessment can confirm the work needed and the right next step.'
  return {
    service,
    summary: details ? `You told us: “${details}”` : 'You have not added a description yet.',
    recommendation: urgent ? 'Please call the team now for urgent guidance. This online enquiry should not delay help.' : likely,
    next: urgent ? 'Call the placeholder emergency line below and explain whether water is still escaping.' : 'The team can review your enquiry, ask any follow-up questions and arrange an inspection if needed.',
    needs: [!answers.postcode && 'Your UK postcode', !answers.property && 'Your property type', !answers.details && 'A short description of the work'].filter(Boolean) as string[],
  }
}
