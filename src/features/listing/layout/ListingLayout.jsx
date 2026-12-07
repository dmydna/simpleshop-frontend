import { PageLayout } from "@/components/layout/PageLayout";
import ListingActions from "@/features/listing/components/ListingActions";
import ListingFilter from "@/features/listing/components/ListingFilter";
import { useValidParams } from "@/hooks/useValidParams";
import { URL_LISTING_LIST } from "@/utils/links";
import ModalParam from "@common/ModalParam";
import ParamGuard from "@common/ParamGuard";
import ProtectedRouteAdmin from "@common/ProtectedRouteAdmin";
import ListingCardEntity from "@/features/listing/components/ListingCardEntity"
import { Outlet } from 'react-router-dom';
import SearchConfig from "@/features/user/components/SearchConfig";
import SelectParams from "@/features/filters/components/SelectParams";
import MobileModalParam from "@/components/common/MobileModalParam";


export default function ListingLayout({ children }) {


    // -- PARAM VALIDATIONS --

    const VALID_PARAM_MODES = ['view', 'create', 'edit', 'draft', 'edit.draft']
    const VALID_PARAM_STATUS = ['ACTIVE', 'INACTIVE', 'DELETED', 'DRAFT']

    useValidParams({
        id: (val) => val != null, // Solo números
        mode: (val) => VALID_PARAM_MODES.includes(val), // Solo valores permitidos
        status: (val) => VALID_PARAM_STATUS.includes(val),
    }, { redirect_url: URL_LISTING_LIST });

    return (
        <ProtectedRouteAdmin>

            <PageLayout>
                <PageLayout.Card>
                    <ListingCardEntity />
                </PageLayout.Card>

                <PageLayout.Sidebar>

                    <ParamGuard param="id||hash||mode">
                        <ListingActions/>
                    </ParamGuard>
                    <ParamGuard param="id||hash||mode" inverse>
                        <ListingFilter/>
                    </ParamGuard>

                </PageLayout.Sidebar>

                <PageLayout.Main>
                    {children ? children : <Outlet />}
                </PageLayout.Main>

                <PageLayout.Toolkit>

                    <MobileModalParam param="modal=action">
                        {(close) =>
                            <ListingActions className={"border p-3 island rounded-4 shadow-none"}
                                close={() => close()}
                            />}
                    </MobileModalParam>
                    <ModalParam param="modal=filter">
                        {(close) => <ListingFilter className={"border p-3 island rounded-4 shadow-none"}
                            close={() => close()} />}
                    </ModalParam>

                    <ModalParam param="modal=type">
                      {(close) => (
                        <SearchConfig className={"border p-3 island rounded-4 shadow-none"}
                          close={() => close()}
                        >
                          <SelectParams.ProductSearchBy/>
                        </SearchConfig>
                      )}
                    </ModalParam>


                </PageLayout.Toolkit>

            </PageLayout>

        </ProtectedRouteAdmin>
    )
}
