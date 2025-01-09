# @flownet/react-layout-routered-tabs Developer Guide

## Overview

The `@flownet/react-layout-routered-tabs` library simplifies the creation of tabbed navigation within a React application utilizing the React Router. With its focus on ease-of-use, you can implement dynamic and navigable tabs that reflect changes in the URL hash, providing a seamless user experience. Notably, it integrates well with Material-UI components to offer visually appealing interfaces.

## Installation

You can install the library using either npm or yarn:

```bash
npm install @flownet/react-layout-routered-tabs
```

or

```bash
yarn add @flownet/react-layout-routered-tabs
```

## Usage

Here's how you can incorporate `@flownet/react-layout-routered-tabs` into your React project:

1. **Import the Components**: Start by importing the necessary components from the library.
2. **Define Your Routes**: Use `RouterTab` to define each tab and its route.
3. **Render Tabs**: Use `RouterTabs` to encapsulate the tab navigation and content rendering.

### Example

Below is an example to illustrate setting up a basic tabbed interface:

```jsx
import React from 'react';
import { RouterTabs, RouterTab } from '@flownet/react-layout-routered-tabs';

function App() {
  return (
    <RouterTabs>
      <RouterTab path="/home" title="Home">
        <div>Welcome to the Home Page!</div>
      </RouterTab>
      <RouterTab path="/about" title="About">
        <div>About Us</div>
      </RouterTab>
      <RouterTab path="/contact" title="Contact">
        <div>Contact Information</div>
      </RouterTab>
    </RouterTabs>
  );
}

export default App;
```

## Examples

- **Single Page with Tabs**:
  ```jsx
  import React from 'react';
  import { RouterTabs, RouterTab } from '@flownet/react-layout-routered-tabs';

  function Dashboard() {
    return (
      <RouterTabs>
        <RouterTab path="/overview" title="Overview">
          <div>Overview Content</div>
        </RouterTab>
        <RouterTab path="/reports" title="Reports">
          <div>Reports Content</div>
        </RouterTab>
      </RouterTabs>
    );
  }

  export default Dashboard;
  ```

- **Dynamic Tab Navigation**: 
  ```jsx
  // Using the same import as above.
  
  function AdminPanel() {
    return (
      <RouterTabs>
        <RouterTab path="/users" title="Users">
          <div>User management</div>
        </RouterTab>
        <RouterTab path="/settings" title="Settings">
          <div>Settings panel</div>
        </RouterTab>
      </RouterTabs>
    );
  }

  export default AdminPanel;
  ```

## Acknowledgement

This library may internally use Material-UI components for styling, and React Router for managing tabbed navigation. However, you only need to concern yourself with installing `@flownet/react-layout-routered-tabs`. These dependencies will be handled automatically.