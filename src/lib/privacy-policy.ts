type PrivacyPolicy = {
  updated: string;
  displayDate: string;
  sections: readonly { heading: string; paragraphs: readonly string[] }[];
};

// Replace null with the approved text and dates when the policy is authorised for publication.
function publication(policy: PrivacyPolicy | null): PrivacyPolicy | null {
  return policy;
}

export const privacyPolicy = publication(null);
