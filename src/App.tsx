import React from 'react';
import { FamilyProvider, useFamily } from './context/FamilyContext';
import Header from './components/Header';
import NavigationTabs from './components/NavigationTabs';
import MemberProfileDrawer from './components/Profile/MemberProfileDrawer';

// Tree Views
import ViewSelector from './components/TreeViews/ViewSelector';
import TraditionalTreeView from './components/TreeViews/TraditionalTreeView';
import HorizontalTreeView from './components/TreeViews/HorizontalTreeView';
import VerticalGenerationView from './components/TreeViews/VerticalGenerationView';
import RowListView from './components/TreeViews/RowListView';
import SpecificFamilyView from './components/TreeViews/SpecificFamilyView';
import IndividualRelationshipView from './components/TreeViews/IndividualRelationshipView';
import BranchView from './components/TreeViews/BranchView';
import GenerationView from './components/TreeViews/GenerationView';

// Tabs
import HomeTab from './components/Tabs/HomeTab';
import SearchTab from './components/Tabs/SearchTab';
import GalleryTab from './components/Tabs/GalleryTab';
import PropertiesTab from './components/Tabs/PropertiesTab';
import DocumentsTab from './components/Tabs/DocumentsTab';
import ExportTab from './components/Tabs/ExportTab';
import AdminTab from './components/Tabs/AdminTab';

const AppContent: React.FC = () => {
  const { currentTab, currentView } = useFamily();

  const renderTreeView = () => {
    switch (currentView) {
      case 'horizontal':
        return <HorizontalTreeView />;
      case 'vertical':
        return <VerticalGenerationView />;
      case 'row':
        return <RowListView />;
      case 'specific_family':
        return <SpecificFamilyView />;
      case 'individual':
        return <IndividualRelationshipView />;
      case 'branch':
        return <BranchView />;
      case 'generation':
        return <GenerationView />;
      case 'traditional':
      default:
        return <TraditionalTreeView />;
    }
  };

  const renderActiveTab = () => {
    switch (currentTab) {
      case 'tree':
        return (
          <div className="space-y-6">
            <ViewSelector />
            {renderTreeView()}
          </div>
        );
      case 'search':
        return <SearchTab />;
      case 'gallery':
        return <GalleryTab />;
      case 'properties':
        return <PropertiesTab />;
      case 'documents':
        return <DocumentsTab />;
      case 'export':
        return <ExportTab />;
      case 'admin':
        return <AdminTab />;
      case 'home':
      default:
        return <HomeTab />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#1E1D1B] font-sans antialiased">
      {/* Top Bar Header */}
      <Header />

      {/* Primary Tab Navigation */}
      <NavigationTabs />

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {renderActiveTab()}
      </main>

      {/* Member Profile Drawer Modal */}
      <MemberProfileDrawer />

      {/* Footer */}
      <footer className="border-t border-[#E6DFD3] bg-[#FAF8F5] py-8 text-center text-xs text-[#524B42]">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-bold text-[#1E1D1B]">
            মিয়া বাড়ি পরিবার নিবন্ধ ও বংশলতিকা রেকর্ড (Miah Bari Ancestral Registry & Heritage)
          </p>
          <p className="text-[11px]">
            গড়ামারা, সোনাগাজী, ফেনী, বাংলাদেশ • Preserving Family Lineage Since Generation 1
          </p>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <FamilyProvider>
      <AppContent />
    </FamilyProvider>
  );
}
