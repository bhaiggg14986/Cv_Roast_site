'use client'

interface OverallScoreProps {
  score: number
}

export default function OverallScore({ score }: OverallScoreProps) {
  const scorePercentage = (score / 10) * 100
  
  // Determine color based on score
  let colorClass = 'text-destructive'
  let circleColorClass = 'from-destructive to-warning'
  let bgColorClass = 'bg-destructive/10 border-destructive/20'
  let feedback = 'Needs work'

  if (score >= 8) {
    colorClass = 'text-success'
    circleColorClass = 'from-success to-primary'
    bgColorClass = 'bg-success/10 border-success/20'
    feedback = 'Excellent'
  } else if (score >= 6) {
    colorClass = 'text-primary'
    circleColorClass = 'from-primary to-secondary'
    bgColorClass = 'bg-primary/10 border-primary/20'
    feedback = 'Good Start'
  } else if (score >= 4) {
    colorClass = 'text-warning'
    circleColorClass = 'from-warning to-destructive'
    bgColorClass = 'bg-warning/10 border-warning/20'
    feedback = 'Room for Improvement'
  }

  return (
    <div className={`border rounded-2xl p-8 sm:p-12 ${bgColorClass}`}>
      <div className="flex flex-col sm:flex-row items-center gap-8">
        {/* Score Circle */}
        <div className="flex-shrink-0">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-border"
              />
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke="url(#scoreGradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${scorePercentage * 2.83} 283`}
                className="transition-all duration-500"
              />
              <defs>
                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={`var(--color-${circleColorClass.split(' ')[0]})`} />
                  <stop offset="100%" stopColor={`var(--color-${circleColorClass.split(' ')[1]})`} />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-4xl sm:text-5xl font-bold ${colorClass}`}>{score}</span>
              <span className="text-xs sm:text-sm text-muted-foreground font-medium">/10</span>
            </div>
          </div>
        </div>

        {/* Score Info */}
        <div className="flex-1">
          <h3 className={`text-3xl font-bold mb-2 ${colorClass}`}>{feedback}</h3>
          <p className="text-foreground text-lg leading-relaxed mb-6">
            Your CV shows {score >= 7 ? 'strong' : score >= 5 ? 'decent' : 'significant'} potential. 
            {score >= 8
              ? " You're in great shape! Just a few minor tweaks could make it even better."
              : score >= 6
              ? " With the improvements below, your CV will be much more competitive."
              : " Focus on the recommendations below to dramatically improve your CV's impact."}
          </p>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-card/50 rounded-lg p-3">
              <p className="text-xs text-muted-foreground mb-1">Issues Found</p>
              <p className="text-lg font-bold text-foreground">
                {score <= 5 ? '5+' : score <= 7 ? '2-3' : '1'}
              </p>
            </div>
            <div className="bg-card/50 rounded-lg p-3">
              <p className="text-xs text-muted-foreground mb-1">Quick Wins</p>
              <p className="text-lg font-bold text-success">
                {score <= 5 ? '5+' : score <= 7 ? '2-3' : '1'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
