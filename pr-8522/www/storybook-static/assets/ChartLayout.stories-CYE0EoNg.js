import{R as e}from"./iframe-_619MQoL.js";import{u as c,a as h,d,r as u}from"./zIndexSlice-0Wgro5qm.js";import{C as g}from"./ChartSizeDimensions-DqOWjcrw.js";import{C as p}from"./ComposedChart-Bmt51NRJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-d_X6_hOS.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-C0COx4mJ.js";import"./index-CRr2AWtG.js";import"./index-DgKbgq-F.js";import"./RechartsWrapper-Czj-l0AI.js";import"./axisSelectors-T_MXp4xV.js";import"./polarAxisSelectors-B4N0xF4m.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DIPt0DqW.js";import"./index-Iy36wSVR.js";import"./renderedTicksSlice-CegbXE81.js";import"./index-Dfy78OoQ.js";import"./fillDefinitions-B74qvHkU.js";import"./CartesianChart-uqYxk8Pd.js";import"./chartDataContext-D-stDyLw.js";import"./CategoricalChart-COzx3kDq.js";function f(){const r=c(),s=h(),m=d(u);return r==null||s==null?null:e.createElement("svg",{width:"100%",height:"100%",style:{position:"absolute",top:0,left:0}},e.createElement("text",{x:r*.9,y:s*.9,textAnchor:"end",dominantBaseline:"hanging",stroke:"black"},`scale: ${m}`))}const O={component:p,docs:{autodocs:!1},parameters:{docs:{source:{type:"code"}}}},t={render:r=>e.createElement("div",{style:{display:"flex",height:"100vh"}},e.createElement("div",{style:{flex:1,display:"flex",alignItems:"center",justifyContent:"center",position:"relative"},className:"spacer-top"},e.createElement("div",{style:{position:"absolute",height:"100%",width:"100%",top:"100px"},className:"spacer-left"},e.createElement(p,{...r},e.createElement(g,null),e.createElement(f,null))))),args:{width:500,height:500}},$=["WithAbsolutePositionAndFlexboxParents"];var o,n,i,a,l;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
