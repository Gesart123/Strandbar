export const load = async ({ locals }) => {
  const user = locals.user || null;

  const site = {
    name: "Beach Bar",
    description: "Enjoy fresh drinks and snacks at the beach",
  };

  return {
    user,
    site
  };
};
