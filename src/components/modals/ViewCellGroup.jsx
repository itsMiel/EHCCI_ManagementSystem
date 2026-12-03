import ModalHeader from '../ModalHeader'
import UserProfile from '../UserProfile'
import Icon from '../Icon'

function ViewCellGroup({ onClose }) {
  const meetingLocation = 'Pacac, Guimba, Nueva Ecija'

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-labelledby="cell-group-a"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain bg-black/40 px-1.5 pt-12 pb-4">
      <div className="flex h-auto w-full max-w-lg flex-col gap-2 rounded-xl bg-white px-4 py-3 shadow-xl">
        
        <ModalHeader 
          title="Cell Group A"
          centerTitle
          onClose={onClose}
        />

          <div className="flex flex-col gap-3 rounded-lg bg-cards-background p-3 shadow-sm">
            <UserProfile
              name="John Doe"
              size="size-16"
              email="email@example.com"
              badges={['Cell Group Leader', 'Active']}
            />
          </div>

          <div className="flex w-full flex-row items-center gap-2 rounded-lg bg-icon-bg/20 p-3">
            <div className="h-10 w-10 rounded-lg bg-icon-color/70" />

            <div className="flex flex-col">
              <h2 className="text-md font-semibold text-slate-700">Cell Group A</h2>
              <span className="text-xs font-normal font-inter text-slate-400">Growing together in christ</span>
            </div>
          </div>

          <div className="flex flex-col w-full items-start rounded-lgg shadow-sm bg-cards-background p-3">
              <div className="flex flex-col gap-1 border-b border-border w-full pb-3">
                <h2 className="flex items-center gap-2 text-slate-700 font-manrope font-semibold text-sm">
                  <Icon name="calendar" aria-hidden="true" className="text-icon-color" />
                  Meeting Schedule
                </h2>

                <div className="flex flex-row gap-2">
                  <div className="flex flex-col rounded-lg h-12 w-20 bg-icon-bg/20">
                    <div>

                    </div>
                  </div>

                  <div className="flex flex-col rounded-lg border border-border h-12 w-22">

                  </div>
                </div>
              </div>

              <div className="flex flex-row justify-between w-full">
                <div className="flex flex-col">
                  <h2 className="flex items-center gap-2 font-manrope font-semibold text-slate-700 text-sm pt-3">
                    <Icon name="map-pin" aria-hidden="true" className="text-icon-color" />
                    Meeting Location
                  </h2>
                  <span className="font-inter font-normal text-slate-500 text-xs">{meetingLocation}</span>
                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(meetingLocation)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex h-fit items-center gap-1.5 rounded-lg bg-bgButton px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-bgButton/90 ml-auto"
                >
                  <Icon name="map-pin" aria-hidden="true" />
                  View Map
                </a>
              </div>
          </div>
      </div>
    </div>
  )
}
export default ViewCellGroup