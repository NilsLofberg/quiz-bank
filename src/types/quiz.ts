export type OpenEndedQuestion = {
  type: 'OpenEndedQuestion';
  text: string;
  exampleAnswer: string;
}

export type ClosedEndedQuestionOption = {
  answer: string;
  isCorrect: boolean;
};

export type ClosedEndedQuestion = {
  type: 'ClosedEndedQuestion';
  text: string;
  options: ClosedEndedQuestionOption[];
};

export type Question = OpenEndedQuestion | ClosedEndedQuestion;

export type Quiz = {
  id: string;
  name: string;
  description: string;
  questions: Question[];
}
