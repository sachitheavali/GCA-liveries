/*********************/	
/* BagoluC172 Tablet */
/*********************/


/***************************************************************************************************/	
class bagoluc172_tablet extends BaseInstrument {
    constructor() {
        super();
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_last",    "number", 0);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_home",    "bool",   0);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_sky4sim", "bool",   0);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_efb",     "bool",   0);
    }
    get templateID() {
		return "bagoluc172_tablet";
	}
	get isInteractive() {
        return true;
    }
	get IsGlassCockpit() { 
	}
    connectedCallback() {
        super.connectedCallback();
		var iframe=this.getChildById("tablet_wrapped");
		this.getChildById("tablet_iframe").src='about:blank';
		iframe.style.height = "0px";
		iframe.style.visibility = "hidden";
		var bottommenu=this.getChildById("apps");
		bottommenu.style.height = "1024px";
		bottommenu.style.visibility = "visible";
		// Icon events
		this.S4S_Event = this.getChildById("S4S");
		this.S4S_Event.addEventListener("mousedown", this.S4S_Press.bind(this));
		this.EFB_Event = this.getChildById("EFB");
		this.EFB_Event.addEventListener("mousedown", this.EFB_Press.bind(this));
		this.NF3_Event = this.getChildById("NF3");
		this.NF3_Event.addEventListener("mousedown", this.NF3_Press.bind(this));
		this.FSMCA_Event = this.getChildById("FSMCA");
		this.FSMCA_Event.addEventListener("mousedown", this.FSMCA_Press.bind(this));
		this.VFRMAP_Event = this.getChildById("VFRMAP");
		this.VFRMAP_Event.addEventListener("mousedown", this.VFRMAP_Press.bind(this));
		this.MAPS_Event = this.getChildById("MAPS");
		this.MAPS_Event.addEventListener("mousedown", this.MAPS_Press.bind(this));
    }
    disconnectedCallback() {
        super.disconnectedCallback();
    }
    Init() {
		super.Init();
    }
    onInteractionEvent(_args) {
        let _event = _args[0];
        if (_event == "bagoluC172_tablet_btn0") {
			// HOME PRESS
			var iframe=this.getChildById("tablet_wrapped");
			this.getChildById("tablet_iframe").src='about:blank';
			iframe.style.height = "0px";
			iframe.style.visibility = "hidden";
			var bottommenu=this.getChildById("apps");
			bottommenu.style.height = "1024px";	
			bottommenu.style.visibility = "visible";
			SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_last", 	 "number", 0);
			SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_home",    "bool",   1);
			SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_sky4sim", "bool",   0);
			SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_efb",     "bool",   0);
		}
        // ON/OFF PRESS
		if (_event == "bagoluC172_tablet_onoff0") {
		  if (SimVar.GetSimVarValue("L:XML_bagoluC172_tablet", "Bool") == 1)  {
			// ON with a small pause
			this.waitON = setTimeout(()=>{
				var temp1 = SimVar.GetSimVarValue("L:XML_bagoluC172_tablet_last", "number");
				if (temp1 == 0) { SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_home",    "bool", 1); }
				if (temp1 == 1) { SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_sky4sim", "bool", 1); }
				if (temp1 == 2) { SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_efb",  "bool", 1); }
			}, 1100);
		  }
		  if (SimVar.GetSimVarValue("L:XML_bagoluC172_tablet", "Bool") == 0) {
			// OFF
			SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_home",    "bool", 0);
			SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_sky4sim", "bool", 0);
			SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_efb",     "bool", 0);
		  }
		}
	}
	onFlightStart() {
	}
    /*******************/	
    /* Update received */
    /*******************/	
	Update() {
        super.Update();
    }

	APP_Press() {
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_last",    "number", 0);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_home",    "bool",   1);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_sky4sim", "bool",   0);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_efb",     "bool",   0);

		var iframe=this.getChildById("tablet_wrapped");
		this.getChildById("tablet_iframe").src='http://127.0.0.1:9000/';
		iframe.style.height = "1024px";
		iframe.style.visibility = "visible";
		var bottommenu=this.getChildById("apps");
		bottommenu.style.height = "0px";
		bottommenu.style.visibility = "hidden";
	}
	S4S_Press() {
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_last",    "number", 1);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_home",    "bool",   0);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_sky4sim", "bool",   1);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_efb",     "bool",   0);		
	}
	EFB_Press() {
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_last",    "number", 2);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_home",    "bool",   0);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_sky4sim", "bool",   0);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_efb",     "bool",   1);		
	}
	NF3_Press() {
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_last",    "number", 0);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_home",    "bool",   1);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_sky4sim", "bool",   0);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_efb",     "bool",   0);
		var iframe=this.getChildById("tablet_wrapped");
		this.getChildById("tablet_iframe").src='http://127.0.0.1:18081/';
		iframe.style.height = "1024px";
		iframe.style.visibility = "visible";
		var bottommenu=this.getChildById("apps");
		bottommenu.style.height = "0px";
		bottommenu.style.visibility = "hidden";
	}
	FSMCA_Press() {
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_last",    "number", 0);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_home",    "bool",   1);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_sky4sim", "bool",   0);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_efb",     "bool",   0);
		var iframe=this.getChildById("tablet_wrapped");
		this.getChildById("tablet_iframe").src='http://127.0.0.1:4000/';
		iframe.style.height = "1024px";
		iframe.style.visibility = "visible";
		var bottommenu=this.getChildById("apps");
		bottommenu.style.height = "0px";
		bottommenu.style.visibility = "hidden";
	}
	VFRMAP_Press() {
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_last",    "number", 0);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_home",    "bool",   1);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_sky4sim", "bool",   0);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_efb",     "bool",   0);
		var iframe=this.getChildById("tablet_wrapped");
		this.getChildById("tablet_iframe").src='http://127.0.0.1:9000/';
		iframe.style.height = "1024px";
		iframe.style.visibility = "visible";
		var bottommenu=this.getChildById("apps");
		bottommenu.style.height = "0px";
		bottommenu.style.visibility = "hidden";
	}
	MAPS_Press() {
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_last",    "number", 0);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_home",    "bool",   1);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_sky4sim", "bool",   0);
		SimVar.SetSimVarValue("L:XML_bagoluC172_tablet_efb",     "bool",   0);
		var iframe=this.getChildById("tablet_wrapped");
		this.getChildById("tablet_iframe").src='/Pages/VCockpit/Instruments/bagoluC172ui-reimsrocket/maps/index.html';
		iframe.style.height = "1024px";
		iframe.style.visibility = "visible";
		var bottommenu=this.getChildById("apps");
		bottommenu.style.height = "0px";
		bottommenu.style.visibility = "hidden";
	}
}
/***************/
/* Registering */
/***************/
registerInstrument("bagoluc172_tablet-element", bagoluc172_tablet);
