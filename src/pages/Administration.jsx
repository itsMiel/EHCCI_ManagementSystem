import { useState } from "react";

import PageBanner from "../components/PageBanner";
import ServiceCard from "../components/ServiceCard";
import Searchbar from "../components/Searchbar";
import FilterTab from "../components/FilterTab";
import ReviewUserAccount from "../modals/ReviewUserAccount";
import ViewUserAccount from "../modals/ViewUserAccount";
import AccountList from "../components/AccountList";
import Pagination from "../components/Pagination";
import {
  ADMINISTRATION_FILTER_OPTIONS,
  createAdministrationPageHandlers,
  filterAdministrationAccounts,
  getAdministrationStats,
} from "../utils/administration/AdministrationUtils";
import {
  getPaginationData,
  PAGINATION_PAGE_SIZE,
} from "../utils/shared/PaginationUtils";

import { accounts } from "../data/accountData";

import Administration_Banner from "../assets/Administration_Banner.png";

function Administration() {
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [activeModal, setActiveModal] = useState(null);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [accountList, setAccountList] = useState(accounts);

  const {
    closeAccountModal,
    handleReviewAccount,
    handleViewAccount,
    handleReject,
    handleAccept,
    handleSetInactive,
  } = createAdministrationPageHandlers(
    setAccountList,
    setActiveModal,
    setSelectedAccount,
  );

  const filteredAccounts = filterAdministrationAccounts(
    accountList,
    search,
    selectedFilter,
  );
  const {
    totalPages,
    currentPage,
    paginatedItems: paginatedAccounts,
  } = getPaginationData(filteredAccounts, page);
  const stats = getAdministrationStats(accountList);

  return (
    <main className="min-h-dvh w-full bg-cream">
      <div className="pt-5 sm:px-4 lg:px-8">
        <PageBanner
          image={Administration_Banner}
          imageAlt="Administration Banner"
          title="Administration"
          description="Manage user accounts and review pending requests."
        />

        <div className="relative z-10 -mt-6 flex min-h-screen flex-col rounded-t-3xl bg-cards-background p-3 shadow-[0_-4px_10px_rgba(0,0,0,0.12)] sm:-mx-4 lg:-mx-8">
          <Searchbar
            value={search}
            onChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
          />
          <div className="mt-4 flex flex-col gap-1.5">
            <ServiceCard
              subtitle="Account Summary"
              label="Accounts"
              value={String(accountList.length)}
              stats={stats}
            />

            <div className="mt-5 flex flex-col gap-3">
              <FilterTab
                options={ADMINISTRATION_FILTER_OPTIONS}
                selected={selectedFilter}
                onSelect={(value) => {
                  setSelectedFilter(value);
                  setPage(1);
                }}
              />
            </div>

            <AccountList
              rows={paginatedAccounts}
              onReview={handleReviewAccount}
              onView={handleViewAccount}
            />
          </div>

          {filteredAccounts.length > 10 && (
            <div className="mr-auto pt-3">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={filteredAccounts.length}
                pageSize={PAGINATION_PAGE_SIZE}
                onPageChange={(direction) =>
                  setPage(
                    Math.max(1, Math.min(totalPages, currentPage + direction)),
                  )
                }
              />
            </div>
          )}
        </div>
      </div>

      <ReviewUserAccount
        isOpen={activeModal === "review"}
        account={selectedAccount}
        onClose={closeAccountModal}
        onReject={handleReject}
        onAccept={handleAccept}
      />
      <ViewUserAccount
        isOpen={activeModal === "view"}
        account={selectedAccount}
        onClose={closeAccountModal}
        onSetInactive={handleSetInactive}
      />
    </main>
  );
}

export default Administration;
