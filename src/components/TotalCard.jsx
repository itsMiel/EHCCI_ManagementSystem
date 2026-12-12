import Icon from './Icon'

function TotalCard({ icon, label, value }) {
  return(
    <div className="flex items-center gap-3.5 rounded-2xl bg-gradient-to-t from-totalCards/40 to-totalCards/80 px-5 py-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-xs bg-icon-bg/40">
        <Icon name={icon} filled className="text-3xl text-white" />      
      </div>

        <div className="flex flex-col">
          <span className="text-md font-medium text-slate-50">{label}</span>
          <span className="text-4xl font-bold text-slate-100">{value}</span>
        </div>
    </div>
  ) 
}
                                      
export default TotalCard