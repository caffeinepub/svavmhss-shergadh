import { useMutation, useQuery } from "@tanstack/react-query";
import type { Notice, SchoolInfo, Teacher } from "../backend.d";
import { useActor } from "./useActor";

const SAMPLE_NOTICES: Notice[] = [
  {
    title: "वार्षिक परीक्षा तिथि घोषित",
    content:
      "कक्षा 9-12 की वार्षिक परीक्षाएं 15 मार्च 2026 से प्रारंभ होंगी। सभी विद्यार्थी समय पर उपस्थित रहें।",
    date: BigInt(1742000000000000000),
    category: "परीक्षा",
  },
  {
    title: "नया सत्र प्रवेश प्रारंभ",
    content:
      "सत्र 2026-27 के लिए कक्षा 1 से 12 तक प्रवेश प्रारंभ हो गए हैं। आज ही संपर्क करें।",
    date: BigInt(1740787200000000000),
    category: "प्रवेश",
  },
  {
    title: "वार्षिक उत्सव आयोजन",
    content:
      "विद्यालय का वार्षिक उत्सव 20 फरवरी 2026 को आयोजित किया जाएगा। सभी अभिभावकों को आमंत्रित किया जाता है।",
    date: BigInt(1739995200000000000),
    category: "कार्यक्रम",
  },
  {
    title: "खेल प्रतियोगिता परिणाम",
    content: "जिला स्तरीय खेल प्रतियोगिता में हमारे विद्यालय ने 5 स्वर्ण पदक जीते।",
    date: BigInt(1738800000000000000),
    category: "खेल",
  },
  {
    title: "विशेष कक्षाएं प्रारंभ",
    content:
      "बोर्ड परीक्षा की तैयारी के लिए कक्षा 10 व 12 के लिए विशेष कक्षाएं प्रारंभ की जा रही हैं।",
    date: BigInt(1738000000000000000),
    category: "अध्ययन",
  },
];

const SAMPLE_TEACHERS: Teacher[] = [
  {
    name: "श्री रामप्रसाद शर्मा",
    subject: "गणित",
    qualification: "M.Sc. गणित",
    designation: "वरिष्ठ शिक्षक",
  },
  {
    name: "श्रीमती सुमन पाटीदार",
    subject: "हिंदी",
    qualification: "M.A. हिंदी",
    designation: "शिक्षिका",
  },
  {
    name: "श्री महेश कुमार",
    subject: "विज्ञान",
    qualification: "M.Sc. भौतिकी",
    designation: "शिक्षक",
  },
  {
    name: "श्रीमती गीता देवी",
    subject: "सामाजिक विज्ञान",
    qualification: "M.A. इतिहास",
    designation: "शिक्षिका",
  },
];

export function useGetAllNotices() {
  const { actor, isFetching } = useActor();
  return useQuery<Notice[]>({
    queryKey: ["notices"],
    queryFn: async () => {
      if (!actor) return SAMPLE_NOTICES;
      const notices = await actor.getAllNotices();
      return notices.length > 0 ? notices : SAMPLE_NOTICES;
    },
    enabled: !isFetching,
    placeholderData: SAMPLE_NOTICES,
  });
}

export function useGetAllTeachers() {
  const { actor, isFetching } = useActor();
  return useQuery<Teacher[]>({
    queryKey: ["teachers"],
    queryFn: async () => {
      if (!actor) return SAMPLE_TEACHERS;
      const teachers = await actor.getAllTeachers();
      return teachers.length > 0 ? teachers : SAMPLE_TEACHERS;
    },
    enabled: !isFetching,
    placeholderData: SAMPLE_TEACHERS,
  });
}

export function useGetSchoolInfo() {
  const { actor, isFetching } = useActor();
  return useQuery<SchoolInfo | null>({
    queryKey: ["schoolInfo"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getSchoolInfo();
    },
    enabled: !isFetching,
  });
}

export function useSubmitContactMessage() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      message,
    }: { name: string; email: string; message: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitContactMessage(name, email, message);
    },
  });
}
