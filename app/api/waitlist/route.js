const AREAS = [
  "Bergen County",
  "Morris County",
  "Sussex County",
  "Other nearby area",
];

const INTERESTS = [
  "",
  "Medical appointments",
  "Groceries and errands",
  "Companionship at home",
  "Regular check-ins",
  "Everyday tasks",
  "Social outings",
  "A mix of services",
  "Not sure yet",
];

const FREQUENCIES = [
  "",
  "Occasionally",
  "Once or twice a month",
  "Once a week",
  "Multiple times a week",
  "Not sure yet",
];

export async function POST(request) {
  try {
    const body = await request.json();

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const area = body.area;
    const interest = body.interest || "";
    const frequency = body.frequency || "";

    const validEmail =
      email.length <= 254 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (
      !validEmail ||
      !AREAS.includes(area) ||
      !INTERESTS.includes(interest) ||
      !FREQUENCIES.includes(frequency) ||
      body.consent !== true
    ) {
      return Response.json(
        { error: "Please check your information and try again." },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SECRET_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.error("Supabase environment variables are missing.");

      return Response.json(
        { error: "The waitlist is not ready yet. Please try again later." },
        { status: 503 }
      );
    }

    const response = await fetch(
      `${supabaseUrl}/rest/v1/waitlist?on_conflict=email`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: "resolution=ignore-duplicates,return=minimal",
        },
        body: JSON.stringify({
          email,
          area,
          interest: interest || null,
          frequency: frequency || null,
        }),
      }
    );

    if (!response.ok) {
      console.error("Unable to save waitlist signup:", response.status);

      return Response.json(
        { error: "We couldn't save your response. Please try again later." },
        { status: 500 }
      );
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Waitlist request failed:", error);

    return Response.json(
      { error: "We couldn't save your response. Please try again later." },
      { status: 500 }
    );
  }
}
