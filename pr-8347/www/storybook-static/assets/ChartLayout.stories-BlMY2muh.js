import{R as e}from"./iframe-CekOcZP8.js";import{u as c,a as h,d,r as u}from"./zIndexSlice-D9D_2f1H.js";import{C as g}from"./ChartSizeDimensions-CuPkW_RT.js";import{C as p}from"./ComposedChart-CaObx2jT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWrW-IRs.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DAzy1m0j.js";import"./index-BnJu_FZR.js";import"./index-DRL4FF5f.js";import"./RechartsWrapper-CYo7cc0c.js";import"./axisSelectors-Dpes7NFA.js";import"./polarAxisSelectors-CsWqGWux.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-N350MAYW.js";import"./index-C_J9lpAY.js";import"./index-DFBTtEvb.js";import"./renderedTicksSlice-CQQ6Sl1d.js";import"./index-BZ524oJn.js";import"./fillDefinitions-BCoQODNk.js";import"./CartesianChart-DC_hr9Ab.js";import"./chartDataContext--dr-CedO.js";import"./CategoricalChart-CdtHMHjF.js";function f(){const r=c(),s=h(),m=d(u);return r==null||s==null?null:e.createElement("svg",{width:"100%",height:"100%",style:{position:"absolute",top:0,left:0}},e.createElement("text",{x:r*.9,y:s*.9,textAnchor:"end",dominantBaseline:"hanging",stroke:"black"},`scale: ${m}`))}const O={component:p,docs:{autodocs:!1},parameters:{docs:{source:{type:"code"}}}},t={render:r=>e.createElement("div",{style:{display:"flex",height:"100vh"}},e.createElement("div",{style:{flex:1,display:"flex",alignItems:"center",justifyContent:"center",position:"relative"},className:"spacer-top"},e.createElement("div",{style:{position:"absolute",height:"100%",width:"100%",top:"100px"},className:"spacer-left"},e.createElement(p,{...r},e.createElement(g,null),e.createElement(f,null))))),args:{width:500,height:500}},$=["WithAbsolutePositionAndFlexboxParents"];var o,n,i,a,l;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
