import{R as e}from"./iframe-BjSIIAae.js";import{u as c,a as h,d,r as u}from"./zIndexSlice-CVwCfPpD.js";import{C as g}from"./ChartSizeDimensions-EHvrqY3m.js";import{C as p}from"./ComposedChart-C1j41CsT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQ-2WDpW.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DAmDCQPp.js";import"./index-DJO51pgm.js";import"./index-rtWt6BBQ.js";import"./RechartsWrapper-fmBRAI2K.js";import"./axisSelectors-BLMled7l.js";import"./polarAxisSelectors-VeGcuJ8u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dr7GAk9V.js";import"./index-CyrVuynB.js";import"./index-C72bKioL.js";import"./renderedTicksSlice-CphhCx0g.js";import"./index-BQ9DJwAu.js";import"./fillDefinitions-CM1Dmkqq.js";import"./CartesianChart-MWN2xsI0.js";import"./chartDataContext-C8NHUwIf.js";import"./CategoricalChart-DD6jfreX.js";function f(){const r=c(),s=h(),m=d(u);return r==null||s==null?null:e.createElement("svg",{width:"100%",height:"100%",style:{position:"absolute",top:0,left:0}},e.createElement("text",{x:r*.9,y:s*.9,textAnchor:"end",dominantBaseline:"hanging",stroke:"black"},`scale: ${m}`))}const O={component:p,docs:{autodocs:!1},parameters:{docs:{source:{type:"code"}}}},t={render:r=>e.createElement("div",{style:{display:"flex",height:"100vh"}},e.createElement("div",{style:{flex:1,display:"flex",alignItems:"center",justifyContent:"center",position:"relative"},className:"spacer-top"},e.createElement("div",{style:{position:"absolute",height:"100%",width:"100%",top:"100px"},className:"spacer-left"},e.createElement(p,{...r},e.createElement(g,null),e.createElement(f,null))))),args:{width:500,height:500}},$=["WithAbsolutePositionAndFlexboxParents"];var o,n,i,a,l;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <div style={{
      display: 'flex',
      height: '100vh'
    }}>
        <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
      }} className="spacer-top">
          <div style={{
          position: 'absolute',
          height: '100%',
          width: '100%',
          top: '100px'
        }} className="spacer-left">
            <ComposedChart {...args}>
              <ChartSizeDimensions />
              <ShowScale />
            </ComposedChart>
          </div>
        </div>
      </div>;
  },
  args: {
    width: 500,
    height: 500
  }
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source},description:{story:"https://github.com/recharts/recharts/issues/5477",...(l=(a=t.parameters)==null?void 0:a.docs)==null?void 0:l.description}}};export{t as WithAbsolutePositionAndFlexboxParents,$ as __namedExportsOrder,O as default};
