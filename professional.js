'use strict';

const ProfessionalEnglish=(()=>{
  const entries=[];
  const topics=[];
  let topic;
  const source=`
# Overlevering og klinisk dokumentasjon
3|handover|overlevering|Transfer of information and responsibility between teams|give a structured handover
3|working diagnosis|arbeidsdiagnose|The current explanation guiding a team's assessment|state the working diagnosis
3|chief complaint|hovedsymptom ved kontakt|The main reason a person seeks help|document the chief complaint in the patient's own words
3|symptom onset|symptomdebut|The time and circumstances in which symptoms began|establish the time of symptom onset
3|baseline function|vanlig funksjonsnivå|What a person could normally do before the current event|compare current function with baseline
3|medication list|legemiddelliste|A list of medicines a person currently uses|verify the medication list against the record
3|past medical history|tidligere sykdommer|Information about previous health conditions and illnesses|summarise the relevant past medical history
3|recent admission|nylig innleggelse|A stay in a hospital that occurred recently|ask about a recent hospital admission
3|receiving team|mottaksteam|The team taking over responsibility and information|brief the receiving team
3|point of contact|kontaktperson|The designated person to reach for information or coordination|confirm the department's point of contact
3|presenting features|innledende symptomer og funn|The symptoms and signs described at first assessment|describe the main presenting features
3|vital-sign trend|utvikling i vitale tegn|The direction in which vital signs change over time|report the vital-sign trend rather than a single reading
4|collateral history|supplerende anamnese fra andre|Relevant background obtained from someone other than the patient|obtain a collateral history from a relative
4|direct observation|egen observasjon|Information obtained by witnessing something firsthand|separate direct observation from reported history
4|reported onset|oppgitt debuttidspunkt|The start time described by a source and not necessarily verified|attribute the reported onset to the person who supplied it
4|pertinent negative|relevant negativt funn|An absent sign or symptom worth recording because it bears on the assessment|include pertinent negatives in the handover
4|reassessment findings|funn ved ny vurdering|Observations made on a later evaluation|record reassessment findings with timestamps
4|documentation gap|mangel i dokumentasjonen|Missing information in a record or report|identify a documentation gap before closing the record
4|contemporaneous record|journalføring gjort samtidig med hendelsen|A record made at or close to the time of the event it describes|make a contemporaneous record of the exchange
4|provisional assessment|foreløpig vurdering|An assessment subject to revision as more information becomes available|label the assessment as provisional
4|source attribution|angivelse av kilde|Naming where an item of information came from|preserve source attribution in the written summary
4|timeline discrepancy|avvik mellom tidsangivelser|A mismatch between accounts of when events took place|reconcile the timeline discrepancy with both teams
4|interfacility transfer|overføring mellom institusjoner|Transfer of a patient from one facility to another|confirm who will receive the interfacility transfer
4|continuity of care|kontinuitet i behandlingen|Consistent coordination as a person moves between providers or settings|document outstanding actions to support continuity of care
4|verbal read-back|muntlig gjentakelse for bekreftelse|Repeating critical information aloud to check it was received correctly|request a verbal read-back of the key details
4|handover variance|avvik i overleveringen|A departure from an expected handover process or record|log the handover variance for team review
5|time-of-onset uncertainty|usikkerhet om debuttidspunkt|Uncertainty about when a reported condition or episode began|make the time-of-onset uncertainty explicit
5|retrospective amendment|etterfølgende rettelse|A recorded change added after the original entry was created|label the retrospective amendment with its date
5|unreconciled account|uavklart motstridende opplysning|A version of events that still conflicts with another account|retain the unreconciled accounts with their sources
5|assessment caveat|forbehold ved vurderingen|A stated limitation on what can be inferred from the assessment|flag the assessment caveat before giving the impression
5|observation interval|observasjonsintervall|The elapsed time between recorded observations|state the interval over which the change was observed
5|scope of observation|avgrensning av egen observasjon|The parts of an event a person or team was able to see directly|specify the scope of observation in the first report
5|diagnostic momentum|tendens til at en diagnose videreføres uten ny vurdering|A diagnostic label gaining acceptance as it is passed on without fresh assessment|trace how the provisional label changed across reports
5|incomplete ascertainment|ufullstendig kartlegging|Failure to determine the status of every relevant case or item|acknowledge incomplete ascertainment in a records review

# Forskning og studiedesign
3|research question|forskningsspørsmål|The question a study is designed to answer|formulate a focused research question
3|study protocol|studieprotokoll|The document specifying the objectives and methods of a study|follow the approved study protocol
3|primary outcome|primært utfallsmål|The outcome designated as the main focus of a study|prespecify the primary outcome
3|secondary outcome|sekundært utfallsmål|An additional outcome considered alongside the primary one|report all prespecified secondary outcomes
3|eligibility criteria|inklusjons- og eksklusjonskriterier|Conditions used to decide who can enter a study|apply the eligibility criteria consistently
3|comparison group|sammenligningsgruppe|The group used as a reference for interpreting another group|describe the comparison group clearly
3|follow-up period|oppfølgingsperiode|The length of time participants are observed after an initial point|specify the follow-up period
3|feasibility study|gjennomførbarhetsstudie|A study of whether a proposed activity or larger study can be carried out|conduct a feasibility study before scaling up
3|data collection form|datainnsamlingsskjema|A standard form for recording information in a study|pilot the data collection form
3|sample size|utvalgsstørrelse|The number of observations or participants included|justify the proposed sample size
3|study site|studiested|A location where a study is carried out|record the site at which each measurement was made
3|withdrawal|tilbaketrekking fra studien|A participant's decision to leave a study|document the reason for withdrawal when it is given
4|allocation concealment|skjult gruppetildeling|Keeping the next group assignment unknown before enrolment|describe the allocation concealment procedure
4|blinded assessment|blindet vurdering|Evaluation performed without knowing a potentially influential assignment or condition|use blinded assessment of the recorded images
4|endpoint adjudication|formell vurdering av endepunkt|Review against predefined criteria to determine whether an endpoint occurred|describe how endpoint adjudication was performed
4|recruitment shortfall|lavere rekruttering enn planlagt|Failure to enrol the planned number of participants|explain the reasons for the recruitment shortfall
4|protocol deviation|protokollavvik|A departure from the approved study procedures|record a protocol deviation with its reason and impact
4|operational definition|operasjonell definisjon|A precise description of how to identify or measure a concept|give an operational definition of each outcome
4|data dictionary|variabelkatalog|A document describing variables, units and coding rules|supply a data dictionary with the dataset
4|predefined stopping rule|forhåndsdefinert stoppregel|A rule set in advance for deciding when to end collection or analysis|state the predefined stopping rule before enrolment
4|repeatability|repeterbarhet|Agreement between repeated measurements under the same conditions|assess repeatability under fixed conditions
4|reproducibility|reproduserbarhet|Agreement or recovery of results under specified changed conditions or from the same analysis materials|state what is meant by reproducibility in this study
4|calibration drift|kalibreringsdrift|A gradual shift in the relation between instrument output and a reference value|check for calibration drift across measurement days
4|inter-rater agreement|samsvar mellom vurderere|The extent to which different assessors assign the same rating|report inter-rater agreement with its uncertainty
4|measurement resolution|måleoppløsning|The smallest change an instrument can distinguish in its output|state the instrument's measurement resolution
4|technical replicate|teknisk replikat|A repeated measurement of the same underlying sample|keep technical replicates distinct from independent samples
4|biological replicate|biologisk replikat|An independently sampled biological unit measured under comparable conditions|identify the biological replicates in the dataset
4|preanalytical variability|preanalytisk variasjon|Variation introduced before a sample is measured|control preanalytical variability by standardising handling
4|batch effect|batcheffekt|Systematic differences linked to processing groups rather than the question of interest|plot results by batch to look for a batch effect
4|reference standard|referansestandard|The method or standard against which another measurement is compared|identify the reference standard explicitly
4|comparator condition|sammenligningsbetingelse|The condition used as a reference for the exposure or intervention of interest|describe the comparator condition in sufficient detail
5|estimand|estimanden, størrelsen man vil anslå|The precisely defined target quantity addressed by an analysis|distinguish the estimand from its estimator
5|measurement invariance|måleinvarians|Comparable measurement behaviour across groups or occasions|evaluate measurement invariance before comparing scores
5|informative censoring|informativ sensurering|Censoring associated with an outcome process even after the conditions being assumed|state how informative censoring would affect interpretation
5|differential misclassification|differensiell feilklassifisering|Classification error whose likelihood differs across relevant groups|consider whether differential misclassification is plausible
5|selection on observables|seleksjon ut fra observerbare variabler|The assumption that, after adjusting for observed covariates, assignment is independent of potential outcomes|state the selection-on-observables assumption
5|effect modification|effektmodifikasjon|A difference in an effect measure across levels of another variable|report the scale on which effect modification was assessed
5|ascertainment bias|kartleggingsskjevhet|Systematic distortion arising from differences in how outcomes or cases are identified|discuss possible ascertainment bias across sites
5|transportability|overførbarhet til en annen målpopulasjon|The extent to which a result can be transferred to a specified target population or setting|explain the assumptions required for transportability
5|differential attrition|ulikt frafall mellom grupper|Differences across groups in loss of participants during follow-up|examine whether differential attrition changed the groups
5|analytical degrees of freedom|valgrom i analysen|The range of defensible analysis choices available to investigators|reduce analytical degrees of freedom through prespecification
5|construct underrepresentation|ufullstendig dekning av et begrep|A measure covering too little of the concept it is intended to capture|explain which dimensions are affected by construct underrepresentation

# Statistikk og evidens
3|spread|spredning|How dispersed the values in a dataset are|describe the spread alongside the centre
3|outlier|utligger|A value unusual relative to other observations|investigate the outlier before excluding it
3|paired observations|parede observasjoner|Measurements matched by person, unit or occasion|retain the pairing in the analysis
3|missing values|manglende verdier|Entries for which no measurement or response is available|report the number of missing values for each variable
3|group difference|gruppeforskjell|A contrast between groups on a measured characteristic|estimate the group difference with an interval
3|point estimate|punktestimat|A single numerical estimate of a quantity|report the point estimate together with its uncertainty
3|margin of error|feilmargin|A stated allowance for sampling uncertainty under a specified method|quote the margin of error for the estimate
3|distribution shape|fordelingsform|The overall pattern of how values fall across a range|inspect the shape of the distribution
3|reference category|referansekategori|The category against which other categories are compared|identify the reference category in the table
3|coding error|kodingsfeil|An incorrect label, stored value or mapping in a dataset|correct the coding error and retain an audit trail
3|denominator|nevner|The total used as a reference when calculating a proportion or rate|state the denominator for each percentage
4|confidence interval|konfidensintervall|An interval produced by a procedure with a specified repeated-sampling coverage under its assumptions|interpret the confidence interval in context
4|prediction interval|prediksjonsintervall|An interval intended to include a future observation or outcome under a model|distinguish a prediction interval from uncertainty about a mean
4|effect size|effektstørrelse|The magnitude of a contrast or association on a specified scale|report the effect size on an interpretable scale
4|absolute difference|absolutt forskjell|Difference on the original scale rather than as a ratio or percentage change|express the absolute difference in the original units
4|relative difference|relativ forskjell|A difference scaled to a reference value|specify the reference for the relative difference
4|residual plot|residualplott|A graph of differences between observed and fitted values|inspect the residual plot for a systematic pattern
4|model fit|modelltilpasning|How closely a model represents observed data under a defined criterion|report model fit and inspect its limitations
4|uncertainty propagation|forplantning av usikkerhet|Tracking how uncertainty in inputs affects a derived value|propagate measurement uncertainty into the derived estimate
4|sensitivity analysis|sensitivitetsanalyse|An analysis of how conclusions change when assumptions or choices vary|conduct a sensitivity analysis around the missing-data assumption
4|robustness check|robusthetskontroll|A check of whether a result persists under alternative reasonable specifications|document the robustness checks alongside the primary model
4|multiplicity adjustment|justering for multiple sammenligninger|An adjustment that accounts for testing or estimating multiple quantities|state whether a multiplicity adjustment was applied
4|split-half reliability|reliabilitet mellom to halvdeler|An estimate of score consistency based on two parts of the measurement|justify how the halves were constructed
4|systematic error|systematisk feil|A persistent departure from a reference or target rather than random fluctuation|discuss potential sources of systematic error
4|limits of agreement|samsvarsgrenser|Estimated bounds for differences between paired measurements under an agreement analysis|report the limits of agreement in the original units
4|range restriction|begrenset variasjonsbredde|A narrower spread than in the target population or setting|consider range restriction before comparing associations
4|heterogeneity|heterogenitet|Variation in effects, results or characteristics across groups or studies|describe sources of heterogeneity across studies
4|pooled estimate|samlet estimat|An estimate obtained by combining results or information|explain how the pooled estimate was calculated
4|reverse causation|omvendt årsakssammenheng|A situation in which the presumed outcome affects the presumed cause|consider reverse causation in interpreting the association
5|collider bias|kolliderskjevhet|Distortion associated with conditioning on a common effect of variables|explain why the selection variable might induce collider bias
5|partial identification|partiell identifikasjon|Determining a range of compatible values rather than a uniquely identified quantity|report the bounds obtained under partial identification
5|identifiability|identifiserbarhet|Whether a target quantity can be determined from the data distribution and assumptions|state the assumptions on which identifiability depends
5|non-collapsibility|ikke-kollapsibilitet|A conditional and marginal effect measure differing even in the absence of confounding under certain conditions|distinguish non-collapsibility from confounding
5|overdispersion|overspredning|Variation greater than assumed by a specified probability model|check for overdispersion before interpreting standard errors
5|model misspecification|feilspesifisering av modell|A model's form or assumptions failing to represent a relevant aspect of the data-generating process|assess the potential impact of model misspecification
5|shrinkage estimate|krympet estimat|An estimate drawn towards a reference or common value to stabilise it|explain how the shrinkage estimate was obtained
5|posterior predictive check|posterior prediktiv kontroll|Comparison between observed data and data generated from a fitted Bayesian model|use a posterior predictive check targeted to the discrepancy of interest
5|unmeasured confounding|umålt konfundering|Distortion from common causes that were not measured and accounted for|discuss how unmeasured confounding could move the estimate
5|missingness mechanism|mekanisme for manglende data|The process determining which observations or values are missing|describe the assumed missingness mechanism
5|equivalence margin|ekvivalensgrense|A prespecified difference within which results are treated as sufficiently similar for the stated purpose|justify the equivalence margin before looking at the results
5|pseudoreplication|pseudoreplikasjon|Treating observations that are not independent experimental units as independent replicates|avoid pseudoreplication when defining the analysis unit
5|compositional data|komposisjonelle data|Measurements expressed as parts of a whole whose total is constrained|account for the constraint when analysing compositional data

# Akademisk skriving og fagfellevurdering
3|abstract|sammendrag|A brief summary of a paper or presentation|revise the abstract to match the results
3|key finding|hovedfunn|A result considered central to the work|state the key finding in the opening sentence
3|supporting evidence|underbyggende evidens|Information used to substantiate a claim|provide supporting evidence for the statement
3|stated objective|uttalt formål|The purpose described explicitly in the work|relate the conclusion to the stated objective
3|scope|omfang og avgrensning|The range of material or questions a work covers|clarify the scope in the introduction
3|reference list|referanseliste|A list of sources cited in a work|cross-check the reference list against in-text citations
3|supplementary material|tilleggsmateriale|Supporting content published separately from the main text|move the detailed tables to the supplementary material
3|revision|revisjon|A changed version prepared in response to review or editing|submit the revision with a response letter
3|acknowledgements|takk til bidragsytere|A section recognising assistance or contributions|name the contributors in the acknowledgements
3|figure caption|figurtekst|Text explaining a figure and its labels|make the figure caption understandable on its own
3|plain-language summary|sammendrag i klarspråk|A description written for readers without specialist knowledge|draft a plain-language summary of the findings
4|hedging|språklig forbehold|Language that qualifies how strongly a claim is made|use hedging proportional to the uncertainty
4|claim strength|styrken i en påstand|How definite or broad a statement is|match the strength of the claim to the evidence
4|line of reasoning|argumentasjonsrekke|The sequence of steps connecting premises with an inference|make the line of reasoning explicit
4|scope condition|gyldighetsbetingelse|A condition specifying where a claim is intended to hold|state the scope conditions of the argument
4|conceptual distinction|begrepsskille|A distinction between ideas that should be kept separate|draw a conceptual distinction between accuracy and agreement
4|counterexample|moteksempel|A case that challenges a general claim|address a plausible counterexample
4|reviewer comment|fagfellekommentar|A point raised by someone evaluating a manuscript|quote each reviewer comment before responding
4|point-by-point response|punktvis svar|A response organised around each individual issue raised|prepare a point-by-point response to the reviewers
4|substantive revision|innholdsmessig revisjon|A change that affects content or argument rather than surface wording|explain the substantive revisions in the cover letter
4|ambiguous antecedent|uklar referanse for pronomen|An unclear word or phrase to which a pronoun refers|replace the ambiguous pronoun with the intended noun
4|nominalisation|nominalisering|Expressing an action or quality as a noun|consider a direct verb where nominalisation obscures who acted
4|register|språklig stilnivå|A variety of expression suited to a context and audience|choose a register appropriate to the readership
4|citation chain|kjede av henvisninger|Successive documents citing one another or an earlier source|trace the citation chain back to the primary source
4|qualifying clause|forbehold i en leddsetning|A clause that narrows how a statement is to be understood|place the qualifying clause where it clearly modifies the claim
4|narrative synthesis|narrativ syntese|An organised textual integration of findings across sources|explain the approach used for the narrative synthesis
4|rhetorical question|retorisk spørsmål|A question used to make a point rather than seek an answer|replace the rhetorical question with an explicit statement
4|transition sentence|overgangssetning|A sentence that connects ideas between sections or paragraphs|write a transition sentence showing how the sections relate
5|inferential warrant|begrunnelse for slutningen|The link that justifies moving from given evidence to a claim|make the inferential warrant explicit
5|epistemic qualification|forbehold om hva man vet|Language specifying the status, basis or limits of a knowledge claim|add an epistemic qualification where the source is indirect
5|defeasible claim|påstand som kan vike for nye motbevis|A claim supported for now but capable of being overturned by further evidence|treat the conclusion as a defeasible claim
5|presupposition|underforstått forutsetning|Information treated as given by an utterance|identify the presupposition in the wording
5|scalar implicature|underforstått betydning fra en språklig skala|An inference drawn from using a weaker rather than a stronger expression|notice the scalar implicature carried by the word some
5|terminological slippage|glidning i begrepsbruk|Use of a term with changing meanings within an argument|remove terminological slippage between the two sections
5|concessive framing|innrømmende formulering|Wording that acknowledges another point before presenting a contrast|use concessive framing to acknowledge the strongest objection
5|unwarranted extrapolation|uberettiget ekstrapolering|Extending a finding beyond conditions that support the extension|revise the paragraph to avoid unwarranted extrapolation
5|argumentative burden|krav til begrunnelse i argumentet|The support required to establish a particular claim|show that the evidence meets the argumentative burden
5|evidential asymmetry|ulik styrke eller tilgjengelighet i evidensgrunnlaget|An imbalance in the quality or availability of support for alternatives|acknowledge evidential asymmetry between the competing accounts
5|semantic underspecification|språklig underbestemmelse|Wording that leaves part of the intended meaning unresolved|check whether semantic underspecification is deliberate or confusing
5|authorial stance|forfatterens faglige posisjon|The writer's expressed position towards claims, readers or evidence|make the authorial stance clear without overstating certainty

# Operativ samhandling og ledelse
3|briefing|orientering før gjennomføring|A short discussion to align participants before an activity|give a briefing covering roles and timing
3|debriefing|gjennomgang i etterkant|A discussion of what happened and what can be improved|run a short debriefing after the exercise
3|decision owner|beslutningsansvarlig|The person responsible for making a specified decision|identify a decision owner before escalating
3|action item|oppfølgingspunkt|A specific task agreed during a discussion|assign each action item an owner and a deadline
3|handoff point|overleveringspunkt|A point at which responsibility moves between people or teams|agree on the handoff point in advance
3|contingency plan|reserveplan|A plan for what to do if a foreseeable problem occurs|review the contingency plan before travelling
3|availability|tilgjengelighet|Whether and when a person or resource can be used|confirm team availability before setting a date
3|timeline|tidslinje|A sequence showing the order and timing of events or work|share the updated timeline with both teams
3|resource request|forespørsel om ressurser|A request for people, time, equipment or support|submit a resource request with a rationale
3|site access|tilgang til stedet|Permission and practical arrangements to enter a location|confirm site access with the host team
3|staging area|oppmøte- og klargjøringsområde|A designated place to assemble people or resources before use|agree where the staging area will be
3|task assignment|oppgavefordeling|Allocation of work to a person or team|check that the task assignment is clear
4|closed-loop communication|kommunikasjon med bekreftet mottak|Communication in which the receiver confirms the message and the sender can correct misunderstanding|use closed-loop communication for critical instructions
4|shared situational awareness|felles situasjonsforståelse|A common understanding of relevant conditions and developments|update the team to maintain shared situational awareness
4|escalation threshold|terskel for å varsle videre|A condition at which an issue is raised to a higher level|agree on an escalation threshold
4|accountability gap|uklarhet om hvem som har ansvar|An area where responsibility is not clearly assigned|resolve the accountability gap before the handoff
4|scope creep|gradvis utvidelse av oppdraget|Uncontrolled expansion beyond the originally agreed work|document new requests to manage scope creep
4|critical dependency|kritisk avhengighet|A prerequisite whose failure or delay would affect the outcome|identify the critical dependency on the supplier
4|readiness check|kontroll av beredskap før start|A check that prerequisites for starting have been met|complete a readiness check before committing
4|learning objective|læringsmål|A stated skill or understanding participants should develop|link each exercise to a learning objective
4|performance criterion|prestasjonskriterium|A benchmark used to evaluate how a task is performed|define the performance criteria before assessment
4|near miss|nestenhendelse|An event that could have caused harm but did not|record the near miss and the conditions around it
4|corrective action|korrigerende tiltak|A step taken to address an identified problem and prevent recurrence|assign responsibility for the corrective action
4|contributing factor|medvirkende faktor|A condition that helped produce a result without necessarily being sufficient by itself|distinguish contributing factors from immediate events
4|after-action review|strukturert gjennomgang etter aktivitet|A structured reflection on intended and actual outcomes and future improvements|use the after-action review to surface different perspectives
4|decision log|beslutningslogg|A record of decisions and, where relevant, who made them and why|record the change in the decision log
4|handover friction|friksjon i overleveringen|Difficulty created at the point where responsibility or information passes between teams|map the steps where handover friction occurs
5|latent condition|underliggende systemforhold|An underlying organisational or system condition that can contribute to failure|look for latent conditions behind the event
5|normalisation of deviance|normalisering av avvik|A drift towards treating repeated departures from a standard as acceptable|discuss the gradual normalisation of deviance
5|decision reversibility|reverserbarhet av en beslutning|The extent to which a decision can be undone without unacceptable cost|compare options by decision reversibility
5|diffusion of responsibility|spredning av ansvar|A reduction in personal sense of responsibility when several people share a task|avoid diffusion of responsibility by naming the decision owner
5|operational trade-off|praktisk avveining|An exchange in which improving one operational objective reduces another|state the operational trade-off rather than hiding it
5|goal displacement|forskyvning fra mål til måleindikator|A process in which an instrument or metric takes precedence over the original goal|check whether the metric encourages goal displacement
5|error-likely condition|forhold som gjør feil mer sannsynlige|A feature of the work environment that increases the chance of error|redesign the task to remove error-likely conditions
5|human factors analysis|analyse av samspillet mellom menneske og system|Analysis of how people interact with tasks, equipment and organisations|incorporate human factors analysis into the review
5|second-order consequence|indirekte følge av en beslutning|A downstream effect created through an initial consequence|trace the second-order consequences of the change

# Møter, forhandling og profesjonell korrespondanse
3|agenda item|sak på dagsorden|A topic listed for discussion at a meeting|add the request as a separate agenda item
3|meeting minutes|møtereferat|A written account of a meeting and its decisions|circulate the minutes for comment
3|attendance confirmation|bekreftelse på deltakelse|A statement that someone will attend|request attendance confirmation by Friday
3|deadline extension|fristforlengelse|Additional time beyond the original due date|ask for a short deadline extension
3|availability window|tilgjengelig tidsrom|A specified range of time when someone or something is available|send two possible availability windows
3|initial proposal|innledende forslag|A first suggested plan subject to discussion or change|share the initial proposal with the working group
3|shortlist|kortliste|A reduced group of options being considered further|prepare a shortlist for a final review
3|counterproposal|motforslag|An alternative proposal made in response to another|offer a counterproposal with a clear reason
3|follow-up message|oppfølgingsmelding|A message sent after an earlier discussion or request|send a follow-up message with the agreed actions
3|tentative date|foreløpig dato|A proposed date that has not been confirmed|mark the tentative date in the invitation
3|written confirmation|skriftlig bekreftelse|Documented agreement or verification of a matter|request written confirmation of the booking
4|conditional acceptance|aksept med vilkår|Agreement that applies only if specified conditions are met|communicate the conditional acceptance and its terms
4|decision criteria|beslutningskriterier|The standards used to choose an option|agree on the decision criteria before comparing bids
4|binding commitment|bindende forpliktelse|A promise that obliges a party to a course of action|clarify whether the email creates a binding commitment
4|delegated authority|delegert myndighet|Authority passed to a person to act on behalf of another person or body|confirm the limits of delegated authority
4|time-sensitive request|tidskritisk forespørsel|A request for which delay materially affects the outcome|mark the time-sensitive request in the subject line
4|point of disagreement|uenighetspunkt|A specific issue on which views differ|isolate the point of disagreement
4|common ground|felles forståelse eller enighet|An area of agreement among parties with different positions|identify common ground before discussing concessions
4|room for manoeuvre|handlingsrom|Available flexibility within constraints|assess the room for manoeuvre on delivery dates
4|contingent agreement|betinget avtale|An agreement whose operation depends on a future event or condition|set out the conditions for the contingent agreement
4|concession|innrømmelse|Something one side yields to move towards agreement|make a concession conditional on a reciprocal change
4|non-negotiable requirement|ufravikelig krav|A requirement for which no compromise is available|separate non-negotiable requirements from preferences
4|subject to approval|med forbehold om godkjenning|Dependent on permission from a person or authority|state that the offer is subject to approval
4|escalation route|varslingsvei videre|The path by which responsibility for an issue is moved to another level|agree on the escalation route when a deadline slips
4|approval workflow|godkjenningsflyt|The sequence of checks and authorisations for a decision|map the approval workflow for this request
4|terms of reference|mandat|A document describing a body's remit and working arrangements|review the draft terms of reference
5|reservation of position|forbehold om eget standpunkt|Explicitly retaining a position while exploring options or taking an interim action|record the reservation of position in the minutes
5|contingent concession|betinget innrømmelse|A concession offered only if another named condition is met|frame the contingent concession in reciprocal terms
5|material ambiguity|vesentlig uklarhet|Unclear wording capable of changing the practical interpretation|resolve the material ambiguity before signing
5|asymmetric information|ulik tilgang til informasjon mellom partene|A situation in which one party knows something relevant that another party does not|identify asymmetric information before drawing conclusions
5|negotiation impasse|fastlåst forhandling|A deadlock that prevents agreement from progressing|break the impasse by reframing the question
5|de facto undertaking|forpliktelse i praksis|A commitment implied by conduct in practice|consider whether the arrangement creates a de facto undertaking
5|sequencing constraint|krav til rekkefølge|A condition that requires actions to occur in a specific order|surface any sequencing constraints before setting deadlines
5|scope of discretion|omfanget av skjønnsrommet|The range of choices a decision-maker is permitted to make|clarify the scope of discretion for local teams
5|qualified endorsement|støtte med forbehold|Support that is limited by stated reservations or conditions|give a qualified endorsement with the conditions visible

# Teknologi, kvalitet og datasporbarhet
3|data entry|registrering av data|The process of entering information into a system|check data entry against the original form
3|backup copy|sikkerhetskopi|A separate copy used to recover information|verify that the backup copy can be restored
3|release notes|versjonsnotater|A list of changes accompanying a software update|include the migration step in the release notes
3|file format|filformat|The structure in which information is encoded in a file|confirm the expected file format for delivery
3|version history|versjonshistorikk|A record of changes across past versions|refer to the version history to locate the change
3|access request|forespørsel om tilgang|A request to use particular information or a system|submit an access request for the shared folder
3|source file|kildefil|An original input file used in producing a result or output|retain the source file in read-only form
3|test case|testtilfelle|A specified input and expected outcome for testing behaviour|add a test case for an empty file
3|validation rule|valideringsregel|A rule determining whether an input meets an expected condition|document the validation rule for missing entries
3|data export|dataeksport|Information extracted from a system for use elsewhere|check the date format in the data export
4|audit trail|revisjonsspor|Records that make it possible to reconstruct actions or changes|maintain an audit trail for corrected values
4|data provenance|dataopphav og behandlingshistorikk|Where data originated and how they were transformed|record data provenance for each derived variable
4|traceability|sporbarhet|Ability to follow a result back to its inputs and processing|ensure traceability from report to source record
4|data integrity|dataintegritet|Accuracy, consistency and completeness of data through its life cycle|check data integrity after the transfer
4|schema migration|migrering av datastruktur|A move from one defined data structure to another|test the schema migration with previous releases
4|backward compatibility|bakoverkompatibilitet|Ability of a newer system to work with existing data or interfaces|retain backward compatibility for earlier backups
4|regression test|regresjonstest|A test checking that a previous function still works after changes|add a regression test for the restored profile
4|reconciliation|avstemming av data|Resolution of differences between separate records or totals|reconcile the totals against the original export
4|quality gate|kvalitetskontroll før neste trinn|A required check before proceeding to a later stage|set a quality gate for publication
4|field mapping|kobling mellom felter|Mapping between corresponding fields in two systems|review the field mapping before importing the file
4|retention schedule|plan for oppbevaring og sletting|A timetable for retaining, reviewing and disposing of records|apply the agreed retention schedule
4|exception handling|håndtering av avvikstilfeller|A defined response to conditions that interrupt normal processing|document exception handling for interrupted imports
4|release candidate|versjonskandidat|A build submitted for final tests before release|test the release candidate on representative devices
4|recovery point|gjenopprettingspunkt|A state or time to which data can be restored|identify the last verified recovery point
4|stale cache|utdatert hurtiglager|Cached content that no longer reflects the version available at its origin|check whether a stale cache is serving the old interface
5|idempotent operation|operasjon som tåler gjentakelse uten ekstra virkning|An operation whose repeated application has the same intended effect as applying it once|make the save operation idempotent
5|atomic update|atomisk oppdatering|A change that is committed in full or leaves the earlier state intact|apply the migration as an atomic update
5|race condition|kappløpstilstand|A fault that depends on the timing or ordering of concurrent events|test for a race condition when two writes overlap
5|silent data corruption|datafeil uten synlig feilmelding|Damage or modification of data without an immediately reported error|use independent checks to detect silent data corruption
5|canonical representation|kanonisk representasjon|A standard form selected to represent equivalent values consistently|convert records to a canonical representation before comparing them
5|referential integrity|referanseintegritet|Consistency of references between related records|verify referential integrity after migration
5|serialization boundary|grense der data kodes for lagring eller overføring|A point at which an internal value is converted to a transport or storage format|validate records at the serialization boundary
5|consistency guarantee|konsistensgaranti|A precise assurance about the states readers and writers can observe|state the consistency guarantee for simultaneous edits
5|fault isolation|feilisolering|Limiting or tracing failures so they do not spread through a system|design fault isolation between upload and processing

# Kvalitetsarbeid, opplæring og fagterminologi
3|learning outcome|læringsutbytte|What a learner is expected to demonstrate after training|write a measurable learning outcome
3|practice scenario|øvingsscenario|A constructed situation used for practice|adapt the practice scenario to the learners
3|observer checklist|observatørsjekkliste|A list of behaviours or items for an observer to look for|use the observer checklist during the exercise
3|feedback cycle|tilbakemeldingssyklus|A repeated process of trying, receiving feedback and improving|build a feedback cycle into each session
3|reference document|referansedokument|A document used as an authoritative or supporting point of reference|link to the applicable reference document
3|training prerequisite|forutsetning for deltakelse i opplæring|Knowledge or experience expected before starting training|state the training prerequisites in the invitation
3|practice repetition|øving gjentatt flere ganger|Repeated practice of a skill or procedure|include short practice repetitions across the week
3|facilitator|fasilitator eller øvingsleder|A person who guides an activity or group process|assign a facilitator for the discussion
3|scenario prompt|innledende scenariobeskrivelse|Information used to set up a simulated task or discussion|give each group the same scenario prompt
3|completion criterion|kriterium for fullføring|A specified condition for deciding when a task is complete|agree on a completion criterion before the exercise
4|formative assessment|formativ vurdering|Assessment used to improve learning while it is taking place|provide formative assessment throughout the course
4|summative assessment|summativ vurdering|Assessment of achievement at the end of a defined period|use a summative assessment matched to the outcomes
4|construct validity|begrepsvaliditet|How well evidence and theory support interpretations about the intended concept|evaluate construct validity before labelling the score as competence
4|criterion-referenced assessment|kriteriebasert vurdering|Judging performance against predefined standards|set the criteria for the criterion-referenced assessment
4|observer effect|observatøreffekt|Change in behaviour associated with being observed|consider a possible observer effect during the exercise
4|transfer of learning|overføring av læring|Application of skills or knowledge in a different context|check transfer of learning in a new scenario
4|standard-setting exercise|fastsettelse av prestasjonsstandard|A procedure for defining an acceptable performance threshold|document the standard-setting exercise and its rationale
4|inter-observer variability|variasjon mellom observatører|Differences in judgments or measurements between observers|reduce inter-observer variability through calibration
4|training fidelity|grad av samsvar mellom øvelse og arbeidsoppgave|The extent to which simulation reproduces relevant features of the task|match training fidelity to the learning objective
4|facilitated reflection|veiledet refleksjon|Structured reflection guided by a facilitator|use facilitated reflection to explore why decisions differed
4|performance plateau|ytelsesplatå|A period in which further practice yields little measured improvement|change the practice focus if progress reaches a plateau
4|behavioural marker|observerbart atferdskjennetegn|An observable action representing a relevant skill or behaviour|anchor the rating scale to behavioural markers
4|competency framework|kompetanserammeverk|An organised description of capabilities expected in a role|map the scenarios to the competency framework
4|continuous improvement|kontinuerlig forbedring|Repeated review and adjustment to improve a process|make the learning review part of continuous improvement
5|construct-irrelevant variance|varians fra forhold utenfor det som skal måles|Variation in scores attributable to factors outside the target construct|reduce construct-irrelevant variance due to unclear instructions
5|rater severity|hvor strengt en vurderer bedømmer|A rater's tendency to assign lower scores than other raters|investigate rater severity before comparing cohorts
5|criterion contamination|uvedkommende forhold som påvirker kriteriet|Influence of extraneous information on a criterion or outcome measure|protect ratings against criterion contamination
5|fidelity trade-off|avveining mellom former for realisme i øving|A choice that improves one dimension of realism while reducing another|justify the fidelity trade-off against the objective
5|ceiling effect|takeffekt|Clustering near the top of a scale that limits its ability to distinguish performance|check for a ceiling effect before interpreting score gains
5|response-process evidence|validitetsevidens fra selve svarprosessen|Evidence about whether participants use the intended reasoning or processes when responding|collect response-process evidence through structured interviews
5|measurement reactivity|endring utløst av målingen|A change caused by the act of measurement itself|describe how measurement reactivity could alter performance
5|assessment generalisability|i hvilken grad vurderingen kan generaliseres|The extent to which assessment results hold across tasks, occasions or raters|examine generalisability before drawing broad conclusions
`;
  for (const raw of source.trim().split('\n')) {
    const line=raw.trim();
    if (!line) continue;
    if (line.startsWith('# ')) {
      topic=line.slice(2);
      topics.push(topic);
      continue;
    }
    const [level,en,no,definition,usage]=line.split('|');
    entries.push({id:'p81_'+entries.length,lv:Number(level),cat:topic,en,no,definition,usage});
  }
  return {entries,topics};
})();

