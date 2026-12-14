import{R as e}from"./iframe-CY4Z0_RA.js";import{u as c,a as h,d,r as u}from"./zIndexSlice-D2pY7E4H.js";import{C as g}from"./ChartSizeDimensions-CoQIuFfi.js";import{C as p}from"./ComposedChart-CfKajTWX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-m--B45hE.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C44__jzD.js";import"./index-Ej4RehL6.js";import"./index-DPYC6--v.js";import"./RechartsWrapper-zR0tgIma.js";import"./axisSelectors-l3Q36Ekl.js";import"./polarAxisSelectors-XDk_aKiL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DYvLCm7o.js";import"./index-DMG5AlQO.js";import"./renderedTicksSlice-CfEhw_RR.js";import"./index-CcMIWzN2.js";import"./fillDefinitions-D0U4cR6f.js";import"./CartesianChart-DKYMSPmI.js";import"./chartDataContext-BVaPhQzM.js";import"./CategoricalChart-DVYLVC76.js";function f(){const r=c(),s=h(),m=d(u);return r==null||s==null?null:e.createElement("svg",{width:"100%",height:"100%",style:{position:"absolute",top:0,left:0}},e.createElement("text",{x:r*.9,y:s*.9,textAnchor:"end",dominantBaseline:"hanging",stroke:"black"},`scale: ${m}`))}const O={component:p,docs:{autodocs:!1},parameters:{docs:{source:{type:"code"}}}},t={render:r=>e.createElement("div",{style:{display:"flex",height:"100vh"}},e.createElement("div",{style:{flex:1,display:"flex",alignItems:"center",justifyContent:"center",position:"relative"},className:"spacer-top"},e.createElement("div",{style:{position:"absolute",height:"100%",width:"100%",top:"100px"},className:"spacer-left"},e.createElement(p,{...r},e.createElement(g,null),e.createElement(f,null))))),args:{width:500,height:500}},$=["WithAbsolutePositionAndFlexboxParents"];var o,n,i,a,l;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
