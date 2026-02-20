import { tokenLoader } from "./loders";
import Login from "../Pages/Login/Login";
import ContentSection from "../components/common/ContentSection/ContentSection";
import MainPage from "../Pages/MainPage/MainPage";
import NotFound from "../Pages/NotFound/NotFound";
import AppSelectorPage from "../Pages/AppSelector/AppSelector";
import { routes } from "./routes";
import EmptyChatbotWindow from "../components/chatbot-feature/EmptyChatbotWindow/EmptyChatbotWindow";
import EmptyChatWindow from "../components/chat-feature/EmptyChatWindow/EmptyChatWindow";
import EmptyTestcodeWindow from "../components/testcode-feature/EmptyTestcodeWindow/EmptyTestcodeWindow";
import EmptyResumeWindow from "../components/resume-feature/EmptyResumeWindow/EmptyResumeWindow";
import EmptyInterviewWindow from "../components/interview-feature/EmptyInterviewWindow/EmptyInterviewWindow";
import withAdminAccess from "../libs/withAdminAccess";
import ArtificialIntelligence from "../components/Settings/AI/ArtificialIntelligence";
import Licenses from "../components/Settings/License/Licenses/Licenses";
import UserAnalytics from "../components/Settings/UserAnalytics/UserAnalytics";
import General from "../components/Settings/General/General";
import ErrorBoundary from "../components/common/ErrorBoundary/ErrorBoundary";
import { Navigate } from "react-router-dom";
import SettingsPage from "../Pages/Settings/Settings";
import UsersPage from "../Pages/Users/Users";
import SwaggerApiSpec from "../components/Features/SwaggerApiSpec/SwaggerApiSpec";

import ProjectListingPage from "../components/ProjectListingPage/ProjectListingPage";
import ProjectDetails from "../components/ProjectDetails/ProjectDetails";
import EmptyUserStoryWindow from "../components/userStory-feature/EmptyUserStoryWindow/EmptyUserStoryWindow";
import ProjectDetailsPage from "../Pages/ProjectDetailPage/ProjectDetailsPage";

const SettingsPageWithAdminAccess = withAdminAccess(SettingsPage);
const UsersPageWithAdminAccess = withAdminAccess(UsersPage);

const routerConfig = {
  common_routes: [
    {
      path: "/",
      loader: tokenLoader,
      element: <MainPage />,
      children: [],
    },
    { path: "/login", element: <Login /> },
    {
      path: "/settings",
      loader: tokenLoader,
      element: <SettingsPageWithAdminAccess />,
      children: [
        {
          index: true,
          element: <Navigate to="general" replace />, // Redirect to /settings/general
        },
        {
          path: "general",
          element: (
            <ErrorBoundary>
              <General />
            </ErrorBoundary>
          ),
        }, // General settings route
        { path: "licenses", element: <Licenses /> }, // Licenses route
        { path: "user-analytics", element: <UserAnalytics /> }, // User Analytics route
        {
          path: "artificial-intelligence",
          element: <ArtificialIntelligence />,
        }, // AI settings route
      ],
    },
    {
      path: "/users",
      loader: tokenLoader,
      element: <UsersPageWithAdminAccess />,
    },
    {
      path: "/projects/:id", // Dynamic route for project details
      loader: tokenLoader,
      element: <ProjectDetails />, // Use the wrapper to pass id as a prop
    },
    { path: "/*", element: <NotFound /> },
  ],
  app_selection_route: [
    {
      path: "/app",
      loader: tokenLoader,
      element: <AppSelectorPage />,
      children: [
        {
          path: "projects", // Nested path for 'projects'
          loader: tokenLoader,
          element: <ProjectListingPage />,
          children: [
            {
              path: ":id", // Dynamic path to handle specific project ID
              loader: tokenLoader,
              element: <ProjectDetails />, // ProjectDetailsWrapper will receive the ID from the URL
            },
          ],
        },
        {
          path: "my-projects", // Nested path for 'my-projects'
          loader: tokenLoader,
          element: <ProjectListingPage />,
          children: [
            {
              path: ":id", // Dynamic path to handle specific project ID
              loader: tokenLoader,
              element: <ProjectDetailsPage />, // ProjectDetailsWrapper will receive the ID from the URL
            },
          ],
        },
      ],
    },
  ],
  testcase_gen_child_routes: [
    {
      path: routes.TESTCASE_GENERATION.NEW_CHAT,
      loader: tokenLoader,
      element: <EmptyChatWindow />,
    },
    {
      path: routes.TESTCASE_GENERATION.CONVERSATION,
      loader: tokenLoader,
      element: <ContentSection />,
    },
    {
      path: routes.TESTCASE_GENERATION.NEW_SWAGGER_CHAT,
      loader: tokenLoader,
      element: <SwaggerApiSpec />,
    },
    {
      path: routes.TESTCASE_GENERATION.SWAGGER_CONVERSATION,
      loader: tokenLoader,
      element: <SwaggerApiSpec />,
    },
  ],
  chatbot_child_routes: [
    {
      path: routes.CHATBOT.NEW_CHAT,
      loader: tokenLoader,
      element: <EmptyChatbotWindow />,
    },
    {
      path: routes.CHATBOT.CONVERSATION,
      loader: tokenLoader,
      element: <ContentSection />,
    },
  ],
  testcode_gen_child_routes: [
    {
      path: routes.TESTCODE_GENERATION.NEW_CHAT,
      loader: tokenLoader,
      element: <EmptyTestcodeWindow />,
    },
    {
      path: routes.TESTCODE_GENERATION.CONVERSATION,
      loader: tokenLoader,
      element: <ContentSection />,
    },
  ],
  resume_rating_child_routes: [
    {
      path: routes.RESUME_RATING.NEW_CHAT,
      loader: tokenLoader,
      element: <EmptyResumeWindow />,
    },
    {
      path: routes.RESUME_RATING.CONVERSATION,
      loader: tokenLoader,
      element: <ContentSection />,
    },
  ],
  interview_question_child_routes: [
    {
      path: routes.INTERVIEW_QUESTION.NEW_CHAT,
      loader: tokenLoader,
      element: <EmptyInterviewWindow />,
    },
    {
      path: routes.INTERVIEW_QUESTION.CONVERSATION,
      loader: tokenLoader,
      element: <ContentSection />,
    },
  ],
  user_story_child_routes: [
    {
      path: routes.USER_STORY.NEW_CHAT,
      loader: tokenLoader,
      element: <EmptyUserStoryWindow />,
    },
    {
      path: routes.USER_STORY.CONVERSATION,
      loader: tokenLoader,
      element: <ContentSection />,
    },
  ],
};

export default routerConfig;
