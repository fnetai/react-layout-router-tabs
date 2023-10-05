import React from 'react';
import Paper from '@mui/material/Paper';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

import { HashRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';

function RouteredTab({ children }) {
    return <>{children}</>;
}

function RouteredTabs({ children }) {
    const location = useLocation();
    const navigate = useNavigate();

    React.useEffect(() => {
        if (location.pathname === '/') {
            navigate(children[0].props.path);
        }
    }, [location, navigate, children]);

    return (
        <React.Fragment>
            <Paper sx={{ flexGrow: 1 }}>
                <Tabs value={location.pathname} indicatorColor="primary" textColor="primary" centered>
                    {React.Children.map(children, (child) => (
                        <Tab
                            label={child.props.path.substring(1)}
                            value={child.props.path}
                            component={Link}
                            to={child.props.path}
                        />
                    ))}
                </Tabs>
            </Paper>
            <Routes>
                {React.Children.map(children, (child) => (
                    <Route path={child.props.path} element={child} />
                ))}
            </Routes>
        </React.Fragment>
    );
}

function RouterContainer(props) {
    return (
        <Router>
            <RouteredTabs {...props} />
        </Router>
    );
}

export { RouterContainer as RouteredTabs, RouteredTab };
export default null;