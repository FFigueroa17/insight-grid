import type { AnalysisResponse } from '@/features/dashboard/lib/validations';
import { StepLoading } from '@/features/steps/components/step-loading';
import { StepMain } from '@/features/steps/components/step-main';
import { StepResults } from '@/features/steps/components/step-results';
import { StepsError } from '@/features/steps/components/steps-error';
import { AnimatePresence, motion } from 'motion/react';
import {
  createContext,
  use,
  useMemo,
  useReducer,
  type Dispatch,
} from 'react';

type AnalysisResult = AnalysisResponse | null;

type StepStatus = 'main' | 'loading' | 'results' | 'error';

type StepState = {
  status: StepStatus;
  file: File | null;
  payload: AnalysisResult;
  errorMessage: string | null;
  startedAt: number | null;
};

type Action =
  | { type: 'SET_FILE'; file: File | null }
  | { type: 'START_ANALYSIS' }
  | { type: 'ANALYSIS_SUCCESS'; payload: AnalysisResult }
  | { type: 'ANALYSIS_ERROR'; message: string }
  | { type: 'RESET' };

type StepsContextValue = {
  state: StepState;
  dispatch: Dispatch<Action>;
};

const StepsContext = createContext<StepsContextValue | null>(null);

const initialState: StepState = {
  status: 'main',
  file: null,
  payload: null,
  errorMessage: null,
  startedAt: null,
};

const reducer = (state: StepState, action: Action): StepState => {
  switch (action.type) {
    case 'SET_FILE':
      return { ...state, file: action.file };
    case 'START_ANALYSIS':
      return {
        ...state,
        status: 'loading',
        errorMessage: null,
        startedAt: Date.now(),
      };
    case 'ANALYSIS_SUCCESS':
      return {
        ...state,
        status: 'results',
        payload: action.payload,
        errorMessage: null,
        startedAt: null,
      };
    case 'ANALYSIS_ERROR':
      return {
        ...state,
        status: 'error',
        errorMessage: action.message,
        startedAt: null,
      };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};

const StepContent = ({ state }: { state: StepState }) => {
  switch (state.status) {
    case 'loading':
      return <StepLoading />;
    case 'results':
      return <StepResults />;
    case 'error':
      return <StepsError />;
    case 'main':
    default:
      return <StepMain />;
  }
};

const StepsShell = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => ({ state, dispatch }), [state]);

  return (
    <StepsContext value={value}>
      <div className="my-8 flex w-full flex-1 flex-col items-center justify-center border-y px-6 py-8 sm:my-16 sm:p-16">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={state.status}
            className="flex flex-1 self-stretch"
            initial={{
              opacity: 0,
              transform: 'translateY(12px)',
              filter: 'blur(4px)',
            }}
            animate={{
              opacity: 1,
              transform: 'translateY(0px)',
              filter: 'blur(0px)',
            }}
            exit={{
              opacity: 0,
              transform: 'translateY(-12px)',
              filter: 'blur(4px)',
            }}
            transition={{
              duration: 0.24,
              ease: [0.215, 0.61, 0.355, 1],
            }}
          >
            <StepContent state={state} />
          </motion.div>
        </AnimatePresence>
      </div>
    </StepsContext>
  );
};

const useSteps = () => {
  const context = use(StepsContext);
  if (!context) {
    throw new Error('useSteps must be used within StepsShell');
  }
  return context;
};

// eslint-disable-next-line react-refresh/only-export-components
export { StepsShell, useSteps };
