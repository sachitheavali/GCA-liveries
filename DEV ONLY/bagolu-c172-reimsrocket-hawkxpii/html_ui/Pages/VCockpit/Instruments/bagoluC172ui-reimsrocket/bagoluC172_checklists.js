/*************************/	
/* BagoluC172 checklists */
/*************************/


/***************************************************************************************************/	
class bagoluc172_checklists extends BaseInstrument {
    constructor() {
        super();
    }
    get templateID() {
		return "bagoluc172_checklists";
	}
	get isInteractive() {
        return true;
    }
	get IsGlassCockpit() { 
	}
    connectedCallback() {
        super.connectedCallback();
		//this.checklists_PAGE0 = this.getChildById("CHECKLISTS_PAGE0");
    }
    disconnectedCallback() {
        super.disconnectedCallback();
    }
    Init() {
		super.Init();
    }
    onInteractionEvent(_args) {
	}
    /*******************/	
    /* Update received */
    /*******************/	
	Update() {
        super.Update();
	    //checklists_PAGES
		//this.checklists_PAGE0.style.visibility = (this.page==0) ? "visible" : "hidden";
		//this.checklists_PAGE1.style.visibility = (this.page==1) ? "visible" : "hidden";
    }
}
/***************/
/* Registering */
/***************/
registerInstrument("bagoluc172_checklists-element", bagoluc172_checklists);