const professionalCases=[
  {
    topic:0,lv:3,title:'Separate what you saw from what you were told',
    prompt:'The first team arrived after the change. A colleague reported that it began at 14:10. Give a two-sentence handover that makes the source and uncertainty clear.',
    goals:['Name the source of the time.','Say what your team observed directly.','Keep a reported time distinct from a verified time.'],
    models:['The first team put the onset at approximately 14:10. We arrived later and could not verify that time independently.','At handover, our colleagues reported a change at 14:10. Our own observations started after their initial assessment.']
  },{
    topic:0,lv:4,title:'Correct a time without obscuring the original entry',
    prompt:'The handover record gives 16:25. A time-stamped source received later gives 16:52. Draft a concise amendment, leaving the original account visible.',
    goals:['Identify the original entry and the newer source.','Explain the reason for the amendment.','Attribute the new time precisely.'],
    models:['Amendment entered after review of the time-stamped log: the recorded transfer time was 16:52. The original entry listed 16:25.','The initial record gives 16:25. A contemporaneous log received later records the transfer at 16:52. Both source entries have been retained.']
  },{
    topic:0,lv:5,title:'Resist a label becoming more certain',
    prompt:'Three summaries range from “possible” to “confirmed”, and all cite the same source. Ask the receiving team to treat the label appropriately.',
    goals:['Describe the change in wording.','Explain why repetition adds no independent evidence.','Propose a precise revised statement.'],
    models:['Successive reports have strengthened the wording, although they rely on the same initial account. I suggest retaining “possible” until there is independent confirmation.','The later reports are more definite, but their evidential basis is unchanged. For the record, please distinguish the provisional label from a confirmed finding.']
  },{
    topic:1,lv:3,title:'Turn a broad idea into a research question',
    prompt:'An early project note says “study whether the device works”. Write a sentence that identifies a comparison, a measurement and a time point without promising an outcome.',
    goals:['Specify what is being compared.','Name an observable measure.','State when it is recorded.'],
    models:['We will compare recorded response times for the new and existing devices at the end of the same bench procedure.','The primary comparison will be the difference in recorded response time between devices after the standardised test.']
  },{
    topic:1,lv:4,title:'Explain a protocol deviation',
    prompt:'A planned reference reading is missing for four sessions because of a logging fault. Draft two sentences for a methods or limitations section.',
    goals:['Name what was planned and what happened.','Quantify the affected records.','Separate the known reason from its possible effect.'],
    models:['The protocol required one reference reading per session. A logging fault prevented collection in four sessions, reducing the number of complete paired observations.','Four sessions lacked the planned reference reading because of a logging fault. We retained these sessions in the flow diagram and reported the number available for paired analysis.']
  },{
    topic:1,lv:5,title:'State what the study actually estimates',
    prompt:'A reviewer asks whether the contrast applies to all intended measurements or just complete paired readings. Explain which quantities the protocol and the available data address.',
    goals:['Identify the target contrast.','Acknowledge the complete-record estimate.','State the assumption needed to equate the two.'],
    models:['Our target is the mean paired contrast across all planned sessions. The available analysis estimates that contrast among complete sessions, which represents the target only under an assumption about the missing readings.','The protocol targets the contrast in all intended pairs. Our complete-pair estimate may differ if completeness is related to the contrast, so we distinguish the two in the revision.']
  },{
    topic:2,lv:3,title:'Report a difference in the original units',
    prompt:'A table shows a mean difference of 12 seconds. Write a short results sentence that says which method was faster and defines the direction in plain English.',
    goals:['Name the comparison.','State the unit.','Avoid saying “better” when only time was measured.'],
    models:['Method A took an average of 12 seconds less than method B.','Mean completion time was 12 seconds shorter with method A than with method B.']
  },{
    topic:2,lv:4,title:'Describe an imprecise result',
    prompt:'A difference estimate falls near zero but the interval includes values your team would consider important. Formulate a conclusion that respects both facts.',
    goals:['Distinguish the point estimate from the interval.','Preserve uncertainty.','Avoid claiming practical equivalence.'],
    models:['The estimated difference was small, but the interval included differences that would matter in practice.','The point estimate was close to zero. The uncertainty around it leaves open the possibility of a practically important difference.']
  },{
    topic:2,lv:5,title:'Explain what a sensitivity analysis changes',
    prompt:'A primary result is stable across two analyses but reverses under a plausible assumption about missing observations. Write a two-sentence interpretation.',
    goals:['Say what was stable.','Identify the condition under which it changed.','Avoid declaring the result uniformly robust.'],
    models:['The estimate was similar in the primary analysis and the first alternative specification. Its direction reversed under a plausible missing-data assumption, so the conclusion is sensitive to that assumption.','The two analyses based on the same missingness assumption agreed. Allowing the unobserved values to differ systematically reversed the contrast, which limits the strength of the inference.']
  },{
    topic:3,lv:3,title:'Make the figure caption stand alone',
    prompt:'A figure shows paired values for ten samples. Draft a caption that tells the reader what the lines and points represent.',
    goals:['Identify the sample count.','Explain points and lines.','Avoid introducing an interpretation the figure cannot show.'],
    models:['Paired readings for ten samples. Each point represents one reading, and lines connect the two readings from the same sample.','The plot shows two measurements for each of ten samples. Connected points belong to the same sample.']
  },{
    topic:3,lv:4,title:'Respond constructively to a reviewer',
    prompt:'A reviewer says the word “reliable” is unclear in your abstract. Accept the point and explain one concrete revision.',
    goals:['Acknowledge the concern.','Specify what repeatability means here.','Say where the wording changed.'],
    models:['We agree that “reliable” was too broad. In the abstract, we now describe agreement between repeated measurements under the same conditions.','Thank you for pointing out this ambiguity. We have replaced “reliable” in the abstract with a description of the repeated-measurement results.']
  },{
    topic:3,lv:5,title:'Narrow an inference without concealing a result',
    prompt:'Your paper says “the approach generalises to field use,” but all observations were from one controlled setting. Rewrite the sentence and state a suitable next question.',
    goals:['Place the observed finding within its setting.','Make the inference boundary explicit.','Frame field performance as a question.'],
    models:['The approach was feasible in the controlled setting studied. Whether the same performance can be achieved in field use remains to be evaluated.','The controlled observations support feasibility under the conditions tested. A field evaluation would be needed to determine how performance changes outside that setting.']
  },{
    topic:4,lv:3,title:'Close a handoff',
    prompt:'You are passing responsibility for a shared deadline to a colleague. Give a short update and ask them to confirm exactly what they will do.',
    goals:['State the task and owner.','Name the deadline.','Request confirmation.'],
    models:['Please confirm that you can send the final attendance list by 14:00 on Thursday. I will handle the room booking.','The final list is due at 14:00 on Thursday. Could you confirm that you will send it and let me know if anything is missing?']
  },{
    topic:4,lv:4,title:'Raise a risk without claiming it has happened',
    prompt:'A supplier might miss a deadline. Give a short status update and propose a trigger for escalation.',
    goals:['Distinguish the risk from a confirmed delay.','Give an observable trigger.','Name responsibility for the next check.'],
    models:['Delivery is still scheduled for Tuesday, although it has not been confirmed. I will check at noon on Monday and escalate if there is no dispatch notice.','A delay is possible, but we have no confirmation of one. Let us escalate if the supplier cannot confirm Tuesday delivery by Monday noon.']
  },{
    topic:4,lv:5,title:'Discuss a near miss without assigning blame',
    prompt:'A check was overlooked during a busy shift. In a debrief, propose two questions that help distinguish what happened from the work conditions.',
    goals:['Ask first about the sequence and available information.','Ask about contributing conditions.','Avoid assuming an individual motive.'],
    models:['What information was available at the point when the check would normally take place? Which demands on the team made it harder to complete or notice the check?','Could we reconstruct when responsibility changed hands? What in the workflow made the check easier to miss at that point?']
  },{
    topic:5,lv:3,title:'Ask for a response by a deadline',
    prompt:'You are inviting partner units to send participants. Confirm the date and ask how many places each unit is requesting.',
    goals:['Use an unambiguous date.','Ask for a number of places.','Use a concise, courteous request.'],
    models:['Please confirm by 30 November how many places your unit would like to request.','Could you reply by 30 November with the number of places requested for your unit?']
  },{
    topic:5,lv:4,title:'Give approval subject to one condition',
    prompt:'A proposed meeting date is acceptable if the host confirms the venue before Friday. Reply without creating an unconditional commitment.',
    goals:['State the favourable position.','Make the condition explicit.','Say how confirmation should be sent.'],
    models:['The proposed date works for us, subject to written confirmation of the venue by Friday. Please let me know as soon as that is available.','We can accept the date provided the host confirms the venue by Friday. An email confirmation will be sufficient.']
  },{
    topic:5,lv:5,title:'Keep both parties’ options open',
    prompt:'The other party requests final agreement on a delivery date. You can agree on a provisional window while reserving your position on the exact date.',
    goals:['Offer a concrete interim step.','Avoid an implied commitment to the exact date.','Specify a path to confirmation.'],
    models:['We can hold the week of 12 May on a provisional basis. This leaves the exact delivery date open until the carrier confirms capacity.','I suggest reserving that week for planning purposes, with neither party committed to a day until capacity is confirmed in writing.']
  },{
    topic:6,lv:3,title:'Report a reproducible import problem',
    prompt:'A file imported successfully yesterday. Today, a blank date field prevents import. Draft a short report that makes the issue reproducible.',
    goals:['Give the relevant input condition.','Describe the observed behaviour.','Describe the expected behaviour.'],
    models:['Import fails when a date field is blank. The expected behaviour is to identify the row and report that the date is missing.','A test file with one empty date field is rejected without a row number. The app should flag the affected row and explain what needs to be entered.']
  },{
    topic:6,lv:4,title:'Clarify a correction to an export',
    prompt:'Three dates were corrected after the first export. Write a note that preserves traceability for the recipient.',
    goals:['Identify which export supersedes the first.','Summarise the correction.','Make the earlier version traceable.'],
    models:['This export supersedes the file sent on Monday. Three dates were corrected against the source log, and the affected record identifiers are listed in the change note.','Please use export 1.1. The version history records the three corrected dates, the source used, and the identifier of the original export.']
  },{
    topic:6,lv:5,title:'Specify a guarantee for an interrupted update',
    prompt:'An update writes several related fields. Describe the behaviour you expect when power fails during the write and when the update is retried.',
    goals:['Specify which states may be visible.','Cover interruption and retry.','Use atomicity and idempotence correctly.'],
    models:['The update must be atomic: after interruption, the record shows either all of the new values or the earlier complete state. Repeating the same update must not duplicate its effects.','A failed write must leave the previous coherent record intact. If the write succeeded before interruption, retrying it must produce the same final state without an extra entry.']
  },{
    topic:7,lv:3,title:'Write an observable learning outcome',
    prompt:'A draft objective says “understand handover”. Rewrite it so an observer can recognise successful performance in a simulation.',
    goals:['Name an observable action.','Name the practice setting.','Specify at least one criterion.'],
    models:['By the end of the simulation, the learner will give a handover that identifies the observed facts and the actions still outstanding.','In a simulated team handover, the learner will distinguish direct observations from information reported by others and confirm that the receiving team understood the next action.']
  },{
    topic:7,lv:4,title:'Give feedback tied to observable behaviour',
    prompt:'An observer says “You lacked confidence.” Reformulate the feedback around something seen or heard, and suggest a focused retry.',
    goals:['Describe the observable behaviour.','Explain the consequence for the receiver.','Set one action to practise.'],
    models:['The plan was stated quietly and the receiver asked for it to be repeated. On the next run, state the action and ask for a read-back.','I heard the deadline, but the owner was left implicit. Try naming the owner and asking them to confirm it in the next handover.']
  },{
    topic:7,lv:5,title:'Separate score gain from evidence of transfer',
    prompt:'Trainees improved when repeating the same case. Explain what the improvement shows and how you would assess transfer.',
    goals:['Describe what was observed.','Identify an alternative explanation.','Propose a different task matched to the same objective.'],
    models:['Scores increased on the repeated case, which may reflect familiarity with its sequence. We would test transfer using a new case with the same communication demands and different surface details.','The rise shows better performance on that task. To assess whether the skill generalises, we would use an unfamiliar scenario rated against the same behavioural criteria.']
  }
];

