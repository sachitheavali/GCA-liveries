/******************/	
/* BagoluC172 doc */
/******************/


/***************************************************************************************************/	
class bagoluc172_doc extends BaseInstrument {
    constructor() {
        super();
    }
    get templateID() {
		return "bagoluc172_doc";
	}
	get isInteractive() {
        return true;
    }
	get IsGlassCockpit() { 
	}
    connectedCallback() {
        super.connectedCallback();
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
    }
}
/***************/
/* Registering */
/***************/
registerInstrument("bagoluc172_doc-element", bagoluc172_doc);
