'use client';

import React from 'react';
import { Responsive, WidthProvider } from 'react-grid-layout';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WidgetRenderer from '@/components/dashboard/WidgetRenderer';
import WidgetSidebar from '@/components/layout/WidgetSidebar';
import { useDashboard } from '@/hooks/useDashboard';
import { getResponsiveLayouts, gridConfig } from '@/config/gridLayouts';
import { mockSensorData, mockWeatherData, mockCropStatus, mockAlerts } from '@/data/mockData';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const ResponsiveGridLayout = WidthProvider(Responsive);

export default function Dashboard() {
  const {
    currentTime,
    isEditMode,
    isSidebarOpen,
    widgets,
    handleRemoveWidget,
    handleAddWidget,
    handleToggleWidget,
    handleTitleChange,
    handleToggleEditMode,
    handleCloseSidebar,
    onLayoutChange,
    onBreakpointChange
  } = useDashboard();

  const layouts = getResponsiveLayouts(widgets, isEditMode);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className={`transition-all duration-300 ${isSidebarOpen ? 'mr-80 lg:mr-96' : ''} p-2 sm:p-4`}>
        <div className="max-w-7xl mx-auto">
          <Header 
            currentTime={currentTime}
            weatherData={mockWeatherData}
            isEditMode={isEditMode}
            onToggleEditMode={handleToggleEditMode}
          />
          
          <ResponsiveGridLayout
            className="layout"
            layouts={layouts}
            breakpoints={gridConfig.breakpoints}
            cols={gridConfig.cols}
            rowHeight={gridConfig.rowHeight}
            isDraggable={isEditMode}
            isResizable={isEditMode}
            onLayoutChange={onLayoutChange}
            onBreakpointChange={onBreakpointChange}
            margin={gridConfig.margin}
            containerPadding={gridConfig.containerPadding}
            useCSSTransforms={true}
            compactType="vertical"
          >
            {widgets.map(widget => (
              <div key={widget.id.toString()}>
                <WidgetRenderer
                  widget={widget}
                  isEditMode={isEditMode}
                  onRemove={handleRemoveWidget}
                  onTitleChange={handleTitleChange} // Add this prop
                  sensorData={mockSensorData}
                  weatherData={mockWeatherData}
                  cropStatus={mockCropStatus}
                  alerts={mockAlerts}
                />
              </div>
            ))}
          </ResponsiveGridLayout>

          <Footer 
            currentTime={currentTime}
            widgetCount={widgets.length}
          />
        </div>
      </div>

      {/* Widget Management Sidebar */}
      <WidgetSidebar
        isOpen={isSidebarOpen}
        onClose={handleCloseSidebar}
        widgets={widgets}
        onAddWidget={handleAddWidget}
        onRemoveWidget={handleRemoveWidget}
        onToggleWidget={handleToggleWidget}
      />
    </div>
  );
}