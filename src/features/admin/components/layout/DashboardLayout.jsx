import { Outlet } from "react-router-dom";

import CardEntity from "@/components/common/CardEntity";
import OffCanvasSidebar from "@/components/common/OffCanvasSidebar";
import SidebarDashboard from "@/features/admin/components/SidebarDashboard";
import { PageLayout } from "@/components/layout/PageLayout";
import OffCanvasToggle from "@/components/common/OffCanvasToggle";

function DashboardLayout({ children }) {

    return (
            <PageLayout>
                <PageLayout.Card>
                    <CardEntity 
                        offCanvas={true}
                        className={'d-flex'}
                        to={"#"}
                        title={"Dashboard"}
                        ico={"bi-gear"} 
                        description={"admin"} 
                        variant={"primary"} 
                    />
                    <OffCanvasToggle/>
                </PageLayout.Card>
                <PageLayout.Sidebar>
                    <SidebarDashboard/>
                </PageLayout.Sidebar>    
                <PageLayout.Main>
                    {children ? children : <Outlet />}
                </PageLayout.Main>   
                <PageLayout.Toolkit>
                    <OffCanvasSidebar title={"Panel"} >
                        <SidebarDashboard />
                    </OffCanvasSidebar>
                </PageLayout.Toolkit>

            </PageLayout>           
    )
}

export default DashboardLayout;