let professionalFilters={topic:'all',level:'all',query:'',page:0};
let proSession=null;
const professionalById=new Map(ProfessionalEnglish.entries.map(entry=>[entry.id,entry]));
function cleanProfessional(g,clean,key) {
  clean.professional={};
  if (key!=='en') return;
  for (const [id,record] of Object.entries(kv(g.professional))) {
    if (!professionalById.has(id)) continue;
    clean.professional[id]={seen:natural(record?.seen),correct:natural(record?.correct),due:clamp(record?.due,0,8640000000000000)};
  }
}
function filteredProfessional() {
  const {topic,level,query}=professionalFilters;
  const term=norm(query);
  return ProfessionalEnglish.entries.filter(entry=>
    (topic==='all'||entry.cat===ProfessionalEnglish.topics[+topic])
    &&(level==='all'||entry.lv===+level)
    &&(!term||norm([entry.en,entry.no,entry.definition,entry.usage].join(' ')).includes(term)));
}
function professionalHub() {
  if (lang!=='en') return choose();
  const f=professionalFilters;
  view(`<div class="page-intro"><span class="eyebrow">Engelsk · B2–C2</span><h1>Fagengelsk</h1>
    <p>${ProfessionalEnglish.entries.length} termer med forklaringer og faglige eksempler. Bruk dem i korte økter og arbeidsoppgaver.</p></div>
    <section><div class="settings-grid"><div><label for="pro-field">Fagområde</label><select id="pro-field" onchange="filterProfessional('topic',this.value)">${['Alle fagområder',...ProfessionalEnglish.topics].map((label,i)=>`<option value="${i===0?'all':i-1}" ${f.topic===(i===0?'all':String(i-1))?'selected':''}>${E(label)}</option>`).join('')}</select></div>
    <div><label for="pro-level">Nivå</label><select id="pro-level" onchange="filterProfessional('level',this.value)">${['all','3','4','5'].map(value=>`<option value="${value}" ${f.level===value?'selected':''}>${value==='all'?'Alle nivåer':levels[+value]}</option>`).join('')}</select></div></div>
    <label for="pro-search">Søk etter en term, forklaring eller et uttrykk</label><input id="pro-search" type="search" value="${E(f.query)}" oninput="filterProfessional('query',this.value)">
    <div id="pro-actions" class="actions"></div></section>
    <div id="pro-results"></div><button onclick="choose()">Til treningsmenyen</button>`,true,'train');
  renderProfessional();
}
function filterProfessional(key,value) {
  professionalFilters[key]=value;
  professionalFilters.page=0;
  renderProfessional();
}
function pageProfessional(dir) {
  professionalFilters.page+=dir;
  renderProfessional();
  $('pro-results').scrollIntoView({block:'start'});
}
function renderProfessional() {
  const entries=filteredProfessional(), f=professionalFilters;
  const due=entries.filter(w=>G().professional[w.id]?.due<=Date.now()).length;
  $('pro-actions').innerHTML=`<button class="primary" onclick="beginProfessional()" ${entries.length?'':'disabled'}>Tren på ${entries.length} termer</button>
    ${due?`<button onclick="beginProfessional(true)">Repeter (${due})</button>`:''}<button onclick="professionalCaseList()">Arbeidssituasjoner</button>`;
  $('pro-results').innerHTML=`<p class="fineprint">${entries.length} treff</p><div class="catalog-list">${entries.slice(f.page*12,(f.page+1)*12).map(entry=>`<article><div><small>${levels[entry.lv]} · ${E(entry.cat)}</small><strong lang="en">${E(entry.en)}</strong><p lang="en">${E(entry.definition)}</p><small lang="en">${E(entry.usage)}</small></div><button onclick="sayProfessional('${entry.id}')">Lytt</button></article>`).join('')}</div>
    ${entries.length>12?`<div class="map-controls"><button onclick="pageProfessional(-1)" ${f.page===0?'disabled':''}>←</button><span>${f.page+1} / ${Math.ceil(entries.length/12)}</span><button onclick="pageProfessional(1)" ${(f.page+1)*12>=entries.length?'disabled':''}>→</button></div>`:''}`;
}
function sayProfessional(id) {
  const entry=professionalById.get(id);
  if (entry) say(entry.en+'. '+entry.usage+'.');
}
function beginProfessional(review=false) {
  const history=G().professional, now=Date.now();
  const candidates=filteredProfessional();
  const due=candidates.filter(item=>history[item.id]?.due<=now);
  const fresh=shuffle(candidates.filter(item=>!history[item.id]));
  const pool=review?due:[...shuffle(due).slice(0,3),...fresh,...shuffle(candidates)];
  const entries=[...new Set(pool)].slice(0,8);
  if (!entries.length) return professionalHub();
  proSession={entries,step:0,score:0,locked:false,intro:false,started:Date.now(),choices:[]};
  professionalQuestion();
}
function professionalQuestion() {
  const state=proSession;
  const entry=state.entries[state.step];
  state.locked=false;
  const usage=entry.usage.toLowerCase();
  const index=usage.indexOf(entry.en);
  const gap=state.step%2===1&&index!==-1;
  const question=gap?entry.usage.slice(0,index)+' ______ '+entry.usage.slice(index+entry.en.length):entry.definition;
  const decoys=shuffle(ProfessionalEnglish.entries.filter(item=>item.id!==entry.id&&item.cat===entry.cat&&Math.abs(item.lv-entry.lv)<=1)).slice(0,3);
  state.choices=shuffle([entry,...decoys]);
  const history=G().professional[entry.id];
  view(`<div class="exercise-top"><span class="eyebrow">Fagengelsk · ${levels[entry.lv]} · ${state.step+1} av ${state.entries.length}</span></div>
    <section class="exercise">${!history&&!state.intro?`<h1 lang="en">${E(entry.en)}</h1><p lang="en">${E(entry.definition)}.</p>${P().base==='no'?`<p>${E(entry.no)}</p>`:''}<p class="question-text" lang="en">${E(entry.usage)}</p>
      <button onclick="sayProfessional('${entry.id}')">Lytt til brukseksempelet</button><button class="primary" onclick="proSession.intro=true;professionalQuestion()">Øv på uttrykket</button>`:
      `<h1>${gap?'Fullfør det faglige uttrykket':'Velg fagtermen'}</h1><p class="question-text" lang="en">${E(question)}</p>${gap?`<p lang="en">${E(entry.definition)}</p>`:''}
      <div class="answers">${state.choices.map((item,i)=>`<button lang="en" class="answer-option" onclick="answerProfessional(${i})">${E(item.en)}</button>`).join('')}</div><div id="pro-feedback" aria-live="polite"></div>`}</section>
    <button onclick="professionalHub()">Til fagengelsk</button>`,false,'exercise');
}
function answerProfessional(index) {
  const state=proSession;
  if (state.locked||!state.choices[index]) return;
  state.locked=true;
  const entry=state.entries[state.step];
  const correct=entry===state.choices[index];
  const g=G(), prior=g.professional[entry.id]||{seen:0,correct:0};
  const hits=prior.correct+Number(correct);
  g.professional[entry.id]={seen:prior.seen+1,correct:hits,due:Date.now()+(correct?Math.min(28,Math.pow(2,Math.min(hits-1,5))):0)*day};
  if (correct) state.score++;
  g.xp+=correct?10:2;
  save();
  document.querySelectorAll('.answer-option').forEach(b=>b.disabled=true);
  $('pro-feedback').innerHTML=`<div class="feedback ${correct?'success':''}">
    <p><strong>${correct?'Riktig':'Aktuell term'} · ${E(entry.en)}</strong></p><p lang="en">${E(entry.definition)}.</p><p lang="en">${E(entry.usage)}</p>
    <button onclick="sayProfessional('${entry.id}')">Lytt til brukseksempelet</button><button class="primary" onclick="nextProfessional()">${state.step+1===state.entries.length?'Se resultat':'Neste uttrykk'}</button></div>`;
}
function nextProfessional() {
  if (!proSession.locked) return;
  proSession.step++;
  proSession.intro=false;
  if (proSession.step<proSession.entries.length) return professionalQuestion();
  G().sessions++;
  G().seconds+=Math.round((Date.now()-proSession.started)/1000);
  save();
  view(`<div class="page-intro"><h1>Fagøkt fullført</h1></div><section class="session-result">${art('compass')}<p>${proSession.score} av ${proSession.entries.length} riktige · ${xpWallet()} XP til bruk</p>
    <button class="primary" onclick="professionalHub()">Til fagengelsk</button><button onclick="home()">Til kartet</button></section>`,true,'train');
}
function professionalCaseList() {
  const f=professionalFilters;
  view(`<div class="page-intro"><span class="eyebrow">Fagengelsk · B2–C2</span><h1>Arbeidssituasjoner</h1></div>
    <div class="catalog-list">${professionalCases.map((entry,i)=>f.topic!=='all'&&+f.topic!==entry.topic||f.level!=='all'&&+f.level!==entry.lv?'':`<article><div><small>${levels[entry.lv]} · ${E(ProfessionalEnglish.topics[entry.topic])}</small><strong lang="en">${E(entry.title)}</strong></div><button onclick="openProfessionalCase(${i})">Åpne</button></article>`).join('')}</div><button onclick="professionalHub()">Til fagengelsk</button>`,true,'train');
}
function openProfessionalCase(i) {
  const entry=professionalCases[i];
  if (!entry) return;
  view(`<div class="page-intro"><span class="eyebrow">Fagengelsk · ${levels[entry.lv]}</span><h1 lang="en">${E(entry.title)}</h1></div>
    <section><p class="question-text" lang="en">${E(entry.prompt)}</p><h2>Hva svaret bør få fram</h2>
    <ul lang="en">${entry.goals.map(goal=>`<li>${E(goal)}</li>`).join('')}</ul><label for="pro-response">Prøv en egen formulering</label><textarea id="pro-response" lang="en" rows="4" maxlength="2500"></textarea>
    <details><summary>Sammenlign med to mulige svar</summary>${entry.models.map((text,index)=>`<p lang="en">${E(text)}</p><button class="small" onclick="listenProfessionalCase(${i},${index})">Lytt</button>`).join('')}</details></section><button onclick="professionalCaseList()">Til arbeidssituasjonene</button>`,true,'train');
}
function listenProfessionalCase(i,j) { say(professionalCases[i].models[j]); }
