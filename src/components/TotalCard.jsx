import Icon from './Icon'

function TotalCard({ icon, label, value }) {
  return(
    <div className="flex items-center gap-3.5 rounded-lg bg-gradient-to-t from-totalCards/40 to-totalCards/80 p-5 shadow-sm">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-icon-bg/50">
        <Icon name={icon} className="text-xl text-icon-color" />      
      </div>

        <div className="flex flex-col">
          <span className="text-md font-medium text-slate-50">{label}</span>
          <span className="text-4xl font-bold text-slate-100">{value}</span>
        </div>
    </div>
  ) 
}
                                      
export default TotalCard