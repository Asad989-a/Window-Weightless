import { NextResponse } from "next/server"

export async function GET() {
  const questions = [
    {
      id: "q1",
      question: "What environment simulates microgravity for EVA training on Earth?",
      options: ["Wind tunnel", "Neutral Buoyancy Lab", "Desert field", "Cryo chamber"],
      answer: "Neutral Buoyancy Lab",
    },
    {
      id: "q2",
      question: "Which module offers panoramic Earth views aboard the ISS?",
      options: ["Destiny", "Columbus", "Cupola", "Zarya"],
      answer: "Cupola",
    },
    {
      id: "q3",
      question: "For EVA, which is most critical to maintain?",
      options: ["High heart rate", "Neutral buoyancy", "Heavy tools", "Fast breathing"],
      answer: "Neutral buoyancy",
    },
  ]
  return NextResponse.json(questions.map(({ answer, ...rest }) => rest))
}
