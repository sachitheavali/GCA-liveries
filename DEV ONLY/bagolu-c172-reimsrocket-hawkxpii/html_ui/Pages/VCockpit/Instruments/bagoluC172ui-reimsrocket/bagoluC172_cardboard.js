/************************/	
/* BagoluC172 cardboard */
/************************/


/***************************************************************************************************/	
class bagoluc172_cardboard extends BaseInstrument {
    constructor() {
        super();
    }
    get templateID() {
		return "bagoluc172_cardboard";
	}
	get isInteractive() {
        return true;
    }
	get IsGlassCockpit() { 
	}
    connectedCallback() {
        super.connectedCallback();
		
		this.GOTOPAGE0_Event = this.getChildById("GOTOPAGE0");
		this.GOTOPAGE0_Event.addEventListener("mousedown", this.GOTOPAGE0_Press.bind(this));		
		
    }
    disconnectedCallback() {
        super.disconnectedCallback();
    }
    Init() {
		super.Init();
    }
    onInteractionEvent(_args) {
	}
	Update() {
        super.Update();
    }
	GOTOPAGE0_Press() {
		this.getChildById("cardboard_iframe").src='/Pages/VCockpit/Instruments/bagoluC172ui-reimsrocket/maps/index.html';
	}
}
registerInstrument("bagoluc172_cardboard-element", bagoluc172_cardboard);
