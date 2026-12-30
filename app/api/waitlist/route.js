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

    const phone =
      typeof body.phone === "string"
        ? body.phone.trim()
        : "";

    const area = body.area;
    const interest = body.interest || "";
    const frequency = body.frequency || "";

    const validEmail =
      email.length <= 254 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (
      !validEmail ||
      phone.length > 25 ||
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

    const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
    const scriptSecret = process.env.GOOGLE_SCRIPT_SECRET;

    if (!scriptUrl || !scriptSecret) {
      console.error("Google Sheets settings are missing.");

      return Response.json(
        { error: "The waitlist is not ready yet. Please try again later." },
        { status: 503 }
      );
    }

    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        secret: scriptSecret,
        email,
        phone,
        area,
        interest,
        frequency,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Google Sheets request failed.");
    }

    const result = await response.json();

    if (!result.success) {
      throw new Error("Google Sheets did not save the response.");
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Waitlist submission failed:", error.message);

    return Response.json(
      { error: "We couldn't save your response. Please try again later." },
      { status: 500 }
    );
  }
}
